(function () {
    const add = xmlGroup("34. XSLT Variables, Parameters and Control Flow");

    add(639,
        "xsl:variable",
        "xsl:variable: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["xsl:variable: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "xsl:variable: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:variable name=\"tax\" select=\"price * 0.1\" />\n<xsl:value-of select=\"price + $tax\" />",
        "Total price including 10% tax",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «xsl:variable» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(640,
        "xsl:param",
        "xsl:param: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["xsl:param: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "xsl:param: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:param name=\"currency\" select=\"'USD'\" />\n<xsl:value-of select=\"$currency\" />",
        "USD",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «xsl:param» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(641,
        "xsl:with-param",
        "xsl:with-param: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["xsl:with-param: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "xsl:with-param: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:apply-templates select=\"book\">\n  <xsl:with-param name=\"showAuthor\" select=\"true()\" />\n</xsl:apply-templates>",
        "Passes showAuthor=true to the matched template",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «xsl:with-param» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(642,
        "Global Variables",
        "Global Variables: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Global Variables: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Global Variables: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:variable name=\"title\" select=\"'Book Catalog'\" />\n<h1><xsl:value-of select=\"$title\" /></h1>",
        "<h1>Book Catalog</h1>",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Global Variables» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(643,
        "Local Variables",
        "Local Variables: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Local Variables: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Local Variables: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:variable name=\"tax\" select=\"price * 0.1\" />\n<xsl:value-of select=\"price + $tax\" />",
        "Total price including 10% tax",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Local Variables» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(644,
        "Stylesheet Parameters",
        "Stylesheet Parameters: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Stylesheet Parameters: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Stylesheet Parameters: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:param name=\"currency\" select=\"'USD'\" />\n<xsl:value-of select=\"$currency\" />",
        "USD",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Stylesheet Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(645,
        "Template Parameters",
        "Template Parameters: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Template Parameters: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Template Parameters: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:param name=\"currency\" select=\"'USD'\" />\n<xsl:value-of select=\"$currency\" />",
        "USD",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Template Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(646,
        "Passing Parameters",
        "Passing Parameters: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Passing Parameters: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Passing Parameters: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:apply-templates select=\"book\">\n  <xsl:with-param name=\"showAuthor\" select=\"true()\" />\n</xsl:apply-templates>",
        "Passes showAuthor=true to the matched template",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Passing Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(647,
        "Conditional Processing",
        "Conditional Processing: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Conditional Processing: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Conditional Processing: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:if test=\"stock > 0\"><span>In stock</span></xsl:if>",
        "Outputs In stock only when stock is positive",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Conditional Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(648,
        "Iteration and Recursion",
        "Iteration and Recursion: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Iteration and Recursion: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Iteration and Recursion: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template name=\"countdown\">\n  <xsl:param name=\"n\" />\n  <xsl:if test=\"$n &gt; 0\">\n    <xsl:value-of select=\"$n\" />\n    <xsl:call-template name=\"countdown\"><xsl:with-param name=\"n\" select=\"$n - 1\" /></xsl:call-template>\n  </xsl:if>\n</xsl:template>",
        "Recursively outputs n, n-1, ... 1",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Iteration and Recursion» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(649,
        "xsl:for-each-group",
        "xsl:for-each-group: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["xsl:for-each-group: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "xsl:for-each-group: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:for-each-group select=\"library/book\" group-by=\"category\">\n  <group name=\"{current-grouping-key()}\">\n    <xsl:value-of select=\"count(current-group())\" />\n  </group>\n</xsl:for-each-group>",
        "One group per category with its book count",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «xsl:for-each-group» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(650,
        "Grouping Data",
        "Grouping Data: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Grouping Data: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Grouping Data: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:for-each-group select=\"library/book\" group-by=\"category\">\n  <group name=\"{current-grouping-key()}\">\n    <xsl:value-of select=\"count(current-group())\" />\n  </group>\n</xsl:for-each-group>",
        "One group per category with its book count",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Grouping Data» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(651,
        "Sorting Data",
        "Sorting Data: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Sorting Data: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Sorting Data: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:for-each select=\"library/book\">\n  <xsl:sort select=\"price\" data-type=\"number\" order=\"descending\" />\n  <xsl:value-of select=\"title\" />\n</xsl:for-each>",
        "Books from highest to lowest price",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Sorting Data» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(652,
        "Keys with xsl:key",
        "Keys with xsl:key: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Keys with xsl:key: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Keys with xsl:key: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:key name=\"byId\" match=\"book\" use=\"@id\" />\n<xsl:value-of select=\"key('byId', 'b1')/title\" />",
        "XML Guide",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Keys with xsl:key» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(653,
        "key() Function",
        "key() Function: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["key() Function: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "key() Function: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:key name=\"byId\" match=\"book\" use=\"@id\" />\n<xsl:value-of select=\"key('byId', 'b1')/title\" />",
        "XML Guide",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «key() Function» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(654,
        "Numbering with xsl:number",
        "Numbering with xsl:number: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Numbering with xsl:number: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Numbering with xsl:number: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:number value=\"position()\" format=\"1. \" />",
        "1. ",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Numbering with xsl:number» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(655,
        "Whitespace Stripping",
        "Whitespace Stripping: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Whitespace Stripping: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Whitespace Stripping: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:strip-space elements=\"*\" />\n<xsl:preserve-space elements=\"pre\" />",
        "Strips formatting whitespace except inside pre",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Whitespace Stripping» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(656,
        "Whitespace Preservation",
        "Whitespace Preservation: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Whitespace Preservation: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Whitespace Preservation: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:strip-space elements=\"*\" />\n<xsl:preserve-space elements=\"pre\" />",
        "Strips formatting whitespace except inside pre",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Whitespace Preservation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(657,
        "Error and Message Handling",
        "Error and Message Handling: XSLT با متغیرها، پارامترها، حلقه‌ها، گروه‌بندی، مرتب‌سازی و کلیدها پردازش داده را سازمان‌دهی می‌کند.",
        ["Error and Message Handling: xsl:variable مقدار ثابت یا محاسبه‌شده را نگه می‌دارد و xsl:param/with-param ورودی template و stylesheet را می‌پذیرد.", "Error and Message Handling: xsl:for-each-group گروه‌بندی، xsl:key/key() جست‌وجوی سریع، xsl:number شماره‌گذاری و پیام/خطا کنترل خروجی را فراهم می‌کنند.", "این درس بخشی از «34. XSLT Variables, Parameters and Control Flow» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:if test=\"not(title)\">\n  <xsl:message terminate=\"yes\">Missing title</xsl:message>\n</xsl:if>",
        "Processing stops with message: Missing title",
        "برای داده‌های تکراری از key() استفاده کن و پیام‌های خطای xsl:message را برای ورودی غیرمنتظره فعال نگه دار. (تمرین «Error and Message Handling» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

})();
