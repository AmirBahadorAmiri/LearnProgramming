(function () {
    const add = xmlGroup("55. XML Architecture and Document Design");

    add(1034,
        "Document-Centric XML Design",
        "Document-Centric XML Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Document-Centric XML Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Document-Centric XML Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<article>\n  <title>XML Design</title>\n  <paragraph>Read <em>this</em> carefully.</paragraph>\n</article>",
        "Mixed content and narrative structure suit document-centric design",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Document-Centric XML Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1035,
        "Data-Centric XML Design",
        "Data-Centric XML Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Data-Centric XML Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Data-Centric XML Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<order id=\"1001\">\n  <customer>Ali</customer>\n  <item sku=\"b1\" qty=\"2\" />\n  <total currency=\"USD\">50.00</total>\n</order>",
        "Typed, repeatable fields suit data-centric design",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Data-Centric XML Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1036,
        "XML Vocabulary Design",
        "XML Vocabulary Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["XML Vocabulary Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "XML Vocabulary Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\" lang=\"en\">\n  <title>XML Guide</title>\n  <author>Ali</author>\n  <price currency=\"USD\">25.00</price>\n</book>",
        "Elements hold content and structure; attributes hold short metadata",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «XML Vocabulary Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1037,
        "Element vs Attribute Design",
        "Element vs Attribute Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Element vs Attribute Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Element vs Attribute Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\" lang=\"en\">\n  <title>XML Guide</title>\n  <author>Ali</author>\n  <price currency=\"USD\">25.00</price>\n</book>",
        "Elements hold content and structure; attributes hold short metadata",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Element vs Attribute Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1038,
        "Choosing Element Names",
        "Choosing Element Names: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Choosing Element Names: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Choosing Element Names: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\" lang=\"en\">\n  <title>XML Guide</title>\n  <author>Ali</author>\n  <price currency=\"USD\">25.00</price>\n</book>",
        "Elements hold content and structure; attributes hold short metadata",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Choosing Element Names» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1039,
        "Choosing Attribute Names",
        "Choosing Attribute Names: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Choosing Attribute Names: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Choosing Attribute Names: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\" lang=\"en\">\n  <title>XML Guide</title>\n  <author>Ali</author>\n  <price currency=\"USD\">25.00</price>\n</book>",
        "Elements hold content and structure; attributes hold short metadata",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Choosing Attribute Names» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1040,
        "Namespace Design",
        "Namespace Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Namespace Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Namespace Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<bk:book xmlns:bk=\"urn:books\" xmlns:meta=\"urn:meta\"><bk:title>XML</bk:title><meta:version>1</meta:version></bk:book>",
        "Stable URN namespaces separate book vocabulary from metadata",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Namespace Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1041,
        "Schema-First Design",
        "Schema-First Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Schema-First Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Schema-First Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" targetNamespace=\"urn:books\">\n  <xs:element name=\"book\" type=\"xs:string\" />\n</xs:schema>",
        "Schema is authored first and documents define the contract",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Schema-First Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1042,
        "DTD-First Design",
        "DTD-First Design: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["DTD-First Design: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "DTD-First Design: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE book [\n  <!ELEMENT book (title, author)>\n  <!ELEMENT title (#PCDATA)>\n  <!ELEMENT author (#PCDATA)>\n]>\n<book><title>XML Guide</title><author>Ali</author></book>",
        "DTD defines the document model before content authoring",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «DTD-First Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1043,
        "Modular XML Documents",
        "Modular XML Documents: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Modular XML Documents: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Modular XML Documents: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <xi:include href=\"components/title.xml\" />\n  <xi:include href=\"components/authors.xml\" />\n</book>",
        "Title and authors components are reused via XInclude",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Modular XML Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1044,
        "Reusable XML Components",
        "Reusable XML Components: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Reusable XML Components: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Reusable XML Components: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <xi:include href=\"components/title.xml\" />\n  <xi:include href=\"components/authors.xml\" />\n</book>",
        "Title and authors components are reused via XInclude",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Reusable XML Components» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1045,
        "XML Versioning Strategies",
        "XML Versioning Strategies: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["XML Versioning Strategies: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "XML Versioning Strategies: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns=\"urn:books\" version=\"2.0\">\n  <title>XML Guide</title>\n  <legacyId>OLD-1</legacyId>\n</book>",
        "Version 2.0 keeps legacyId while adding new fields",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «XML Versioning Strategies» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1046,
        "Backward Compatibility",
        "Backward Compatibility: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Backward Compatibility: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Backward Compatibility: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns=\"urn:books\" version=\"1.1\">\n  <title>XML Guide</title>\n  <!-- New optional elements may be added; old consumers ignore them -->\n  <subtitle>Updated Edition</subtitle>\n</book>",
        "New optional subtitle remains backward compatible",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Backward Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1047,
        "Extensible XML Vocabularies",
        "Extensible XML Vocabularies: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Extensible XML Vocabularies: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Extensible XML Vocabularies: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns=\"urn:books\" version=\"1.1\">\n  <title>XML Guide</title>\n  <!-- New optional elements may be added; old consumers ignore them -->\n  <subtitle>Updated Edition</subtitle>\n</book>",
        "New optional subtitle remains backward compatible",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Extensible XML Vocabularies» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1048,
        "XML Documentation",
        "XML Documentation: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["XML Documentation: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "XML Documentation: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\">\n  <!-- Human readable documentation -->\n  <title>XML Guide</title>\n  <pages>320</pages>\n</book>",
        "Clear indentation aids humans; typed pages and id aid machines",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «XML Documentation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1049,
        "Human-Readable XML",
        "Human-Readable XML: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Human-Readable XML: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Human-Readable XML: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\">\n  <!-- Human readable documentation -->\n  <title>XML Guide</title>\n  <pages>320</pages>\n</book>",
        "Clear indentation aids humans; typed pages and id aid machines",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Human-Readable XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1050,
        "Machine-Readable XML",
        "Machine-Readable XML: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["Machine-Readable XML: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "Machine-Readable XML: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book id=\"b1\">\n  <!-- Human readable documentation -->\n  <title>XML Guide</title>\n  <pages>320</pages>\n</book>",
        "Clear indentation aids humans; typed pages and id aid machines",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «Machine-Readable XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1051,
        "XML Interoperability Best Practices",
        "XML Interoperability Best Practices: طراحی معماری XML یعنی انتخاب درست بین document-centric و data-centric، نام‌گذاری، namespace، نسخه‌بندی و قابلیت گسترش.",
        ["XML Interoperability Best Practices: طراحی خوب عنصر/ویژگی، نام‌های خوانا، vocabulary روشن، namespace پایدار، schema-first یا DTD-first و ماژول‌های قابل‌استفادهٔ مجدد دارد.", "XML Interoperability Best Practices: نسخه‌بندی، سازگاری عقب‌رو، برنامهٔ گسترش، مستندسازی و خوانایی برای انسان و ماشین، سند را قابل نگهداری و بین‌سیستمی می‌کند.", "این درس بخشی از «55. XML Architecture and Document Design» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<interop>\n  <rule>Use UTF-8 and XML namespaces</rule>\n  <rule>Validate against a published schema</rule>\n  <rule>Version and document every extension</rule>\n</interop>",
        "Interoperable vocabularies are UTF-8, namespaced, validated and versioned",
        "تا حد امکان داده‌های اصلی را در عناصر، متادیتای کوتاه را در ویژگی‌ها و پسوندها را در namespace جداگانه قرار بده. (تمرین «XML Interoperability Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
