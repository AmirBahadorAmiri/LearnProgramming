(function () {
    const add = xmlGroup("31. XPath Namespaces and Practical Queries");

    add(582,
        "XPath Namespace Context",
        "XPath Namespace Context: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath Namespace Context: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath Namespace Context: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<library xmlns:bk=\"urn:books\">\n  <bk:book><bk:title>XML Guide</bk:title></bk:book>\n</library>\n<!-- XPath context binds bk to urn:books -->",
        "bk -> urn:books",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath Namespace Context» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(583,
        "Using Namespace Prefixes in XPath",
        "Using Namespace Prefixes in XPath: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Using Namespace Prefixes in XPath: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Using Namespace Prefixes in XPath: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace bk = \"urn:books\";\n/library/bk:book/bk:title",
        "Returns bk:title elements in urn:books",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Using Namespace Prefixes in XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(584,
        "Default Namespace Challenges",
        "Default Namespace Challenges: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Default Namespace Challenges: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Default Namespace Challenges: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Default namespace does not match unprefixed XPath names -->\n<library xmlns=\"urn:books\"><book>XML</book></library>\n<!-- Use a prefix: /library/book fails; /bk:library/bk:book works -->",
        "Unprefixed XPath /library does not select namespaced library",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Default Namespace Challenges» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(585,
        "Namespace-Aware XPath",
        "Namespace-Aware XPath: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Namespace-Aware XPath: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Namespace-Aware XPath: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace bk = \"urn:books\";\n/bk:library/bk:book",
        "All bk:book elements in urn:books",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Namespace-Aware XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(586,
        "Local-Name Queries",
        "Local-Name Queries: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Local-Name Queries: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Local-Name Queries: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//*[local-name() = 'book']",
        "All elements whose local name is book regardless of namespace",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Local-Name Queries» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(587,
        "Namespace-URI Queries",
        "Namespace-URI Queries: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Namespace-URI Queries: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Namespace-URI Queries: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//*[local-name() = 'book' and namespace-uri() = 'urn:books']",
        "book elements in the urn:books namespace",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Namespace-URI Queries» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(588,
        "Selecting Namespaced Elements",
        "Selecting Namespaced Elements: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Selecting Namespaced Elements: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Selecting Namespaced Elements: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace bk = \"urn:books\";\n/bk:library/bk:book",
        "All bk:book elements in urn:books",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Selecting Namespaced Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(589,
        "Selecting Namespaced Attributes",
        "Selecting Namespaced Attributes: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Selecting Namespaced Attributes: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Selecting Namespaced Attributes: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace xl = \"http://www.w3.org/1999/xlink\";\n//a/@xl:href",
        "Values of xlink:href attributes",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Selecting Namespaced Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(590,
        "XPath Variables",
        "XPath Variables: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath Variables: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath Variables: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare variable $minPrice as xs:decimal external;\n//book[price >= $minPrice]",
        "Books whose price is at least the external variable",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath Variables» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(591,
        "XPath Functions and Operators Library",
        "XPath Functions and Operators Library: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath Functions and Operators Library: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath Functions and Operators Library: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fn:concat('XML', ' ', 'Guide')",
        "XML Guide",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath Functions and Operators Library» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(592,
        "Date and Time Functions",
        "Date and Time Functions: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Date and Time Functions: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Date and Time Functions: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "year-from-date(xs:date('2026-12-31'))",
        "2026",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Date and Time Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(593,
        "Regular Expression Functions",
        "Regular Expression Functions: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Regular Expression Functions: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Regular Expression Functions: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "matches('XML Guide', '^XML\\s')",
        "true",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Regular Expression Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(594,
        "String and Token Functions",
        "String and Token Functions: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["String and Token Functions: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "String and Token Functions: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "string-join(tokenize('a,b,c', ','), ' | ')",
        "a | b | c",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «String and Token Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(595,
        "Sequence Functions",
        "Sequence Functions: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Sequence Functions: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Sequence Functions: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "distinct-values((1, 2, 2, 3))",
        "(1, 2, 3)",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Sequence Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(596,
        "Higher-Order Functions",
        "Higher-Order Functions: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["Higher-Order Functions: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "Higher-Order Functions: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $inc := function($n) { $n + 1 } return $inc(41)",
        "42",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «Higher-Order Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(597,
        "XPath in XSLT",
        "XPath in XSLT: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath in XSLT: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath in XSLT: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:value-of select=\"//book/title\" />",
        "Inserts the selected title value into the result",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath in XSLT» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(598,
        "XPath in XQuery",
        "XPath in XQuery: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath in XQuery: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath in XQuery: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace bk = \"urn:books\";\nfor $b in doc('books.xml')//bk:book\nreturn $b/bk:title/string()",
        "Titles of all books",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath in XQuery» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(599,
        "XPath in XML Schema",
        "XPath in XML Schema: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath in XML Schema: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath in XML Schema: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:selector xpath=\"bk:book\" />",
        "Selector XPath selects namespaced book elements",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath in XML Schema» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(600,
        "XPath Query Best Practices",
        "XPath Query Best Practices: XPath در اسناد namespaceدار به مدیریت context فضای نام و انتخاب دقیق عناصر و ویژگی‌ها نیاز دارد.",
        ["XPath Query Best Practices: پیشوند XPath به URI متصل می‌شود و در XSLT/XQuery از اعلان xmlns استفاده می‌کند؛ در DOM و ابزارها باید resolver یا namespace context تعیین شود.", "XPath Query Best Practices: local-name()، namespace-uri() و name() وقتی پیشوندها متفاوت‌اند کمک می‌کنند و XPath 2.0/3.1 تابع‌های تاریخ، regex، توالی و مرتبهٔ بالاتر را اضافه کرده است.", "این درس بخشی از «31. XPath Namespaces and Practical Queries» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Prefer specific paths over // and bind namespace prefixes explicitly -->\n/library/book/title",
        "Targets library/book/title without scanning the whole tree",
        "برای هر فضای نام یک پیشوند صریح تعریف کن و در پرس‌وجوهای پرتکرار namespace context را در یک نقطهٔ مشترک نگه دار. (تمرین «XPath Query Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

})();
