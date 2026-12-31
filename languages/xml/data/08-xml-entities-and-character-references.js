(function () {
    const add = xmlGroup("08. XML Entities and Character References");

    add(131,
        "What are XML Entities?",
        "What are XML Entities?: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["What are XML Entities?: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "What are XML Entities?: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>Entities start with &amp; and end with ;</text>",
        "Entities start with & and end with ;",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «What are XML Entities?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(132,
        "Predefined Entities",
        "Predefined Entities: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Predefined Entities: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Predefined Entities: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>Less: &lt;, Greater: &gt;, Amp: &amp;, Quote: &quot;, Apostrophe: &apos;</text>",
        "Less: <, Greater: >, Amp: &, Quote: \", Apostrophe: '",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Predefined Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(133,
        "Named Entity References",
        "Named Entity References: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Named Entity References: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Named Entity References: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>Less: &lt;, Greater: &gt;, Amp: &amp;, Quote: &quot;, Apostrophe: &apos;</text>",
        "Less: <, Greater: >, Amp: &, Quote: \", Apostrophe: '",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Named Entity References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(134,
        "Character References",
        "Character References: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Character References: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Character References: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>&#65; &#x42; &#x1F600;</text>",
        "A B 😀",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Character References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(135,
        "Decimal Character References",
        "Decimal Character References: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Decimal Character References: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Decimal Character References: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>&#65; &#x42; &#x1F600;</text>",
        "A B 😀",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Decimal Character References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(136,
        "Hexadecimal Character References",
        "Hexadecimal Character References: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Hexadecimal Character References: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Hexadecimal Character References: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>&#65; &#x42; &#x1F600;</text>",
        "A B 😀",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Hexadecimal Character References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(137,
        "Entity Declarations",
        "Entity Declarations: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Entity Declarations: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Entity Declarations: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY company \"OpenXML\">\n]>\n<note>Welcome to &company;</note>",
        "Welcome to OpenXML",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Entity Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(138,
        "Internal General Entities",
        "Internal General Entities: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Internal General Entities: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Internal General Entities: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY company \"OpenXML\">\n]>\n<note>Welcome to &company;</note>",
        "Welcome to OpenXML",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Internal General Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(139,
        "External General Entities",
        "External General Entities: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["External General Entities: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "External General Entities: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY ext SYSTEM \"external.txt\">\n]>\n<note>&ext;</note>",
        "Content of external.txt is inserted",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «External General Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(140,
        "Parsed Entities",
        "Parsed Entities: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Parsed Entities: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Parsed Entities: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY parsed \"Parsed text\">\n  <!ENTITY logo SYSTEM \"logo.png\" NDATA png>\n]>\n<note>&parsed;</note>",
        "Parsed text",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Parsed Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(141,
        "Unparsed Entities",
        "Unparsed Entities: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Unparsed Entities: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Unparsed Entities: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY parsed \"Parsed text\">\n  <!ENTITY logo SYSTEM \"logo.png\" NDATA png>\n]>\n<note>&parsed;</note>",
        "Parsed text",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Unparsed Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(142,
        "Parameter Entities",
        "Parameter Entities: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Parameter Entities: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Parameter Entities: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- common.dtd contains: <!ENTITY % common \"CDATA\"> <!ATTLIST note id %common; #IMPLIED> -->\n<!DOCTYPE note SYSTEM \"common.dtd\">\n<note id=\"n1\">Parameter entity used</note>",
        "Parameter entity used",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Parameter Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(143,
        "Entity Expansion",
        "Entity Expansion: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Entity Expansion: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Entity Expansion: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY name \"Ali\">\n  <!ENTITY greeting \"Hello &name;\">\n]>\n<note>&greeting;</note>",
        "Hello Ali",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Entity Expansion» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(144,
        "Entity Replacement Text",
        "Entity Replacement Text: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Entity Replacement Text: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Entity Replacement Text: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY name \"Ali\">\n  <!ENTITY greeting \"Hello &name;\">\n]>\n<note>&greeting;</note>",
        "Hello Ali",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Entity Replacement Text» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(145,
        "Entity Reference Syntax",
        "Entity Reference Syntax: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Entity Reference Syntax: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Entity Reference Syntax: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>Entities start with &amp; and end with ;</text>",
        "Entities start with & and end with ;",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Entity Reference Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(146,
        "Ampersand Escaping",
        "Ampersand Escaping: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Ampersand Escaping: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Ampersand Escaping: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<formula>a &lt; b &amp;&amp; c &gt; d</formula>",
        "a < b && c > d",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Ampersand Escaping» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(147,
        "Less-Than and Greater-Than Escaping",
        "Less-Than and Greater-Than Escaping: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Less-Than and Greater-Than Escaping: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Less-Than and Greater-Than Escaping: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<formula>a &lt; b &amp;&amp; c &gt; d</formula>",
        "a < b && c > d",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Less-Than and Greater-Than Escaping» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(148,
        "Entity Security Considerations",
        "Entity Security Considerations: موجودیت‌ها (Entities) و ارجاع‌های نویسه‌ای راهی برای جایگزینی متن یا نویسه‌های خاص در XML هستند.",
        ["Entity Security Considerations: موجودیت‌های از پیش تعریف‌شده مانند &lt; و &amp; و ارجاع‌های دهدهی یا شانزده‌شانزدهی امکان نمایش نویسه‌های رزروشده را می‌دهند.", "Entity Security Considerations: موجودیت‌های عمومی و پارامتری را می‌توان در DTD تعریف کرد، اما گسترش موجودیت‌ها منبع مهمی برای حملات امنیتی است.", "این درس بخشی از «08. XML Entities and Character References» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Disable external entity resolution in untrusted XML -->\n<safeParser dtd=\"disabled\" externalEntities=\"disabled\" />",
        "safeParser: dtd disabled, externalEntities disabled",
        "در سندهای واقعی کمترین استفاده را از موجودیت‌های سفارشی بکن و در پردازش XML نامعتبر، گسترش موجودیت خارجی را غیرفعال کن. (تمرین «Entity Security Considerations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
