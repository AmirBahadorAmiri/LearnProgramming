(function () {
    const add = xmlGroup("03. XML Document Syntax");

    add(41,
        "XML Syntax Rules",
        "XML Syntax Rules: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Syntax Rules: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Syntax Rules: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>\n  <to>Ali</to>\n  <message>Well-formed XML</message>\n</note>",
        "Well-formed XML",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Syntax Rules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(42,
        "XML Documents and XML Fragments",
        "XML Documents and XML Fragments: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Documents and XML Fragments: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Documents and XML Fragments: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XML fragment: no XML declaration and one root -->\n<item>Apple</item>",
        "item: Apple",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Documents and XML Fragments» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(43,
        "XML Declaration",
        "XML Declaration: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Declaration: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Declaration: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<note>Declaration example</note>",
        "Declaration example",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(44,
        "XML Version Declaration",
        "XML Version Declaration: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Version Declaration: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Version Declaration: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<note>Declaration example</note>",
        "Declaration example",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Version Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(45,
        "Encoding Declaration",
        "Encoding Declaration: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Encoding Declaration: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Encoding Declaration: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<note>Declaration example</note>",
        "Declaration example",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Encoding Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(46,
        "Standalone Declaration",
        "Standalone Declaration: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Standalone Declaration: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Standalone Declaration: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<note>Declaration example</note>",
        "Declaration example",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Standalone Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(47,
        "Root Element",
        "Root Element: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Root Element: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Root Element: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<library>\n  <book>XML Guide</book>\n</library>",
        "library root contains 1 book",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Root Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(48,
        "Start Tags and End Tags",
        "Start Tags and End Tags: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Start Tags and End Tags: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Start Tags and End Tags: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note>\n  <message>Start and end tags</message>\n</note>",
        "Start and end tags",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Start Tags and End Tags» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(49,
        "Empty-Element Tags",
        "Empty-Element Tags: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Empty-Element Tags: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Empty-Element Tags: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note>\n  <attachment filename=\"photo.jpg\" />\n</note>",
        "attachment: photo.jpg",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Empty-Element Tags» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(50,
        "Element Nesting",
        "Element Nesting: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Element Nesting: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Element Nesting: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<library>\n  <shelf>\n    <book>XML Basics</book>\n  </shelf>\n</library>",
        "book nested in shelf nested in library",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Element Nesting» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(51,
        "Case Sensitivity",
        "Case Sensitivity: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Case Sensitivity: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Case Sensitivity: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Correct -->\n<note>Hello</note>\n<!-- Wrong: <Note>Hello</note> is not well-formed -->",
        "Tag names are case-sensitive.",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Case Sensitivity» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(52,
        "Attribute Quoting",
        "Attribute Quoting: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Attribute Quoting: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Attribute Quoting: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note id=\"1\" lang='fa'>Attributes need quotes</note>",
        "Attributes need quotes",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Attribute Quoting» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(53,
        "Reserved Characters",
        "Reserved Characters: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Reserved Characters: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Reserved Characters: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<formula>1 &lt; 2 &amp;&amp; 3 &gt; 2</formula>",
        "1 < 2 && 3 > 2",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Reserved Characters» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(54,
        "Whitespace in XML",
        "Whitespace in XML: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Whitespace in XML: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Whitespace in XML: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note>\n  <message>Whitespace   is preserved in text</message>\n</note>",
        "Whitespace   is preserved in text",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Whitespace in XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(55,
        "Line Endings",
        "Line Endings: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Line Endings: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Line Endings: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note>Line one\nLine two</note>",
        "Line one\nLine two",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Line Endings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(56,
        "Well-Formed XML",
        "Well-Formed XML: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Well-Formed XML: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Well-Formed XML: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>\n  <to>Ali</to>\n  <message>Well-formed XML</message>\n</note>",
        "Well-formed XML",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Well-Formed XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(57,
        "Malformed XML",
        "Malformed XML: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["Malformed XML: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "Malformed XML: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<note>\n  <to>Ali</to>\n  <message>Unclosed tag\n</note>",
        "Parse error: mismatched tag; closing </message> is missing",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «Malformed XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(58,
        "XML Comments",
        "XML Comments: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Comments: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Comments: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- This is an XML comment -->\n<note>Comments are ignored by parsers</note>",
        "Comments are ignored by parsers",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Comments» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(59,
        "XML Processing Instructions",
        "XML Processing Instructions: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Processing Instructions: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Processing Instructions: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml-stylesheet type=\"text/xsl\" href=\"style.xsl\"?>\n<note>Processing instruction example</note>",
        "Processing instruction targets the XML processor",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Processing Instructions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(60,
        "XML Declaration vs Processing Instruction",
        "XML Declaration vs Processing Instruction: سینتکس XML بر تگ‌های متوازن، نقل‌قول اجباری مقادیر ویژگی و ساختار درختی تک‌ریشه استوار است.",
        ["XML Declaration vs Processing Instruction: اعلان XML، ریشه، تگ شروع و پایان، تگ خالی، تودرتویی و حساسیت به حروف بزرگ و کوچک قواعد اصلی سند هستند.", "XML Declaration vs Processing Instruction: نویسه‌های رزروشده باید escape شوند، کامنت‌ها و دستورهای پردازشی مجازند و سند باید well-formed باشد.", "این درس بخشی از «03. XML Document Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<?app mode=\"read\"?>\n<note>Declaration first, PI after</note>",
        "Declaration first, PI after",
        "قبل از رفع خطاهای منطقی، سند را با یک ابزار XML اعتبارسنجی کن تا خطاهای نگارشی مشخص شوند. (تمرین «XML Declaration vs Processing Instruction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
