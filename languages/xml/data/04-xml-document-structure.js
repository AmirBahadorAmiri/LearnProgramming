(function () {
    const add = xmlGroup("04. XML Document Structure");

    add(61,
        "Prolog",
        "Prolog: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Prolog: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Prolog: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!-- Prolog ends before the root element -->\n<note>Document content</note>",
        "Document content",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Prolog» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(62,
        "XML Declaration in the Prolog",
        "XML Declaration in the Prolog: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["XML Declaration in the Prolog: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "XML Declaration in the Prolog: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!-- Prolog ends before the root element -->\n<note>Document content</note>",
        "Document content",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «XML Declaration in the Prolog» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(63,
        "Document Type Declaration",
        "Document Type Declaration: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Document Type Declaration: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Document Type Declaration: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<!DOCTYPE note SYSTEM \"note.dtd\">\n<note>\n  <to>Ali</to>\n  <message>Hello</message>\n</note>",
        "note document validated by not giving an unsupported element",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Document Type Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(64,
        "Internal DTD Subset",
        "Internal DTD Subset: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Internal DTD Subset: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Internal DTD Subset: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "Hello",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Internal DTD Subset» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(65,
        "External DTD Subset",
        "External DTD Subset: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["External DTD Subset: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "External DTD Subset: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note SYSTEM \"note.dtd\">\n<!-- note.dtd: <!ELEMENT note (to, message)> -->\n<note><to>Ali</to><message>Hello</message></note>",
        "Hello",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «External DTD Subset» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(66,
        "Document Element",
        "Document Element: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Document Element: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Document Element: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<catalog>\n  <book>XML Basics</book>\n</catalog>",
        "catalog is the only root element",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Document Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(67,
        "Document Content",
        "Document Content: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Document Content: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Document Content: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<article>\n  <title>XML Structure</title>\n  <body><paragraph>Content lives inside the root.</paragraph></body>\n</article>",
        "XML Structure: Content lives inside the root.",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Document Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(68,
        "Document Type",
        "Document Type: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Document Type: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Document Type: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<!DOCTYPE note SYSTEM \"note.dtd\">\n<note>\n  <to>Ali</to>\n  <message>Hello</message>\n</note>",
        "note document validated by not giving an unsupported element",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Document Type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(69,
        "Document Structure and Hierarchy",
        "Document Structure and Hierarchy: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Document Structure and Hierarchy: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Document Structure and Hierarchy: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<company>\n  <department name=\"engineering\">\n    <team>platform</team>\n  </department>\n</company>",
        "company > department > team",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Document Structure and Hierarchy» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(70,
        "Single Root Element Rule",
        "Single Root Element Rule: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Single Root Element Rule: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Single Root Element Rule: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<catalog>\n  <book>XML Basics</book>\n</catalog>",
        "catalog is the only root element",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Single Root Element Rule» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(71,
        "XML Document vs XML Fragment",
        "XML Document vs XML Fragment: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["XML Document vs XML Fragment: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "XML Document vs XML Fragment: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Document needs one root; fragment can have several nodes -->\n<item>One</item>\n<item>Two</item>",
        "Two sibling item nodes",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «XML Document vs XML Fragment» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(72,
        "XML Document Information",
        "XML Document Information: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["XML Document Information: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "XML Document Information: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<info>\n  <title>XML Info</title>\n  <version>1.0</version>\n</info>",
        "Info title XML Info version 1.0",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «XML Document Information» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(73,
        "Document-Level Constraints",
        "Document-Level Constraints: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["Document-Level Constraints: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "Document-Level Constraints: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<!DOCTYPE note SYSTEM \"note.dtd\">\n<note>\n  <to>Ali</to>\n  <message>Hello</message>\n</note>",
        "note document validated by not giving an unsupported element",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «Document-Level Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(74,
        "XML File Organization",
        "XML File Organization: ساختار سند XML شامل پرولگ، اعلان‌ها، عنصر ریشه و محتوای درختی است.",
        ["XML File Organization: پرولگ می‌تواند اعلان XML، DOCTYPE و کامنت داشته باشد و پس از آن دقیقاً یک عنصر ریشه قرار می‌گیرد.", "XML File Organization: DOCTYPE نوع سند و زیرمجموعه DTD را معرفی می‌کند و سلسله‌مراتب عناصر محتوای سند را می‌سازد.", "این درس بخشی از «04. XML Document Structure» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<project>\n  <directories>\n    <directory>data</directory>\n    <directory>schemas</directory>\n    <directory>styles</directory>\n  </directories>\n</project>",
        "data, schemas, styles",
        "ساختار سند را ساده نگه دار و از عنصر ریشه برای تعیین نوع و نسخهٔ داده استفاده کن. (تمرین «XML File Organization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
