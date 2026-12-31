(function () {
    const add = xmlGroup("22. Alternative XML Validation Languages");

    add(400,
        "Why Alternative Schema Languages Exist",
        "Why Alternative Schema Languages Exist: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Why Alternative Schema Languages Exist: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Why Alternative Schema Languages Exist: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<comparison>\n  <language name=\"DTD\">Simple structure rules</language>\n  <language name=\"XSD\">Strong datatypes and namespaces</language>\n  <language name=\"RELAX NG\">Simple pattern-based validation</language>\n  <language name=\"Schematron\">XPath business rules</language>\n</comparison>",
        "Each language addresses different validation needs",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Why Alternative Schema Languages Exist» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(401,
        "RELAX NG Introduction",
        "RELAX NG Introduction: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG Introduction: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG Introduction: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<grammar xmlns=\"http://relaxng.org/ns/structure/1.0\">\n  <start>\n    <element name=\"note\">\n      <element name=\"message\"><text /></element>\n    </element>\n  </start>\n</grammar>",
        "RELAX NG grammar expects note/message",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(402,
        "RELAX NG XML Syntax",
        "RELAX NG XML Syntax: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG XML Syntax: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG XML Syntax: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<grammar xmlns=\"http://relaxng.org/ns/structure/1.0\">\n  <start>\n    <element name=\"note\">\n      <element name=\"message\"><text /></element>\n    </element>\n  </start>\n</grammar>",
        "RELAX NG grammar expects note/message",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG XML Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(403,
        "RELAX NG Compact Syntax",
        "RELAX NG Compact Syntax: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG Compact Syntax: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG Compact Syntax: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "start = element note { element message { text } }",
        "Compact RELAX NG pattern for note/message",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG Compact Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "text");

    add(404,
        "RELAX NG Patterns",
        "RELAX NG Patterns: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG Patterns: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG Patterns: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<element name=\"list\">\n  <oneOrMore>\n    <element name=\"item\"><text /></element>\n  </oneOrMore>\n</element>",
        "oneOrMore pattern requires at least one item",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(405,
        "RELAX NG Datatypes",
        "RELAX NG Datatypes: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG Datatypes: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG Datatypes: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<element name=\"age\">\n  <data type=\"int\" datatypeLibrary=\"http://www.w3.org/2001/XMLSchema-datatypes\" />\n</element>",
        "age must be an int",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG Datatypes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(406,
        "RELAX NG Namespaces",
        "RELAX NG Namespaces: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG Namespaces: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG Namespaces: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<grammar xmlns=\"http://relaxng.org/ns/structure/1.0\">\n  <start>\n    <element name=\"note\">\n      <element name=\"message\"><text /></element>\n    </element>\n  </start>\n</grammar>",
        "RELAX NG grammar expects note/message",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(407,
        "RELAX NG Validation",
        "RELAX NG Validation: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["RELAX NG Validation: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "RELAX NG Validation: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<grammar xmlns=\"http://relaxng.org/ns/structure/1.0\">\n  <start>\n    <element name=\"note\">\n      <element name=\"message\"><text /></element>\n    </element>\n  </start>\n</grammar>",
        "RELAX NG grammar expects note/message",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «RELAX NG Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(408,
        "Schematron Introduction",
        "Schematron Introduction: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Schematron Introduction: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Schematron Introduction: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sch:pattern xmlns:sch=\"http://purl.oclc.org/dsdl/schematron\">\n  <sch:rule context=\"book\">\n    <sch:assert test=\"@id\">A book must have an id.</sch:assert>\n  </sch:rule>\n</sch:pattern>",
        "Rule checks that every book has @id",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Schematron Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(409,
        "Schematron Rules",
        "Schematron Rules: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Schematron Rules: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Schematron Rules: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sch:pattern xmlns:sch=\"http://purl.oclc.org/dsdl/schematron\">\n  <sch:rule context=\"book\">\n    <sch:assert test=\"@id\">A book must have an id.</sch:assert>\n  </sch:rule>\n</sch:pattern>",
        "Rule checks that every book has @id",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Schematron Rules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(410,
        "Schematron Patterns",
        "Schematron Patterns: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Schematron Patterns: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Schematron Patterns: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sch:pattern id=\"unique-titles\" xmlns:sch=\"http://purl.oclc.org/dsdl/schematron\">\n  <sch:rule context=\"book\">\n    <sch:assert test=\"title\">Book needs a title.</sch:assert>\n  </sch:rule>\n</sch:pattern>",
        "Pattern unique-titles checks title presence",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Schematron Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(411,
        "Schematron Assertions",
        "Schematron Assertions: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Schematron Assertions: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Schematron Assertions: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sch:assert test=\"number(price) &gt; 0\">Price must be positive.</sch:assert>",
        "Price must be positive.",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Schematron Assertions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(412,
        "Schematron Reports",
        "Schematron Reports: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Schematron Reports: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Schematron Reports: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sch:report test=\"number(price) &gt; 100\">Expensive item detected.</sch:report>",
        "Expensive item detected.",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Schematron Reports» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(413,
        "ISO Schematron",
        "ISO Schematron: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["ISO Schematron: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "ISO Schematron: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<sch:pattern xmlns:sch=\"http://purl.oclc.org/dsdl/schematron\">\n  <sch:rule context=\"book\">\n    <sch:assert test=\"@id\">A book must have an id.</sch:assert>\n  </sch:rule>\n</sch:pattern>",
        "Rule checks that every book has @id",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «ISO Schematron» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(414,
        "DTD vs XSD vs RELAX NG vs Schematron",
        "DTD vs XSD vs RELAX NG vs Schematron: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["DTD vs XSD vs RELAX NG vs Schematron: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "DTD vs XSD vs RELAX NG vs Schematron: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<comparison>\n  <language name=\"DTD\">Simple structure rules</language>\n  <language name=\"XSD\">Strong datatypes and namespaces</language>\n  <language name=\"RELAX NG\">Simple pattern-based validation</language>\n  <language name=\"Schematron\">XPath business rules</language>\n</comparison>",
        "Each language addresses different validation needs",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «DTD vs XSD vs RELAX NG vs Schematron» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(415,
        "Combining Schema Languages",
        "Combining Schema Languages: زبان‌های اعتبارسنجی جایگزین مانند RELAX NG و Schematron برای نیازهایی فراتر از DTD و XSD ساخته شده‌اند.",
        ["Combining Schema Languages: RELAX NG با مدل‌های ساده و نوع‌های دادهٔ منظم و Schematron با قواعد XPath و assertionهای قابل خواندن، اعتبارسنجی را انجام می‌دهند.", "Combining Schema Languages: می‌توان این زبان‌ها را با XSD ترکیب کرد تا هر کدام بخشی از نیاز (ساختار، نوع، قواعد کسب‌وکار) را پوشش دهند.", "این درس بخشی از «22. Alternative XML Validation Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Structure: XSD; business rule: Schematron -->\n<validation-plan>\n  <step language=\"XSD\" href=\"book.xsd\" />\n  <step language=\"Schematron\" href=\"rules.sch\" />\n</validation-plan>",
        "Validate structure with XSD, then business rules with Schematron",
        "برای قواعد کسب‌وکار و پیام خطای دقیق Schematron و برای مدل‌سازی ساختاری ساده RELAX NG را در نظر بگیر. (تمرین «Combining Schema Languages» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
