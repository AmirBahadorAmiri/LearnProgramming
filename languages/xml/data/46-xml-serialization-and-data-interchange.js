(function () {
    const add = xmlGroup("46. XML Serialization and Data Interchange");

    add(869,
        "XML Serialization Concepts",
        "XML Serialization Concepts: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML Serialization Concepts: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML Serialization Concepts: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Infoset model: element + attributes + text -->\n<book id=\"b1\"><title>XML Guide</title></book>\n<!-- Serialized form -->\n<book id=\"b1\"><title>XML Guide</title></book>",
        "Serialization writes the infoset as XML text",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML Serialization Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(870,
        "XML Infoset and Serialization",
        "XML Infoset and Serialization: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML Infoset and Serialization: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML Infoset and Serialization: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Infoset model: element + attributes + text -->\n<book id=\"b1\"><title>XML Guide</title></book>\n<!-- Serialized form -->\n<book id=\"b1\"><title>XML Guide</title></book>",
        "Serialization writes the infoset as XML text",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML Infoset and Serialization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(871,
        "XML Canonicalization",
        "XML Canonicalization: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML Canonicalization: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML Canonicalization: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --c14n input.xml",
        "Canonical XML output with normalized whitespace and attributes",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML Canonicalization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(872,
        "Canonical XML",
        "Canonical XML: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["Canonical XML: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "Canonical XML: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --c14n input.xml",
        "Canonical XML output with normalized whitespace and attributes",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «Canonical XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(873,
        "Canonical XML 1.1",
        "Canonical XML 1.1: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["Canonical XML 1.1: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "Canonical XML 1.1: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --c14n11 input.xml",
        "Canonical XML 1.1 output",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «Canonical XML 1.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(874,
        "Exclusive XML Canonicalization",
        "Exclusive XML Canonicalization: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["Exclusive XML Canonicalization: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "Exclusive XML Canonicalization: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --exc-c14n input.xml",
        "Exclusive canonical XML output without unused namespace declarations",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «Exclusive XML Canonicalization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(875,
        "XML Output Encoding",
        "XML Output Encoding: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML Output Encoding: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML Output Encoding: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>Encoded as UTF-8</note>",
        "Serialized output declares UTF-8",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML Output Encoding» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(876,
        "Pretty Printing and Indentation",
        "Pretty Printing and Indentation: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["Pretty Printing and Indentation: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "Pretty Printing and Indentation: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --format input.xml",
        "Indented readable XML",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «Pretty Printing and Indentation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(877,
        "Whitespace-Sensitive Serialization",
        "Whitespace-Sensitive Serialization: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["Whitespace-Sensitive Serialization: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "Whitespace-Sensitive Serialization: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<pre xml:space=\"preserve\">  keep   spaces</pre>",
        "Serialized content preserves the original whitespace",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «Whitespace-Sensitive Serialization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(878,
        "XML to HTML Transformation",
        "XML to HTML Transformation: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML to HTML Transformation: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML to HTML Transformation: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc books-to-html.xsl books.xml > books.html",
        "books.html contains the rendered HTML table",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML to HTML Transformation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(879,
        "XML to Text Transformation",
        "XML to Text Transformation: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML to Text Transformation: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML to Text Transformation: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc books-to-text.xsl books.xml",
        "Plain text output: XML Guide",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML to Text Transformation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(880,
        "XML to JSON Conversion",
        "XML to JSON Conversion: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML to JSON Conversion: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML to JSON Conversion: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// XSLT 3.0 sketch\n<xsl:template match=\"book\"><xsl:map><xsl:map-entry key=\"'title'\" select=\"string(title)\" /></xsl:map></xsl:template>",
        "{\"title\":\"XML Guide\"}",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML to JSON Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(881,
        "JSON to XML Conversion",
        "JSON to XML Conversion: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["JSON to XML Conversion: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "JSON to XML Conversion: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const data = JSON.parse('{\"title\":\"XML Guide\"}');\nconst doc = document.implementation.createDocument(null, 'book');\ndoc.documentElement.textContent = data.title;\nnew XMLSerializer().serializeToString(doc);",
        "<book>XML Guide</book>",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «JSON to XML Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(882,
        "XML and CSV Interchange",
        "XML and CSV Interchange: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML and CSV Interchange: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML and CSV Interchange: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Serialize books as CSV: title,price\nconst rows = [...doc.querySelectorAll('book')].map(b => [b.querySelector('title').textContent, b.querySelector('price').textContent]);\nconst csv = rows.map(r => r.join(',')).join('\\n');",
        "XML Guide,25",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML and CSV Interchange» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(883,
        "XML and Database Interchange",
        "XML and Database Interchange: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML and Database Interchange: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML and Database Interchange: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Export database query result as XML -->\n<books><book id=\"1\"><title>XML Guide</title></book></books>",
        "Database rows are mapped to book elements",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML and Database Interchange» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(884,
        "XML MIME Types",
        "XML MIME Types: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["XML MIME Types: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "XML MIME Types: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<mime-types>\n  <type value=\"application/xml\">Generic XML document</type>\n  <type value=\"text/xml\">Legacy XML text</type>\n  <type value=\"application/xhtml+xml\">XHTML document</type>\n  <type value=\"image/svg+xml\">SVG image</type>\n</mime-types>",
        "application/xml is preferred; +xml suffix identifies XML-based formats",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «XML MIME Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(885,
        "application/xml",
        "application/xml: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["application/xml: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "application/xml: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<mime-types>\n  <type value=\"application/xml\">Generic XML document</type>\n  <type value=\"text/xml\">Legacy XML text</type>\n  <type value=\"application/xhtml+xml\">XHTML document</type>\n  <type value=\"image/svg+xml\">SVG image</type>\n</mime-types>",
        "application/xml is preferred; +xml suffix identifies XML-based formats",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «application/xml» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(886,
        "text/xml",
        "text/xml: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["text/xml: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "text/xml: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<mime-types>\n  <type value=\"application/xml\">Generic XML document</type>\n  <type value=\"text/xml\">Legacy XML text</type>\n  <type value=\"application/xhtml+xml\">XHTML document</type>\n  <type value=\"image/svg+xml\">SVG image</type>\n</mime-types>",
        "application/xml is preferred; +xml suffix identifies XML-based formats",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «text/xml» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(887,
        "application/*+xml",
        "application/*+xml: سریال‌سازی XML درخت داده را به بایت یا متن تبدیل می‌کند و canonicalization، تبدیل قالب‌ها و MIME Typeها تبادل داده را استاندارد می‌کنند.",
        ["application/*+xml: Canonical XML، C14N 1.1 و Exclusive C14N شکل یکتای سند را برای امضا و مقایسه می‌سازند؛ encoding و indentation روی خروجی اثر دارند.", "application/*+xml: تبدیل XML به HTML/متن/JSON/CSV و پایگاه داده با XSLT یا کد برنامه انجام می‌شود و MIME Type مناسب (application/xml، text/xml، +xml) انتقال را مشخص می‌کند.", "این درس بخشی از «46. XML Serialization and Data Interchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<mime-types>\n  <type value=\"application/xml\">Generic XML document</type>\n  <type value=\"text/xml\">Legacy XML text</type>\n  <type value=\"application/xhtml+xml\">XHTML document</type>\n  <type value=\"image/svg+xml\">SVG image</type>\n</mime-types>",
        "application/xml is preferred; +xml suffix identifies XML-based formats",
        "برای امضای دیجیتال همیشه canonicalization صریح را تعیین کن و در تبدیل XML به JSON ویژگی‌های تکرارشونده و namespace را با قرارداد مشخص نگه دار. (تمرین «application/*+xml» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
