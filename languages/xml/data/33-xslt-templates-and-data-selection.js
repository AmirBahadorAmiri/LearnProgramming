(function () {
    const add = xmlGroup("33. XSLT Templates and Data Selection");

    add(619,
        "xsl:template",
        "xsl:template: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:template: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:template: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template match=\"book\">\n  <book><xsl:apply-templates select=\"title\" /></book>\n</xsl:template>",
        "Matches each book and keeps its title",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:template» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(620,
        "match Attribute",
        "match Attribute: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["match Attribute: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "match Attribute: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template match=\"book/title\">\n  <h2><xsl:value-of select=\".\" /></h2>\n</xsl:template>",
        "Transforms each book title to h2",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «match Attribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(621,
        "select Attribute",
        "select Attribute: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["select Attribute: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "select Attribute: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:apply-templates select=\"book[price > 20]\" />",
        "Applies templates only to books over 20",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «select Attribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(622,
        "xsl:value-of",
        "xsl:value-of: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:value-of: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:value-of: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:value-of select=\"title\" />",
        "XML Guide",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:value-of» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(623,
        "xsl:for-each",
        "xsl:for-each: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:for-each: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:for-each: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:for-each select=\"library/book\">\n  <li><xsl:value-of select=\"title\" /></li>\n</xsl:for-each>",
        "A list item for every book",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:for-each» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(624,
        "xsl:apply-templates",
        "xsl:apply-templates: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:apply-templates: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:apply-templates: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:apply-templates select=\"library/book\" />",
        "Processes every book with matching templates",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:apply-templates» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(625,
        "xsl:sort",
        "xsl:sort: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:sort: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:sort: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:for-each select=\"library/book\">\n  <xsl:sort select=\"title\" />\n  <li><xsl:value-of select=\"title\" /></li>\n</xsl:for-each>",
        "Books sorted alphabetically by title",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:sort» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(626,
        "xsl:if",
        "xsl:if: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:if: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:if: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:if test=\"price > 20\">\n  <strong>Expensive</strong>\n</xsl:if>",
        "Outputs the marker when price is greater than 20",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:if» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(627,
        "xsl:choose",
        "xsl:choose: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:choose: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:choose: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:choose>\n  <xsl:when test=\"price > 50\"><out>High</out></xsl:when>\n  <xsl:when test=\"price > 20\"><out>Medium</out></xsl:when>\n  <xsl:otherwise><out>Low</out></xsl:otherwise>\n</xsl:choose>",
        "One price category is output",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:choose» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(628,
        "xsl:when",
        "xsl:when: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:when: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:when: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:choose>\n  <xsl:when test=\"price > 50\"><out>High</out></xsl:when>\n  <xsl:when test=\"price > 20\"><out>Medium</out></xsl:when>\n  <xsl:otherwise><out>Low</out></xsl:otherwise>\n</xsl:choose>",
        "One price category is output",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:when» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(629,
        "xsl:otherwise",
        "xsl:otherwise: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:otherwise: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:otherwise: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:choose>\n  <xsl:when test=\"price > 50\"><out>High</out></xsl:when>\n  <xsl:when test=\"price > 20\"><out>Medium</out></xsl:when>\n  <xsl:otherwise><out>Low</out></xsl:otherwise>\n</xsl:choose>",
        "One price category is output",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:otherwise» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(630,
        "xsl:text",
        "xsl:text: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:text: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:text: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:text>Title: </xsl:text><xsl:value-of select=\"title\" />",
        "Title: XML Guide",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:text» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(631,
        "xsl:copy",
        "xsl:copy: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:copy: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:copy: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template match=\"title\">\n  <xsl:copy><xsl:apply-templates /></xsl:copy>\n</xsl:template>",
        "Copies the title element and its content",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:copy» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(632,
        "xsl:copy-of",
        "xsl:copy-of: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:copy-of: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:copy-of: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:copy-of select=\"book\" />",
        "Copies the entire book subtree",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:copy-of» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(633,
        "xsl:attribute",
        "xsl:attribute: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:attribute: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:attribute: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<li><xsl:attribute name=\"id\"><xsl:value-of select=\"@id\" /></xsl:attribute><xsl:value-of select=\"title\" /></li>",
        "<li id=\"b1\">XML Guide</li>",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:attribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(634,
        "xsl:element",
        "xsl:element: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:element: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:element: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:element name=\"item\"><xsl:value-of select=\"title\" /></xsl:element>",
        "<item>XML Guide</item>",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(635,
        "xsl:comment",
        "xsl:comment: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:comment: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:comment: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:comment>Generated catalog</xsl:comment>",
        "<!--Generated catalog-->",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:comment» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(636,
        "xsl:processing-instruction",
        "xsl:processing-instruction: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["xsl:processing-instruction: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "xsl:processing-instruction: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:processing-instruction name=\"xml-stylesheet\">type=\"text/xsl\" href=\"style.xsl\"</xsl:processing-instruction>",
        "<?xml-stylesheet type=\"text/xsl\" href=\"style.xsl\"?>",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «xsl:processing-instruction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(637,
        "Built-in Template Rules",
        "Built-in Template Rules: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["Built-in Template Rules: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "Built-in Template Rules: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Text nodes are copied; elements are traversed; attributes are ignored -->\n<xsl:template match=\"book\" />",
        "Suppresses book content instead of traversing it",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «Built-in Template Rules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(638,
        "Template Matching",
        "Template Matching: قالب‌ها و دستورهای XSLT با تطبیق گره‌ها و انتخاب داده، درخت نتیجه را می‌سازند.",
        ["Template Matching: xsl:template، match/select، value-of، for-each، apply-templates و sort هستهٔ انتخاب و پردازش داده هستند.", "Template Matching: xsl:if و xsl:choose/when/otherwise تصمیم‌گیری می‌کنند و copy، copy-of، attribute، element، comment و processing-instruction خروجی را می‌سازند.", "این درس بخشی از «33. XSLT Templates and Data Selection» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template match=\"book\">\n  <book><xsl:apply-templates select=\"title\" /></book>\n</xsl:template>",
        "Matches each book and keeps its title",
        "به‌جای for-eachهای تودرتو، از apply-templates و templateهای کوچک استفاده کن تا XSLT قابل نگهداری بماند. (تمرین «Template Matching» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

})();
