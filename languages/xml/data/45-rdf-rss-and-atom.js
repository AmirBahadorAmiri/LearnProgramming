(function () {
    const add = xmlGroup("45. RDF, RSS and Atom");

    add(850,
        "RDF Introduction",
        "RDF Introduction: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF Introduction: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF Introduction: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:ex=\"urn:example\">\n  <rdf:Description rdf:about=\"urn:book:b1\">\n    <ex:title>XML Guide</ex:title>\n  </rdf:Description>\n</rdf:RDF>",
        "Graph: urn:book:b1 --title--> XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(851,
        "Resource Description Framework",
        "Resource Description Framework: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["Resource Description Framework: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "Resource Description Framework: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:ex=\"urn:example\">\n  <rdf:Description rdf:about=\"urn:book:b1\">\n    <ex:title>XML Guide</ex:title>\n  </rdf:Description>\n</rdf:RDF>",
        "Graph: urn:book:b1 --title--> XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «Resource Description Framework» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(852,
        "RDF Graph Concepts",
        "RDF Graph Concepts: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF Graph Concepts: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF Graph Concepts: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:ex=\"urn:example\">\n  <rdf:Description rdf:about=\"urn:book:b1\">\n    <ex:title>XML Guide</ex:title>\n  </rdf:Description>\n</rdf:RDF>",
        "Graph: urn:book:b1 --title--> XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF Graph Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(853,
        "RDF/XML Syntax",
        "RDF/XML Syntax: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF/XML Syntax: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF/XML Syntax: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\">\n  <rdf:Description rdf:about=\"urn:book:b1\"><dc:title>XML Guide</dc:title></rdf:Description>\n</rdf:RDF>",
        "RDF/XML uses rdf and dc namespaces",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF/XML Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(854,
        "RDF Namespaces",
        "RDF Namespaces: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF Namespaces: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF Namespaces: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\">\n  <rdf:Description rdf:about=\"urn:book:b1\"><dc:title>XML Guide</dc:title></rdf:Description>\n</rdf:RDF>",
        "RDF/XML uses rdf and dc namespaces",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(855,
        "RDF Resources and Properties",
        "RDF Resources and Properties: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF Resources and Properties: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF Resources and Properties: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:Description xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" rdf:about=\"urn:book:b1\">\n  <ex:title xmlns:ex=\"urn:example\" xml:lang=\"en\">XML Guide</ex:title>\n  <ex:pages xmlns:ex=\"urn:example\" rdf:datatype=\"http://www.w3.org/2001/XMLSchema#integer\">320</ex:pages>\n</rdf:Description>",
        "Literal title XML Guide (en); pages 320 typed as integer",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF Resources and Properties» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(856,
        "RDF Literals",
        "RDF Literals: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF Literals: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF Literals: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:Description xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" rdf:about=\"urn:book:b1\">\n  <ex:title xmlns:ex=\"urn:example\" xml:lang=\"en\">XML Guide</ex:title>\n  <ex:pages xmlns:ex=\"urn:example\" rdf:datatype=\"http://www.w3.org/2001/XMLSchema#integer\">320</ex:pages>\n</rdf:Description>",
        "Literal title XML Guide (en); pages 320 typed as integer",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF Literals» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(857,
        "RDF Containers and Collections",
        "RDF Containers and Collections: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RDF Containers and Collections: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RDF Containers and Collections: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:ex=\"urn:example\">\n  <rdf:Seq rdf:about=\"urn:books\">\n    <rdf:li rdf:resource=\"urn:book:b1\" />\n    <rdf:li rdf:resource=\"urn:book:b2\" />\n  </rdf:Seq>\n</rdf:RDF>",
        "Ordered rdf:Seq contains b1 then b2",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RDF Containers and Collections» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(858,
        "RSS Introduction",
        "RSS Introduction: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RSS Introduction: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RSS Introduction: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss version=\"2.0\"><channel>\n  <title>XML News</title>\n  <link>https://example.com/</link>\n  <description>Latest XML articles</description>\n  <item><title>XML Guide</title><link>https://example.com/xml</link></item>\n</channel></rss>",
        "RSS channel with one item: XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RSS Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(859,
        "RSS Feed Structure",
        "RSS Feed Structure: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RSS Feed Structure: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RSS Feed Structure: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss version=\"2.0\"><channel>\n  <title>XML News</title>\n  <link>https://example.com/</link>\n  <description>Latest XML articles</description>\n  <item><title>XML Guide</title><link>https://example.com/xml</link></item>\n</channel></rss>",
        "RSS channel with one item: XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RSS Feed Structure» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(860,
        "RSS Channel and Item",
        "RSS Channel and Item: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RSS Channel and Item: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RSS Channel and Item: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss version=\"2.0\"><channel>\n  <title>XML News</title>\n  <link>https://example.com/</link>\n  <description>Latest XML articles</description>\n  <item><title>XML Guide</title><link>https://example.com/xml</link></item>\n</channel></rss>",
        "RSS channel with one item: XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RSS Channel and Item» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(861,
        "RSS Elements",
        "RSS Elements: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RSS Elements: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RSS Elements: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rss version=\"2.0\" xmlns:atom=\"http://www.w3.org/2005/Atom\"><channel>\n  <title>XML News</title><link>https://example.com/</link><description>News</description>\n  <atom:link href=\"https://example.com/feed.xml\" rel=\"self\" type=\"application/rss+xml\" />\n</channel></rss>",
        "RSS channel links its self Atom feed",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RSS Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(862,
        "RSS Namespaces",
        "RSS Namespaces: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RSS Namespaces: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RSS Namespaces: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rss version=\"2.0\" xmlns:atom=\"http://www.w3.org/2005/Atom\"><channel>\n  <title>XML News</title><link>https://example.com/</link><description>News</description>\n  <atom:link href=\"https://example.com/feed.xml\" rel=\"self\" type=\"application/rss+xml\" />\n</channel></rss>",
        "RSS channel links its self Atom feed",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RSS Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(863,
        "Atom Syndication Format",
        "Atom Syndication Format: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["Atom Syndication Format: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "Atom Syndication Format: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<feed xmlns=\"http://www.w3.org/2005/Atom\">\n  <title>XML News</title>\n  <id>urn:feed:xml-news</id>\n  <updated>2026-12-31T10:00:00Z</updated>\n  <entry><title>XML Guide</title><id>urn:entry:1</id><updated>2026-12-31T09:00:00Z</updated></entry>\n</feed>",
        "Atom feed with one entry",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «Atom Syndication Format» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(864,
        "Atom Feed Structure",
        "Atom Feed Structure: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["Atom Feed Structure: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "Atom Feed Structure: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<feed xmlns=\"http://www.w3.org/2005/Atom\">\n  <title>XML News</title>\n  <id>urn:feed:xml-news</id>\n  <updated>2026-12-31T10:00:00Z</updated>\n  <entry><title>XML Guide</title><id>urn:entry:1</id><updated>2026-12-31T09:00:00Z</updated></entry>\n</feed>",
        "Atom feed with one entry",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «Atom Feed Structure» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(865,
        "Atom Entries",
        "Atom Entries: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["Atom Entries: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "Atom Entries: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<entry xmlns=\"http://www.w3.org/2005/Atom\">\n  <title>XML Guide</title>\n  <id>urn:entry:1</id>\n  <updated>2026-12-31T09:00:00Z</updated>\n  <summary>Learn XML basics</summary>\n</entry>",
        "Entry urn:entry:1: XML Guide",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «Atom Entries» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(866,
        "Atom Links and Categories",
        "Atom Links and Categories: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["Atom Links and Categories: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "Atom Links and Categories: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<entry xmlns=\"http://www.w3.org/2005/Atom\">\n  <link href=\"https://example.com/xml\" rel=\"alternate\" />\n  <category term=\"xml\" label=\"XML\" />\n</entry>",
        "Entry links to https://example.com/xml in category xml",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «Atom Links and Categories» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(867,
        "RSS vs Atom",
        "RSS vs Atom: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["RSS vs Atom: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "RSS vs Atom: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<comparison>\n  <format name=\"RSS 2.0\">channel/item, widely supported</format>\n  <format name=\"Atom\">feed/entry, strict id and updated fields</format>\n</comparison>",
        "RSS uses channel/item; Atom uses feed/entry with mandatory metadata",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «RSS vs Atom» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(868,
        "Parsing and Consuming Feeds",
        "Parsing and Consuming Feeds: RDF مدل گراف دانش، RSS خور خبری و Atom قالب مدرن‌تر سندیکیشن را با XML بیان می‌کنند.",
        ["Parsing and Consuming Feeds: RDF/XML منابع و ویژگی‌ها را با subject-predicate-object و فضای نام rdf توصیف می‌کند و container/collection برای گروه‌بندی دارد.", "Parsing and Consuming Feeds: RSS با channel/item و elementهای استاندارد خور می‌سازد و Atom با feed/entry/link/category ساختار دقیق‌تر و namespace اختصاصی دارد.", "این درس بخشی از «45. RDF, RSS and Atom» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('feed.xml').then(r => r.text()).then(xml => {\n  const doc = new DOMParser().parseFromString(xml, 'application/xml');\n  return [...doc.querySelectorAll('item title')].map(el => el.textContent);\n});",
        "Array of RSS item titles",
        "برای خورهای عمومی، Atom را به‌خاطر قواعد دقیق‌تر ترجیح بده و تاریخ‌ها و لینک‌ها را با ابزار اعتبارسنج بررسی کن. (تمرین «Parsing and Consuming Feeds» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
