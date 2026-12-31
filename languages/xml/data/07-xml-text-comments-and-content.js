(function () {
    const add = xmlGroup("07. XML Text, Comments and Content");

    add(114,
        "Text Nodes",
        "Text Nodes: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Text Nodes: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Text Nodes: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<message>Plain character data</message>",
        "Plain character data",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Text Nodes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(115,
        "Character Data",
        "Character Data: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Character Data: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Character Data: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<message>Plain character data</message>",
        "Plain character data",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Character Data» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(116,
        "CDATA Sections",
        "CDATA Sections: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["CDATA Sections: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "CDATA Sections: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<script><![CDATA[\nif (a < b && b > 0) {\n  console.log(\"safe\");\n}\n]]></script>",
        "if (a < b && b > 0) {\n  console.log(\"safe\");\n}",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «CDATA Sections» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(117,
        "CDATA Syntax",
        "CDATA Syntax: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["CDATA Syntax: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "CDATA Syntax: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<script><![CDATA[\nif (a < b && b > 0) {\n  console.log(\"safe\");\n}\n]]></script>",
        "if (a < b && b > 0) {\n  console.log(\"safe\");\n}",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «CDATA Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(118,
        "CDATA Restrictions",
        "CDATA Restrictions: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["CDATA Restrictions: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "CDATA Restrictions: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sample><![CDATA[Text cannot contain the closing delimiter]]></sample>\n<!-- The closing delimiter cannot appear literally inside CDATA -->",
        "CDATA cannot nest or contain its closing delimiter.",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «CDATA Restrictions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(119,
        "CDATA vs Escaped Text",
        "CDATA vs Escaped Text: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["CDATA vs Escaped Text: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "CDATA vs Escaped Text: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- CDATA -->\n<code><![CDATA[<tag>]]></code>\n<!-- Escaped -->\n<code>&lt;tag&gt;</code>",
        "Both represent the text <tag>.",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «CDATA vs Escaped Text» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(120,
        "XML Comments",
        "XML Comments: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["XML Comments: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "XML Comments: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Single-line comment -->\n<note>\n  <!-- Comments are ignored by parsers -->\n  <message>Hello</message>\n</note>",
        "Hello",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XML Comments» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(121,
        "Comment Syntax",
        "Comment Syntax: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Comment Syntax: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Comment Syntax: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Single-line comment -->\n<note>\n  <!-- Comments are ignored by parsers -->\n  <message>Hello</message>\n</note>",
        "Hello",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Comment Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(122,
        "Comment Restrictions",
        "Comment Restrictions: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Comment Restrictions: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Comment Restrictions: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Comments cannot contain double hyphens -->\n<note>Valid comment content</note>",
        "Valid comment content",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Comment Restrictions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(123,
        "Processing Instructions",
        "Processing Instructions: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Processing Instructions: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Processing Instructions: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml-stylesheet type=\"text/xsl\" href=\"style.xsl\"?>\n<page>Styled XML</page>",
        "Processing instruction target is xml-stylesheet",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Processing Instructions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(124,
        "Processing Instruction Target",
        "Processing Instruction Target: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Processing Instruction Target: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Processing Instruction Target: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml-stylesheet type=\"text/xsl\" href=\"style.xsl\"?>\n<page>Styled XML</page>",
        "Processing instruction target is xml-stylesheet",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Processing Instruction Target» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(125,
        "Document Whitespace",
        "Document Whitespace: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Document Whitespace: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Document Whitespace: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<poem xml:space=\"preserve\">\n  Roses are red,\n    Violets are blue.\n</poem>",
        "Roses are red,\n    Violets are blue.",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Document Whitespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(126,
        "Significant and Insignificant Whitespace",
        "Significant and Insignificant Whitespace: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Significant and Insignificant Whitespace: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Significant and Insignificant Whitespace: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<poem xml:space=\"preserve\">\n  Roses are red,\n    Violets are blue.\n</poem>",
        "Roses are red,\n    Violets are blue.",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Significant and Insignificant Whitespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(127,
        "Mixed Content",
        "Mixed Content: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Mixed Content: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Mixed Content: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<description>An <em>important</em> note</description>",
        "An important note",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Mixed Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(128,
        "Preserving Whitespace",
        "Preserving Whitespace: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Preserving Whitespace: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Preserving Whitespace: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<poem xml:space=\"preserve\">\n  Roses are red,\n    Violets are blue.\n</poem>",
        "Roses are red,\n    Violets are blue.",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Preserving Whitespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(129,
        "xml:space Attribute",
        "xml:space Attribute: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["xml:space Attribute: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "xml:space Attribute: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<pre xml:space=\"preserve\">  two leading spaces</pre>",
        "  two leading spaces",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xml:space Attribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(130,
        "Text Content and Entity References",
        "Text Content and Entity References: محتوای متنی، CDATA، کامنت‌ها و دستورهای پردازشی بخش‌های غیرعنصری سند XML را تشکیل می‌دهند.",
        ["Text Content and Entity References: متن می‌تواند شامل ارجاع‌های موجودیت باشد، CDATA متن خام بدون تفسیر تگ‌ها را نگه می‌دارد و کامنت‌ها برای انسان توضیح می‌دهند.", "Text Content and Entity References: دستورهای پردازشی برای برنامه‌های کاربردی پیام دارند و فضای سفید بسته به نوع سند ممکن است معنادار یا فقط قالب‌بندی باشد.", "این درس بخشی از «07. XML Text, Comments and Content» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>Tom &amp; Jerry &lt;3 XML</text>",
        "Tom & Jerry <3 XML",
        "برای دادهٔ متنی که شامل تگ‌های XML است از CDATA یا escape استفاده کن و xml:space را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Text Content and Entity References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
