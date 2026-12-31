(function () {
    const add = xmlGroup("40. XInclude, XML Base and xml:id");

    add(760,
        "XInclude Introduction",
        "XInclude Introduction: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["XInclude Introduction: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "XInclude Introduction: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <chapter><xi:include href=\"chapter1.xml\" parse=\"xml\" /></chapter>\n</book>",
        "chapter1.xml root element is included inside chapter",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «XInclude Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(761,
        "xi:include",
        "xi:include: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["xi:include: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "xi:include: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <chapter><xi:include href=\"chapter1.xml\" parse=\"xml\" /></chapter>\n</book>",
        "chapter1.xml root element is included inside chapter",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «xi:include» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(762,
        "Including XML Resources",
        "Including XML Resources: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["Including XML Resources: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "Including XML Resources: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <chapter><xi:include href=\"chapter1.xml\" parse=\"xml\" /></chapter>\n</book>",
        "chapter1.xml root element is included inside chapter",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «Including XML Resources» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(763,
        "Text Inclusion",
        "Text Inclusion: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["Text Inclusion: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "Text Inclusion: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <xi:include href=\"message.txt\" parse=\"text\" />\n</note>",
        "Text content of message.txt is included as characters",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «Text Inclusion» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(764,
        "XML Inclusion Fallback",
        "XML Inclusion Fallback: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["XML Inclusion Fallback: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "XML Inclusion Fallback: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <xi:include href=\"missing.xml\">\n    <xi:fallback><p>Chapter unavailable</p></xi:fallback>\n  </xi:include>\n</book>",
        "<book><p>Chapter unavailable</p></book>",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «XML Inclusion Fallback» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(765,
        "xi:fallback",
        "xi:fallback: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["xi:fallback: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "xi:fallback: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xmlns:xi=\"http://www.w3.org/2001/XInclude\">\n  <xi:include href=\"missing.xml\">\n    <xi:fallback><p>Chapter unavailable</p></xi:fallback>\n  </xi:include>\n</book>",
        "<book><p>Chapter unavailable</p></book>",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «xi:fallback» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(766,
        "XInclude Processing",
        "XInclude Processing: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["XInclude Processing: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "XInclude Processing: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --xinclude book.xml",
        "Output includes content of referenced resources",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «XInclude Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(767,
        "XPointer in XInclude",
        "XPointer in XInclude: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["XPointer in XInclude: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "XPointer in XInclude: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xi:include xmlns:xi=\"http://www.w3.org/2001/XInclude\" href=\"book.xml\" xpointer=\"chapter[1]\" parse=\"xml\" />",
        "Only the first chapter from book.xml is included",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «XPointer in XInclude» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(768,
        "XML Base",
        "XML Base: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["XML Base: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "XML Base: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<doc xml:base=\"https://example.com/docs/\">\n  <image href=\"logo.png\" />\n</doc>",
        "image href resolves to https://example.com/docs/logo.png",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «XML Base» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(769,
        "xml:base Attribute",
        "xml:base Attribute: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["xml:base Attribute: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "xml:base Attribute: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<doc xml:base=\"https://example.com/docs/\">\n  <image href=\"logo.png\" />\n</doc>",
        "image href resolves to https://example.com/docs/logo.png",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «xml:base Attribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(770,
        "Base URI Resolution",
        "Base URI Resolution: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["Base URI Resolution: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "Base URI Resolution: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<doc xml:base=\"https://example.com/docs/\">\n  <image href=\"logo.png\" />\n</doc>",
        "image href resolves to https://example.com/docs/logo.png",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «Base URI Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(771,
        "xml:id",
        "xml:id: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["xml:id: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "xml:id: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xml:id=\"b1\"><title>XML Guide</title></book>",
        "xml:id assigns ID b1 to book",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «xml:id» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(772,
        "ID Processing with xml:id",
        "ID Processing with xml:id: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["ID Processing with xml:id: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "ID Processing with xml:id: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book xml:id=\"b1\"><title>XML Guide</title></book>",
        "xml:id assigns ID b1 to book",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «ID Processing with xml:id» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(773,
        "XML Inclusion Security",
        "XML Inclusion Security: XInclude امکان ترکیب اسناد XML را می‌دهد و xml:base و xml:id نشانی و شناسهٔ یکپارچه در سند فراهم می‌کنند.",
        ["XML Inclusion Security: xi:include منبع XML یا متن را با پشتیبانی از fallback وارد سند می‌کند و xi:fallback محتوای جایگزین را هنگام خطا تعیین می‌کند.", "XML Inclusion Security: xml:base مبنای حل URI نسبی را تغییر می‌دهد و xml:id شناسه‌ای استاندارد و پردازش‌شدنی برای عناصر تعریف می‌کند.", "این درس بخشی از «40. XInclude, XML Base and xml:id» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Restrict include paths to trusted local resources and disable network access -->\n<secure-include allowedDir=\"content\" network=\"disabled\" />",
        "XInclude configured for trusted local files only",
        "در پردازش XInclude نامعتبر، دسترسی به فایل‌ها و شبکه را محدود کن و برای شناسه‌ها از xml:id استفاده کن. (تمرین «XML Inclusion Security» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
