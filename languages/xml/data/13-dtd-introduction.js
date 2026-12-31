(function () {
    const add = xmlGroup("13. DTD Introduction");

    add(220,
        "What is a DTD?",
        "What is a DTD?: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["What is a DTD?: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "What is a DTD?: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "DTD defines note, to and message.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «What is a DTD?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(221,
        "Purpose of DTD",
        "Purpose of DTD: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["Purpose of DTD: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "Purpose of DTD: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "DTD defines note, to and message.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «Purpose of DTD» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(222,
        "DTD Syntax",
        "DTD Syntax: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD Syntax: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD Syntax: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "DTD defines note, to and message.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(223,
        "Internal DTD",
        "Internal DTD: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["Internal DTD: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "Internal DTD: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (#PCDATA)>\n]>\n<note>Internal DTD</note>",
        "Internal DTD",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «Internal DTD» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(224,
        "External DTD",
        "External DTD: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["External DTD: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "External DTD: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note SYSTEM \"note.dtd\">\n<!-- note.dtd contains element declarations -->\n<note>External DTD</note>",
        "External DTD",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «External DTD» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(225,
        "DOCTYPE Declaration",
        "DOCTYPE Declaration: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DOCTYPE Declaration: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DOCTYPE Declaration: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note SYSTEM \"note.dtd\">\n<!-- note.dtd contains element declarations -->\n<note>External DTD</note>",
        "External DTD",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DOCTYPE Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(226,
        "SYSTEM Identifier",
        "SYSTEM Identifier: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["SYSTEM Identifier: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "SYSTEM Identifier: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note SYSTEM \"note.dtd\">\n<!-- note.dtd contains element declarations -->\n<note>External DTD</note>",
        "External DTD",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «SYSTEM Identifier» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(227,
        "PUBLIC Identifier",
        "PUBLIC Identifier: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["PUBLIC Identifier: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "PUBLIC Identifier: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\"><head><title>Example</title></head><body><p>Hello</p></body></html>",
        "PUBLIC identifier selects the standard DTD",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «PUBLIC Identifier» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(228,
        "DTD Subsets",
        "DTD Subsets: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD Subsets: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD Subsets: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note SYSTEM \"base.dtd\" [\n  <!ELEMENT note (message)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><message>External subset plus internal subset</message></note>",
        "External DTD plus internal subset",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD Subsets» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(229,
        "DTD Validation",
        "DTD Validation: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD Validation: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD Validation: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --valid --noout note.xml",
        "note.xml is DTD-valid",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(230,
        "DTD Limitations",
        "DTD Limitations: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD Limitations: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD Limitations: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- DTD cannot express numeric ranges or strong datatypes -->\n<!ELEMENT price (#PCDATA)>",
        "DTD can only constrain price as character data.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD Limitations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(231,
        "DTD vs XML Schema",
        "DTD vs XML Schema: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD vs XML Schema: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD vs XML Schema: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- DTD -->\n<!ELEMENT price (#PCDATA)>\n<!-- XSD -->\n<xs:element name=\"price\" type=\"xs:decimal\" xmlns:xs=\"http://www.w3.org/2001/XMLSchema\"/>",
        "XSD adds datatypes and namespaces that DTD lacks.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD vs XML Schema» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(232,
        "DTD Building Blocks",
        "DTD Building Blocks: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD Building Blocks: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD Building Blocks: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "DTD defines note, to and message.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD Building Blocks» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(233,
        "DTD Document Structure",
        "DTD Document Structure: DTD زبان تعریف نوع سند است که عناصر، ویژگی‌ها و ساختار مجاز XML را به‌صورت ساده تعیین می‌کند.",
        ["DTD Document Structure: DOCTYPE اعلان DTD داخلی یا ارجاع به DTD خارجی با شناسهٔ SYSTEM یا PUBLIC را در بر می‌گیرد.", "DTD Document Structure: DTD عناصر، محتوای آن‌ها، ویژگی‌ها و موجودیت‌ها را تعریف می‌کند اما از نوع‌های دادهٔ غنی و فضای نام پشتیبانی کامل ندارد.", "این درس بخشی از «13. DTD Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "DTD defines note, to and message.",
        "برای اسناد ساده و قدیمی DTD کافی است؛ برای دادهٔ پیچیده و نوع‌محور XML Schema را انتخاب کن. (تمرین «DTD Document Structure» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
