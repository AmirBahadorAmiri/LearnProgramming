(function () {
    const add = xmlGroup("56. Debugging, Testing and Quality Assurance");

    add(1052,
        "XML Debugging",
        "XML Debugging: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XML Debugging: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XML Debugging: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- xmllint output example -->\nline 3: parser error : Opening and ending tag mismatch: message line 2 and note\n<message>Hello</note>",
        "Parser reports line 3 mismatch between message and note tags",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XML Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "text");

    add(1053,
        "Syntax Error Diagnosis",
        "Syntax Error Diagnosis: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Syntax Error Diagnosis: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Syntax Error Diagnosis: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note>\n  <message>Unclosed tag\n</note>",
        "Syntax error: message start tag is not closed before note ends",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Syntax Error Diagnosis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1054,
        "Parser Error Messages",
        "Parser Error Messages: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Parser Error Messages: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Parser Error Messages: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- xmllint output example -->\nline 3: parser error : Opening and ending tag mismatch: message line 2 and note\n<message>Hello</note>",
        "Parser reports line 3 mismatch between message and note tags",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Parser Error Messages» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "text");

    add(1055,
        "Namespace Debugging",
        "Namespace Debugging: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Namespace Debugging: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Namespace Debugging: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<x:note xmlns:x=\"urn:notes\"><x:title>Hi</x:title></x:note>', 'application/xml');\nconsole.log(doc.getElementsByTagName('title').length, doc.getElementsByTagNameNS('urn:notes', 'title').length);",
        "0 1",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Namespace Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1056,
        "Encoding Debugging",
        "Encoding Debugging: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Encoding Debugging: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Encoding Debugging: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>café</note>",
        "Correct UTF-8 encoding: café",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Encoding Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1057,
        "DTD Validation Testing",
        "DTD Validation Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["DTD Validation Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "DTD Validation Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --valid note.xml && xmllint --noout --schema note.xsd note.xml",
        "DTD and XSD validation tests passed",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «DTD Validation Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1058,
        "XSD Validation Testing",
        "XSD Validation Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XSD Validation Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XSD Validation Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --valid note.xml && xmllint --noout --schema note.xsd note.xml",
        "DTD and XSD validation tests passed",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XSD Validation Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1059,
        "XPath Testing",
        "XPath Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XPath Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XPath Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --xpath 'count(//book)' books.xml",
        "2",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XPath Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1060,
        "XSLT Testing",
        "XSLT Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XSLT Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XSLT Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc style.xsl books.xml | xmllint --noout -",
        "XSLT output is well-formed XML",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XSLT Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1061,
        "XQuery Testing",
        "XQuery Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XQuery Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XQuery Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -q \"count(doc('books.xml')//book)\"",
        "2",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XQuery Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1062,
        "DOM Testing",
        "DOM Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["DOM Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "DOM Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<books><book>XML</book></books>', 'application/xml');\nconsole.log(doc.querySelectorAll('book').length === 1 ? 'PASS' : 'FAIL');",
        "PASS",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «DOM Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1063,
        "Test XML Fixtures",
        "Test XML Fixtures: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Test XML Fixtures: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Test XML Fixtures: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<fixture name=\"valid-book.xml\">\n  <book id=\"b1\"><title>XML Guide</title><price>25</price></book>\n</fixture>",
        "Fixture provides a known valid document for tests",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Test XML Fixtures» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1064,
        "Positive Validation Tests",
        "Positive Validation Tests: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Positive Validation Tests: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Positive Validation Tests: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema books.xsd fixtures/valid-book.xml && echo PASS",
        "PASS",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Positive Validation Tests» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1065,
        "Negative Validation Tests",
        "Negative Validation Tests: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Negative Validation Tests: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Negative Validation Tests: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema books.xsd fixtures/negative-price.xml && echo UNEXPECTED || echo PASS",
        "PASS",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Negative Validation Tests» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1066,
        "Regression Testing",
        "Regression Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Regression Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Regression Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "npm test -- xml-regression",
        "Regression suite compares canonical outputs and validation results",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Regression Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1067,
        "Schema Test Suites",
        "Schema Test Suites: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Schema Test Suites: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Schema Test Suites: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "ctest --test-dir schema-tests",
        "Runs positive and negative schema test cases",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Schema Test Suites» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1068,
        "XSLT Test Suites",
        "XSLT Test Suites: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XSLT Test Suites: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XSLT Test Suites: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc --nonet test-suite/run.xsl test-suite/cases.xml",
        "Runs XSLT conformance cases",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XSLT Test Suites» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1069,
        "XQuery Test Suites",
        "XQuery Test Suites: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XQuery Test Suites: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XQuery Test Suites: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -q \"xquery:test('test-suite/cases.xq')\"",
        "Runs XQuery unit tests",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XQuery Test Suites» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1070,
        "XML Diff and Comparison",
        "XML Diff and Comparison: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["XML Diff and Comparison: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "XML Diff and Comparison: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --c14n old.xml > old.c14n && xmllint --c14n new.xml > new.c14n && diff -u old.c14n new.c14n",
        "Canonical diff shows meaningful XML changes only",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «XML Diff and Comparison» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1071,
        "Automated XML Testing",
        "Automated XML Testing: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Automated XML Testing: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Automated XML Testing: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "#!/bin/sh\nset -e\nfor f in tests/positive/*.xml; do xmllint --noout --schema books.xsd \"$f\"; done\nfor f in tests/negative/*.xml; do ! xmllint --noout --schema books.xsd \"$f\"; done",
        "All positive files pass and all negative files fail validation as expected",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Automated XML Testing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1072,
        "Continuous Integration for XML Projects",
        "Continuous Integration for XML Projects: اشکال‌زدایی و تست XML شامل تشخیص خطای نحو/namespace/encoding، تست مثبت و منفی، fixture، regression و خودکارسازی در CI است.",
        ["Continuous Integration for XML Projects: پیام خطای parser معمولاً شماره خط و ستون و علت را می‌دهد؛ تست DTD/XSD/XPath/XSLT/XQuery/DOM با ورودی‌های معتبر و نامعتبر انجام می‌شود.", "Continuous Integration for XML Projects: Fixtureهای XML، تست‌های مثبت/منفی، مقایسهٔ خروجی، suiteهای استاندارد و CI، جلوی شکستن تغییرات آینده را می‌گیرند.", "این درس بخشی از «56. Debugging, Testing and Quality Assurance» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "# .github/workflows/xml.yml\nname: XML CI\non: [push, pull_request]\njobs:\n  validate:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: xmllint --noout --nonet --schema books.xsd books.xml",
        "CI validates XML on every push and pull request",
        "هر باگ XML را به یک تست منفی کوچک تبدیل کن تا در آینده قبل از انتشار گرفته شود و خروجی تست را با canonicalization یا diff دقیق مقایسه کن. (تمرین «Continuous Integration for XML Projects» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "yaml");

})();
