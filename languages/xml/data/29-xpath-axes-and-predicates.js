(function () {
    const add = xmlGroup("29. XPath Axes and Predicates");

    add(536,
        "What are XPath Axes?",
        "What are XPath Axes?: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["What are XPath Axes?: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "What are XPath Axes?: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book/ancestor::library",
        "Returns library ancestors of each book",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «What are XPath Axes?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(537,
        "child Axis",
        "child Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["child Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "child Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "child::book",
        "book children of the context node",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «child Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(538,
        "parent Axis",
        "parent Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["parent Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "parent Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "parent::library",
        "library parent of the context node",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «parent Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(539,
        "self Axis",
        "self Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["self Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "self Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "self::book",
        "The context node only if it is a book",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «self Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(540,
        "descendant Axis",
        "descendant Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["descendant Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "descendant Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "descendant::title",
        "All title descendants at any depth",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «descendant Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(541,
        "descendant-or-self Axis",
        "descendant-or-self Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["descendant-or-self Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "descendant-or-self Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "descendant-or-self::node()",
        "Context node and all descendants",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «descendant-or-self Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(542,
        "ancestor Axis",
        "ancestor Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["ancestor Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "ancestor Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "ancestor::library",
        "All library ancestors",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «ancestor Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(543,
        "ancestor-or-self Axis",
        "ancestor-or-self Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["ancestor-or-self Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "ancestor-or-self Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "ancestor-or-self::node()",
        "Context node and all ancestors",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «ancestor-or-self Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(544,
        "following Axis",
        "following Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["following Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "following Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "following::title",
        "All title nodes after the context node",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «following Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(545,
        "following-sibling Axis",
        "following-sibling Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["following-sibling Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "following-sibling Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "following-sibling::book",
        "Book siblings after the current book",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «following-sibling Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(546,
        "preceding Axis",
        "preceding Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["preceding Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "preceding Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "preceding::title",
        "All title nodes before the context node",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «preceding Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(547,
        "preceding-sibling Axis",
        "preceding-sibling Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["preceding-sibling Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "preceding-sibling Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "preceding-sibling::book",
        "Book siblings before the current book",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «preceding-sibling Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(548,
        "attribute Axis",
        "attribute Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["attribute Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "attribute Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "attribute::id",
        "The id attribute node (same as @id)",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «attribute Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(549,
        "namespace Axis",
        "namespace Axis: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["namespace Axis: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "namespace Axis: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "namespace::*",
        "Namespace nodes in scope for the context element",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «namespace Axis» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(550,
        "Axis Abbreviations",
        "Axis Abbreviations: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Axis Abbreviations: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Axis Abbreviations: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book/ancestor::library",
        "Returns library ancestors of each book",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Axis Abbreviations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(551,
        "Position Predicates",
        "Position Predicates: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Position Predicates: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Position Predicates: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[position() = last()]",
        "The last book in each parent",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Position Predicates» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(552,
        "Attribute Predicates",
        "Attribute Predicates: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Attribute Predicates: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Attribute Predicates: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[@id = \"b1\"]",
        "Book whose id attribute equals b1",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Attribute Predicates» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(553,
        "Multiple Predicates",
        "Multiple Predicates: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Multiple Predicates: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Multiple Predicates: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[price > 20][1]",
        "First book with price greater than 20",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Multiple Predicates» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(554,
        "Predicate Context",
        "Predicate Context: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Predicate Context: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Predicate Context: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(//book)[position() <= 2]",
        "First two books in document order",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Predicate Context» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(555,
        "Position and Last",
        "Position and Last: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Position and Last: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Position and Last: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[position() = last()]",
        "The last book in each parent",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Position and Last» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(556,
        "Filtering Node Sequences",
        "Filtering Node Sequences: محورهای XPath (Axes) جهت پیمایش درخت و predicateها شرایط انتخاب گره‌ها را تعیین می‌کنند.",
        ["Filtering Node Sequences: هر محور مجموعه‌ای از گره‌ها را نسبت به گرهٔ زمینه برمی‌گرداند: child، parent، ancestor، following، attribute و غیره.", "Filtering Node Sequences: predicateها با موقعیت، مقدار ویژگی، تابع‌ها و چند شرط، نتیجه را فیلتر می‌کنند و ترتیب گره‌ها را کنترل می‌نمایند.", "این درس بخشی از «29. XPath Axes and Predicates» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(//book)[position() <= 2]",
        "First two books in document order",
        "در پرس‌وجوهای پیچیده از محورهای صریح و predicateهای کوچک استفاده کن و نتیجه را با ابزار XPath آزمایش کن. (تمرین «Filtering Node Sequences» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

})();
