(function () {
    const add = xmlGroup("39. XML Linking Technologies: XLink and XPointer");

    add(742,
        "XML Linking Overview",
        "XML Linking Overview: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XML Linking Overview: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XML Linking Overview: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"chapter1.xml\">Chapter 1</link>",
        "A simple XLink pointing to chapter1.xml",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XML Linking Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(743,
        "XLink Introduction",
        "XLink Introduction: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XLink Introduction: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XLink Introduction: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"chapter1.xml\">Chapter 1</link>",
        "A simple XLink pointing to chapter1.xml",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XLink Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(744,
        "XLink Namespace",
        "XLink Namespace: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XLink Namespace: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XLink Namespace: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"chapter1.xml\">Chapter 1</link>",
        "A simple XLink pointing to chapter1.xml",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XLink Namespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(745,
        "Simple Links",
        "Simple Links: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["Simple Links: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "Simple Links: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<a xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"https://example.com\">Example</a>",
        "Outbound simple link to example.com",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Simple Links» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(746,
        "Extended Links",
        "Extended Links: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["Extended Links: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "Extended Links: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ext xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"extended\">\n  <loc xlink:type=\"locator\" xlink:href=\"a.xml\" xlink:label=\"a\" />\n  <loc xlink:type=\"locator\" xlink:href=\"b.xml\" xlink:label=\"b\" />\n  <arc xlink:type=\"arc\" xlink:from=\"a\" xlink:to=\"b\" />\n</ext>",
        "Extended link connects resource a to resource b",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Extended Links» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(747,
        "Linking Elements",
        "Linking Elements: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["Linking Elements: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "Linking Elements: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ext xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"extended\">\n  <loc xlink:type=\"locator\" xlink:href=\"a.xml\" xlink:label=\"a\" />\n  <loc xlink:type=\"locator\" xlink:href=\"b.xml\" xlink:label=\"b\" />\n  <arc xlink:type=\"arc\" xlink:from=\"a\" xlink:to=\"b\" />\n</ext>",
        "Extended link connects resource a to resource b",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Linking Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(748,
        "xlink:type",
        "xlink:type: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["xlink:type: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "xlink:type: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ext xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"extended\">\n  <loc xlink:type=\"locator\" xlink:href=\"a.xml\" xlink:label=\"a\" />\n  <loc xlink:type=\"locator\" xlink:href=\"b.xml\" xlink:label=\"b\" />\n  <arc xlink:type=\"arc\" xlink:from=\"a\" xlink:to=\"b\" />\n</ext>",
        "Extended link connects resource a to resource b",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xlink:type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(749,
        "xlink:href",
        "xlink:href: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["xlink:href: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "xlink:href: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ext xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"extended\">\n  <loc xlink:type=\"locator\" xlink:href=\"a.xml\" xlink:label=\"a\" />\n  <loc xlink:type=\"locator\" xlink:href=\"b.xml\" xlink:label=\"b\" />\n  <arc xlink:type=\"arc\" xlink:from=\"a\" xlink:to=\"b\" />\n</ext>",
        "Extended link connects resource a to resource b",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xlink:href» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(750,
        "xlink:role",
        "xlink:role: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["xlink:role: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "xlink:role: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"book.xml\" xlink:role=\"urn:role:book\" xlink:arcrole=\"urn:arc:references\" />",
        "Link has role and arcrole URIs",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xlink:role» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(751,
        "xlink:arcrole",
        "xlink:arcrole: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["xlink:arcrole: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "xlink:arcrole: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"book.xml\" xlink:role=\"urn:role:book\" xlink:arcrole=\"urn:arc:references\" />",
        "Link has role and arcrole URIs",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xlink:arcrole» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(752,
        "xlink:title",
        "xlink:title: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["xlink:title: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "xlink:title: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"book.xml\" xlink:title=\"Book\" xlink:show=\"new\" xlink:actuate=\"onRequest\" />",
        "Link opens in a new window on request",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xlink:title» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(753,
        "xlink:show and xlink:actuate",
        "xlink:show and xlink:actuate: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["xlink:show and xlink:actuate: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "xlink:show and xlink:actuate: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"book.xml\" xlink:title=\"Book\" xlink:show=\"new\" xlink:actuate=\"onRequest\" />",
        "Link opens in a new window on request",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «xlink:show and xlink:actuate» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(754,
        "Resource and Locator Elements",
        "Resource and Locator Elements: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["Resource and Locator Elements: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "Resource and Locator Elements: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ext xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"extended\">\n  <resource xlink:type=\"resource\" xlink:label=\"r1\">Local content</resource>\n  <locator xlink:type=\"locator\" xlink:href=\"other.xml\" xlink:label=\"r2\" />\n</ext>",
        "Local resource and remote locator in one extended link",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Resource and Locator Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(755,
        "XLink Traversal",
        "XLink Traversal: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XLink Traversal: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XLink Traversal: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link xmlns:xlink=\"http://www.w3.org/1999/xlink\" xlink:type=\"simple\" xlink:href=\"#section1\" xlink:actuate=\"onLoad\">Jump</link>",
        "Following the link traverses to the addressed section",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XLink Traversal» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(756,
        "XPointer Introduction",
        "XPointer Introduction: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XPointer Introduction: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XPointer Introduction: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<reference xlink:href=\"book.xml#element(/1/2)\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">Section</reference>",
        "XPointer element scheme targets the second child of the root",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XPointer Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(757,
        "XPointer Framework",
        "XPointer Framework: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XPointer Framework: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XPointer Framework: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "book.xml#xpointer(id('chapter1'))",
        "Points to the element with id chapter1",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XPointer Framework» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(758,
        "Element Scheme",
        "Element Scheme: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["Element Scheme: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "Element Scheme: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<reference xlink:href=\"book.xml#element(/1/2)\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">Section</reference>",
        "XPointer element scheme targets the second child of the root",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «Element Scheme» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(759,
        "XML Fragment Addressing",
        "XML Fragment Addressing: XLink پیوند بین منابع XML و XPointer آدرس‌دهی به بخش‌های درون سند XML را تعریف می‌کنند.",
        ["XML Fragment Addressing: XLink با فضای نام xlink، نوع لینک (simple/extended)، href، role، arcrole، title و show/actuate لینک‌های غنی می‌سازد.", "XML Fragment Addressing: XPointer با framework، element scheme و baroque/XML fragment addressing به عنصر یا بخش مشخصی از سند اشاره می‌کند.", "این درس بخشی از «39. XML Linking Technologies: XLink and XPointer» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<reference xlink:href=\"book.xml#element(/1/2)\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">Section</reference>",
        "XPointer element scheme targets the second child of the root",
        "برای لینک‌های ساده از Simple Link با xlink:href استفاده کن و روش‌های پیچیده‌تر XLink را فقط در صورت نیاز واقعی به کار ببر. (تمرین «XML Fragment Addressing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
