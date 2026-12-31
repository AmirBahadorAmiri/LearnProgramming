(function () {
    const add = xmlGroup("47. XML Databases and Storage");

    add(888,
        "XML Data Storage Concepts",
        "XML Data Storage Concepts: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Data Storage Concepts: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Data Storage Concepts: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "CREATE TABLE books (\n  id INT PRIMARY KEY,\n  data XML\n);\nINSERT INTO books VALUES (1, '<book><title>XML Guide</title></book>');",
        "XML document stored in the data column",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Data Storage Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(889,
        "XML Documents in Relational Databases",
        "XML Documents in Relational Databases: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Documents in Relational Databases: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Documents in Relational Databases: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "CREATE TABLE books (\n  id INT PRIMARY KEY,\n  data XML\n);\nINSERT INTO books VALUES (1, '<book><title>XML Guide</title></book>');",
        "XML document stored in the data column",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Documents in Relational Databases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(890,
        "XML Columns",
        "XML Columns: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Columns: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Columns: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "CREATE TABLE books (\n  id INT PRIMARY KEY,\n  data XML\n);\nINSERT INTO books VALUES (1, '<book><title>XML Guide</title></book>');",
        "XML document stored in the data column",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Columns» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(891,
        "XML Datatypes in Databases",
        "XML Datatypes in Databases: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Datatypes in Databases: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Datatypes in Databases: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "CREATE TABLE orders (id INT, payload XMLTYPE);",
        "payload uses the database XMLTYPE datatype",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Datatypes in Databases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(892,
        "Native XML Databases",
        "Native XML Databases: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["Native XML Databases: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "Native XML Databases: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<storage-models>\n  <model name=\"document-centric\">Whole XML documents with mixed content</model>\n  <model name=\"data-centric\">Structured, typed XML data</model>\n  <model name=\"native\">XML-aware storage and indexes</model>\n</storage-models>",
        "Native XML databases handle both document and data-centric models",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «Native XML Databases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(893,
        "Document-Centric XML Storage",
        "Document-Centric XML Storage: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["Document-Centric XML Storage: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "Document-Centric XML Storage: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<storage-models>\n  <model name=\"document-centric\">Whole XML documents with mixed content</model>\n  <model name=\"data-centric\">Structured, typed XML data</model>\n  <model name=\"native\">XML-aware storage and indexes</model>\n</storage-models>",
        "Native XML databases handle both document and data-centric models",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «Document-Centric XML Storage» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(894,
        "Data-Centric XML Storage",
        "Data-Centric XML Storage: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["Data-Centric XML Storage: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "Data-Centric XML Storage: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<storage-models>\n  <model name=\"document-centric\">Whole XML documents with mixed content</model>\n  <model name=\"data-centric\">Structured, typed XML data</model>\n  <model name=\"native\">XML-aware storage and indexes</model>\n</storage-models>",
        "Native XML databases handle both document and data-centric models",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «Data-Centric XML Storage» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(895,
        "XML Indexing",
        "XML Indexing: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Indexing: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Indexing: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "CREATE INDEX idx_book_title ON books (data.extract('/book/title'));",
        "Index on book title speeds path queries",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Indexing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(896,
        "XPath-Based Queries in Databases",
        "XPath-Based Queries in Databases: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XPath-Based Queries in Databases: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XPath-Based Queries in Databases: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SELECT data.extract('/book/title') FROM books WHERE id = 1;",
        "XML Guide",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XPath-Based Queries in Databases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(897,
        "XQuery in XML Databases",
        "XQuery in XML Databases: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XQuery in XML Databases: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XQuery in XML Databases: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in collection('books')//book\nreturn $b/title",
        "Returns titles of all stored books",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XQuery in XML Databases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(898,
        "XML Database Transactions",
        "XML Database Transactions: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Database Transactions: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Database Transactions: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "BEGIN;\nUPDATE books SET data = '<book><title>New</title></book>' WHERE id = 1;\nCOMMIT;",
        "XML update committed atomically",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Database Transactions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(899,
        "XML Update Operations",
        "XML Update Operations: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Update Operations: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Update Operations: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "UPDATE books SET data = XMLQuery('copy $c := . modify replace value of node $c/book/title with \"XML Guide 2\" return $c') WHERE id = 1;",
        "Replaces the book title inside the XML column",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Update Operations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(900,
        "Full-Text Search in XML",
        "Full-Text Search in XML: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["Full-Text Search in XML: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "Full-Text Search in XML: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SELECT id FROM books WHERE CONTAINS(data, 'XML Guide');",
        "Rows whose XML contains XML Guide",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «Full-Text Search in XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "sql");

    add(901,
        "XML Repository Design",
        "XML Repository Design: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["XML Repository Design: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "XML Repository Design: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<repository>\n  <collection name=\"books\">\n    <document path=\"/books/b1.xml\" />\n  </collection>\n</repository>",
        "Repository organizes books collection and document paths",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «XML Repository Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(902,
        "eXist-db Overview",
        "eXist-db Overview: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["eXist-db Overview: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "eXist-db Overview: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "exist-db: collection('/db/books')/book/title",
        "XQuery over eXist-db collection returns titles",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «eXist-db Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(903,
        "BaseX Overview",
        "BaseX Overview: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["BaseX Overview: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "BaseX Overview: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -q \"collection('books')//book/title\"",
        "Runs an XQuery query over a BaseX database",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «BaseX Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(904,
        "MarkLogic XML Support",
        "MarkLogic XML Support: XML در پایگاه داده‌های رابطه‌ای و بومی ذخیره می‌شود و پرس‌وجو، ایندکس، تراکنش و جست‌وجوی متن را می‌توان روی آن انجام داد.",
        ["MarkLogic XML Support: ستون‌های XML، نوع‌های دادهٔ XML، Native XML Database و مدل‌های document-centric/data-centric گزینه‌های ذخیره‌سازی هستند.", "MarkLogic XML Support: XPath/XQuery روی پایگاه داده اجرا می‌شوند، ایندکس‌ها کارایی را بالا می‌برند و eXist-db، BaseX و MarkLogic نمونه‌های شناخته‌شده‌اند.", "این درس بخشی از «47. XML Databases and Storage» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xquery version \"1.0-ml\";\ncts:search(fn:doc(), cts:element-value-query(xs:QName('title'), 'XML Guide'))",
        "MarkLogic full-text search for title XML Guide",
        "برای اسناد تودرتو و query-heavy از پایگاه دادهٔ XML بومی و برای دادهٔ رابطه‌ای موجود از ستون XML با ایندکس مناسب استفاده کن. (تمرین «MarkLogic XML Support» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

})();
