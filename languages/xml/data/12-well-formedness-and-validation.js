(function () {
    const add = xmlGroup("12. Well-Formedness and Validation");

    add(203,
        "Well-Formed XML",
        "Well-Formed XML: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Well-Formed XML: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Well-Formed XML: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<note><to>Ali</to><message>Hello</message></note>",
        "Well-formed: one root, balanced tags, quoted attributes",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Well-Formed XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(204,
        "Valid XML",
        "Valid XML: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Valid XML: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Valid XML: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "Valid against the internal DTD",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Valid XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(205,
        "Well-Formedness Constraints",
        "Well-Formedness Constraints: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Well-Formedness Constraints: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Well-Formedness Constraints: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- One root element, matching tags, legal characters -->\n<note><text>OK</text></note>",
        "Node is well-formed",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Well-Formedness Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(206,
        "Validity Constraints",
        "Validity Constraints: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Validity Constraints: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Validity Constraints: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "Valid against the internal DTD",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Validity Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(207,
        "XML Parser Error Detection",
        "XML Parser Error Detection: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["XML Parser Error Detection: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "XML Parser Error Detection: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst doc = parser.parseFromString('<note><to>Ali</note>', 'application/xml');\nconsole.log(doc.querySelector('parsererror') ? 'parse error' : 'ok');",
        "parse error",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «XML Parser Error Detection» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(208,
        "Root Element Validation",
        "Root Element Validation: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Root Element Validation: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Root Element Validation: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note><message>Only one root</message></note>",
        "Root element note found",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Root Element Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(209,
        "Tag Matching",
        "Tag Matching: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Tag Matching: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Tag Matching: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note><message>Hello</message></note>",
        "Start and end tags match",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Tag Matching» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(210,
        "Proper Nesting",
        "Proper Nesting: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Proper Nesting: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Proper Nesting: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<outer><inner>Text</inner></outer>",
        "Properly nested",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Proper Nesting» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(211,
        "Attribute Value Quoting",
        "Attribute Value Quoting: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Attribute Value Quoting: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Attribute Value Quoting: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note id=\"n1\" lang='fa'>Quoted</note>",
        "All attribute values are quoted",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Attribute Value Quoting» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(212,
        "Duplicate Attribute Restrictions",
        "Duplicate Attribute Restrictions: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Duplicate Attribute Restrictions: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Duplicate Attribute Restrictions: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Invalid: <note id=\"1\" id=\"2\"> -->\n<note id=\"1\">Unique attribute names</note>",
        "Valid: each attribute appears once",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Duplicate Attribute Restrictions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(213,
        "Entity Declaration Requirements",
        "Entity Declaration Requirements: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Entity Declaration Requirements: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Entity Declaration Requirements: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ENTITY name \"Ali\"> ]>\n<note>&name;</note>",
        "Entity declared before use: Ali",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Entity Declaration Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(214,
        "DTD Validation",
        "DTD Validation: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["DTD Validation: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "DTD Validation: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --valid --noout note.xml",
        "note.xml is valid against its DTD",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «DTD Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(215,
        "XML Schema Validation",
        "XML Schema Validation: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["XML Schema Validation: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "XML Schema Validation: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema note.xsd note.xml",
        "note.xml validates against note.xsd",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «XML Schema Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(216,
        "Validation Workflow",
        "Validation Workflow: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Validation Workflow: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Validation Workflow: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout note.xml && xmllint --noout --schema note.xsd note.xml",
        "well-formed -> schema valid",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Validation Workflow» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(217,
        "Schema-Aware and Non-Schema-Aware Processing",
        "Schema-Aware and Non-Schema-Aware Processing: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Schema-Aware and Non-Schema-Aware Processing: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Schema-Aware and Non-Schema-Aware Processing: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Schema-aware parser knows types and defaults from XSD -->\n<note><count>5</count></note>",
        "Schema-aware processing can type count as an integer",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Schema-Aware and Non-Schema-Aware Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(218,
        "Validation Error Reporting",
        "Validation Error Reporting: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["Validation Error Reporting: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "Validation Error Reporting: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- line 3: element \"massage\" is not expected; expected \"message\" -->\n<note><massage>Typo</massage></note>",
        "Validation error at line 3: unexpected element massage",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «Validation Error Reporting» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(219,
        "XML Validator Tools",
        "XML Validator Tools: سند XML ابتدا باید well-formed باشد؛ اعتبارسنجی (valid) مرحلهٔ بعدی با DTD یا Schema است.",
        ["XML Validator Tools: قواعد well-formedness شامل ریشهٔ یکتا، تگ‌های متوازن، نقل‌قول ویژگی، نبود ویژگی تکراری و نویسه‌های مجاز است.", "XML Validator Tools: اعتبارسنجی ساختار و نوع داده را بر اساس DTD یا XSD بررسی می‌کند و خطاها را از طریق parser یا ابزار اعتبارسنج گزارش می‌دهد.", "این درس بخشی از «12. Well-Formedness and Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema note.xsd note.xml",
        "note.xml validates against note.xsd",
        "خطای well-formedness را همیشه قبل از خطای اعتبارسنجی برطرف کن؛ بسیاری از parserها تا رفع آن سراغ DTD/XSD نمی‌روند. (تمرین «XML Validator Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

})();
