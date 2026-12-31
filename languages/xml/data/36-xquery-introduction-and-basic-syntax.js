(function () {
    const add = xmlGroup("36. XQuery Introduction and Basic Syntax");

    add(681,
        "What is XQuery?",
        "What is XQuery?: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["What is XQuery?: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "What is XQuery?: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nwhere xs:decimal($b/price) > 20\nreturn $b/title",
        "Titles of books priced over 20",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «What is XQuery?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(682,
        "Purpose of XQuery",
        "Purpose of XQuery: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["Purpose of XQuery: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "Purpose of XQuery: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nwhere xs:decimal($b/price) > 20\nreturn $b/title",
        "Titles of books priced over 20",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «Purpose of XQuery» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(683,
        "XQuery and XML",
        "XQuery and XML: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery and XML: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery and XML: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "doc('books.xml')//book/title/string()",
        "XML Guide",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery and XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(684,
        "XQuery and XPath",
        "XQuery and XPath: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery and XPath: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery and XPath: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "doc('books.xml')//book/title/string()",
        "XML Guide",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery and XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(685,
        "XQuery Processor",
        "XQuery Processor: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Processor: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Processor: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -q \"for $x in (1, 2, 3) return $x * 2\"",
        "2\n4\n6",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Processor» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(686,
        "XQuery Expressions",
        "XQuery Expressions: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Expressions: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Expressions: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nwhere xs:decimal($b/price) > 20\nreturn $b/title",
        "Titles of books priced over 20",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(687,
        "XQuery Comments",
        "XQuery Comments: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Comments: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Comments: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(: XQuery comment :)\n1 + 1",
        "2",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Comments» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(688,
        "XQuery Variables",
        "XQuery Variables: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Variables: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Variables: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $currency := 'USD'\nreturn <price currency=\"{$currency}\">20</price>",
        "<price currency=\"USD\">20</price>",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Variables» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(689,
        "External Variables",
        "External Variables: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["External Variables: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "External Variables: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare variable $limit as xs:integer external;\nfor $b in doc('books.xml')//book\nwhere xs:decimal($b/price) &lt; $limit\nreturn $b/title",
        "Books cheaper than the external $limit",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «External Variables» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(690,
        "XQuery Data Types",
        "XQuery Data Types: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Data Types: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Data Types: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $count as xs:integer := 3\nreturn $count + 1",
        "4",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Data Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(691,
        "XQuery Sequences",
        "XQuery Sequences: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Sequences: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Sequences: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(1, 2, 3, 4)[. mod 2 = 0]",
        "(2, 4)",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Sequences» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(692,
        "XQuery Literals",
        "XQuery Literals: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Literals: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Literals: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "('XML', 10, xs:decimal('2.5'), true())",
        "XML 10 2.5 true",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Literals» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(693,
        "XQuery Operators",
        "XQuery Operators: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Operators: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Operators: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(10 + 2) * 3",
        "36",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Operators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(694,
        "XQuery Comparisons",
        "XQuery Comparisons: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Comparisons: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Comparisons: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "10 gt 2 and 'a' eq 'a'",
        "true",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Comparisons» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(695,
        "XQuery Conditional Expressions",
        "XQuery Conditional Expressions: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery Conditional Expressions: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery Conditional Expressions: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "if (2 > 1) then 'yes' else 'no'",
        "yes",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery Conditional Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(696,
        "XQuery FLWOR Expressions",
        "XQuery FLWOR Expressions: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["XQuery FLWOR Expressions: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "XQuery FLWOR Expressions: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nlet $price := xs:decimal($b/price)\nwhere $price > 20\norder by $price descending\nreturn <book>{$b/title/text()}</book>",
        "Books over 20 sorted by price descending",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «XQuery FLWOR Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(697,
        "for Expression",
        "for Expression: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["for Expression: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "for Expression: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $i in 1 to 3 return $i * 10",
        "(10, 20, 30)",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «for Expression» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(698,
        "let Expression",
        "let Expression: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["let Expression: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "let Expression: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $total := 10 + 20\nreturn $total",
        "30",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «let Expression» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(699,
        "where Clause",
        "where Clause: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["where Clause: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "where Clause: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nwhere $b/category = 'xml'\nreturn $b/title",
        "Titles in the xml category",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «where Clause» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(700,
        "order by Clause",
        "order by Clause: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["order by Clause: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "order by Clause: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\norder by $b/title ascending\nreturn $b/title",
        "Book titles in alphabetical order",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «order by Clause» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(701,
        "return Clause",
        "return Clause: XQuery زبان پرس‌وجوی XML با نحو شبیه XPath و قدرت FLWOR برای انتخاب، فیلتر، مرتب‌سازی و ساخت نتیجه است.",
        ["return Clause: XQuery با for، let، where، order by و return جریان داده را می‌سازد و از متغیرها، توالی‌ها، نوع‌ها و مقایسه‌های XPath استفاده می‌کند.", "return Clause: پردازندهٔ XQuery مانند BaseX یا Saxon می‌تواند پرس‌وجو را روی سند XML یا مجموعه‌ای از اسناد اجرا کند.", "این درس بخشی از «36. XQuery Introduction and Basic Syntax» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nreturn <item>{$b/title}</item>",
        "An item element for each book title",
        "برای پرس‌وجوهای خوانا، هر مرحله از FLWOR را در یک خط نگه دار و از let برای محاسبهٔ مقادیر تکراری استفاده کن. (تمرین «return Clause» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

})();
