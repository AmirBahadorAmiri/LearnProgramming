(function () {
    const add = xmlGroup("49. XML Command-Line Tools and Processors");

    add(926,
        "xmllint",
        "xmllint: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["xmllint: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "xmllint: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --nonet books.xml",
        "books.xml is well-formed",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «xmllint» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(927,
        "XMLStarlet",
        "XMLStarlet: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XMLStarlet: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XMLStarlet: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlstarlet sel -t -v '//book/title' books.xml",
        "XML Guide",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XMLStarlet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(928,
        "xmlwf",
        "xmlwf: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["xmlwf: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "xmlwf: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlwf books.xml",
        "books.xml is well-formed (no output)",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «xmlwf» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(929,
        "xsltproc",
        "xsltproc: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["xsltproc: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "xsltproc: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc style.xsl books.xml",
        "Transformed XML output",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «xsltproc» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(930,
        "Saxon",
        "Saxon: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["Saxon: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "Saxon: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "saxon -s:books.xml -xsl:style.xsl -o:out.xml",
        "Saxon transforms books.xml to out.xml",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «Saxon» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(931,
        "BaseX Command-Line Tools",
        "BaseX Command-Line Tools: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["BaseX Command-Line Tools: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "BaseX Command-Line Tools: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -q \"collection('books')//book/title\"",
        "XML Guide",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «BaseX Command-Line Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(932,
        "eXist-db Tools",
        "eXist-db Tools: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["eXist-db Tools: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "eXist-db Tools: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "exist-db eval \"collection('/db/books')//book/title\"",
        "XML Guide",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «eXist-db Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(933,
        "XML Formatting and Pretty Printing",
        "XML Formatting and Pretty Printing: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XML Formatting and Pretty Printing: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XML Formatting and Pretty Printing: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --format books.xml > pretty.xml",
        "pretty.xml is indented and readable",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XML Formatting and Pretty Printing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(934,
        "XML Validation from the Command Line",
        "XML Validation from the Command Line: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XML Validation from the Command Line: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XML Validation from the Command Line: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout books.xml",
        "Document is well-formed",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XML Validation from the Command Line» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(935,
        "DTD Validation from the Command Line",
        "DTD Validation from the Command Line: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["DTD Validation from the Command Line: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "DTD Validation from the Command Line: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --valid --noout books.xml",
        "Document is valid against its DTD",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «DTD Validation from the Command Line» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(936,
        "XSD Validation from the Command Line",
        "XSD Validation from the Command Line: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XSD Validation from the Command Line: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XSD Validation from the Command Line: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema books.xsd books.xml",
        "books.xml validates against books.xsd",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XSD Validation from the Command Line» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(937,
        "XPath Evaluation from the Command Line",
        "XPath Evaluation from the Command Line: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XPath Evaluation from the Command Line: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XPath Evaluation from the Command Line: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --xpath 'string(//book[1]/title)' books.xml",
        "XML Guide",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XPath Evaluation from the Command Line» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(938,
        "XSLT Transformation from the Command Line",
        "XSLT Transformation from the Command Line: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XSLT Transformation from the Command Line: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XSLT Transformation from the Command Line: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc --output books.html style.xsl books.xml",
        "books.html created",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XSLT Transformation from the Command Line» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(939,
        "XQuery Execution from the Command Line",
        "XQuery Execution from the Command Line: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XQuery Execution from the Command Line: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XQuery Execution from the Command Line: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -q \"for $b in doc('books.xml')//book return $b/title\"",
        "XML Guide",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XQuery Execution from the Command Line» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(940,
        "XML Diff Tools",
        "XML Diff Tools: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XML Diff Tools: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XML Diff Tools: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmldiff old.xml new.xml",
        "Lists element and attribute differences between the documents",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XML Diff Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(941,
        "XML Catalog Tools",
        "XML Catalog Tools: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["XML Catalog Tools: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "XML Catalog Tools: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlcatalog catalog.xml \"urn:books:xsd\"",
        "Resolves the URN to a local schema path",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «XML Catalog Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(942,
        "Batch XML Processing",
        "Batch XML Processing: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["Batch XML Processing: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "Batch XML Processing: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for f in *.xml; do xmllint --noout --schema books.xsd \"$f\" || exit 1; done",
        "Validates every XML file and stops on first error",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «Batch XML Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(943,
        "Automating XML Workflows",
        "Automating XML Workflows: ابزارهای خط فرمان پردازش، اعتبارسنجی، تبدیل و پرس‌وجوی XML را بدون نوشتن برنامهٔ اختصاصی ممکن می‌کنند.",
        ["Automating XML Workflows: xmllint فرمت/اعتبارسنجی/Dtd/XSD/XPath، XMLStarlet انتخاب و ویرایش، xmlwf بررسی well-formedness، xsltproc تبدیل XSLT و Saxon/BaseX/XQuery پردازش‌های پیشرفته را انجام می‌دهند.", "Automating XML Workflows: این ابزارها در اسکریپت‌ها و CI با diff، catalog و پردازش دسته‌ای قابل خودکارسازی هستند.", "این درس بخشی از «49. XML Command-Line Tools and Processors» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "#!/bin/sh\nset -e\nfor f in *.xml; do xmllint --noout --nonet \"$f\"; done\nxsltproc style.xsl books.xml > out.html",
        "Shell workflow validates all XML then transforms books.xml",
        "گزینه‌های امنیتی (--nonet، --noent برای ورودی نامطمئن) را در اسکریپت‌ها فراموش نکن و نسخهٔ ابزار را در CI ثابت نگه دار. (تمرین «Automating XML Workflows» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

})();
