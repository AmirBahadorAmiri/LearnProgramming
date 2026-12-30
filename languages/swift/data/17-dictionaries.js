(function () {
    const add = swiftGroup("17. Swift Dictionaries");

    add(558,
        "Swift Dictionaries",
        "Swift Dictionaries: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Swift Dictionaries: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Swift Dictionaries: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Dictionaries\nvar scores: [String: Int] = [\"Ali\": 20, \"Sara\": 18]\nlet empty: [String: Int] = [:]\nprint(scores.count, empty.isEmpty)",
        "2 true",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Swift Dictionaries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(559,
        "Dictionary Declaration",
        "Dictionary Declaration: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Declaration: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Declaration: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Declaration\nvar scores: [String: Int] = [\"Ali\": 20, \"Sara\": 18]\nlet empty: [String: Int] = [:]\nprint(scores.count, empty.isEmpty)",
        "2 true",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(560,
        "Dictionary Initialization",
        "Dictionary Initialization: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Initialization: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Initialization: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Initialization\nvar scores: [String: Int] = [\"Ali\": 20, \"Sara\": 18]\nlet empty: [String: Int] = [:]\nprint(scores.count, empty.isEmpty)",
        "2 true",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(561,
        "Empty Dictionaries",
        "Empty Dictionaries: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Empty Dictionaries: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Empty Dictionaries: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Empty Dictionaries\nvar scores: [String: Int] = [\"Ali\": 20, \"Sara\": 18]\nlet empty: [String: Int] = [:]\nprint(scores.count, empty.isEmpty)",
        "2 true",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Empty Dictionaries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(562,
        "Dictionary Literals",
        "Dictionary Literals: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Literals: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Literals: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Literals\nvar scores: [String: Int] = [\"Ali\": 20, \"Sara\": 18]\nlet empty: [String: Int] = [:]\nprint(scores.count, empty.isEmpty)",
        "2 true",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(563,
        "Dictionary Type Annotation",
        "Dictionary Type Annotation: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Type Annotation: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Type Annotation: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Type Annotation\nvar scores: [String: Int] = [\"Ali\": 20, \"Sara\": 18]\nlet empty: [String: Int] = [:]\nprint(scores.count, empty.isEmpty)",
        "2 true",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Type Annotation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(564,
        "Dictionary Keys",
        "Dictionary Keys: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Keys: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Keys: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Keys\nlet info = [\"name\": \"Swift\", \"year\": \"2014\"]\nprint(info.keys.sorted(), info.values.sorted())",
        "[\"name\", \"year\"] [\"2014\", \"Swift\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Keys» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(565,
        "Dictionary Values",
        "Dictionary Values: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Values: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Values: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Values\nlet info = [\"name\": \"Swift\", \"year\": \"2014\"]\nprint(info.keys.sorted(), info.values.sorted())",
        "[\"name\", \"year\"] [\"2014\", \"Swift\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(566,
        "Dictionary Key-Value Pairs",
        "Dictionary Key-Value Pairs: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Key-Value Pairs: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Key-Value Pairs: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Key-Value Pairs\nlet info = [\"name\": \"Swift\", \"year\": \"2014\"]\nprint(info.keys.sorted(), info.values.sorted())",
        "[\"name\", \"year\"] [\"2014\", \"Swift\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Key-Value Pairs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(567,
        "Dictionary Count",
        "Dictionary Count: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Count: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Count: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Count\nvar map = [String: Int]()\nmap.reserveCapacity(5)\nmap[\"a\"] = 1\nprint(map.count)",
        "1",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Count» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(568,
        "Dictionary Capacity",
        "Dictionary Capacity: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Capacity: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Capacity: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Capacity\nvar map = [String: Int]()\nmap.reserveCapacity(5)\nmap[\"a\"] = 1\nprint(map.count)",
        "1",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Capacity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(569,
        "Dictionary Indexing",
        "Dictionary Indexing: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Indexing: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Indexing: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Indexing\nlet scores = [\"Ali\": 20]\nprint(scores[\"Ali\"] ?? 0, scores[\"Sara\", default: 0])",
        "20 0",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Indexing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(570,
        "Accessing Dictionary Values",
        "Accessing Dictionary Values: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Accessing Dictionary Values: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Accessing Dictionary Values: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessing Dictionary Values\nlet scores = [\"Ali\": 20]\nprint(scores[\"Ali\"] ?? 0, scores[\"Sara\", default: 0])",
        "20 0",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Accessing Dictionary Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(571,
        "Dictionary Subscripts",
        "Dictionary Subscripts: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Subscripts: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Subscripts: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Subscripts\nlet scores = [\"Ali\": 20]\nprint(scores[\"Ali\"] ?? 0, scores[\"Sara\", default: 0])",
        "20 0",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(572,
        "Dictionary Default Values",
        "Dictionary Default Values: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Default Values: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Default Values: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Default Values\nlet scores = [\"Ali\": 20]\nprint(scores[\"Ali\"] ?? 0, scores[\"Sara\", default: 0])",
        "20 0",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Default Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(573,
        "Dictionary Modification",
        "Dictionary Modification: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Modification: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Modification: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Modification\nvar scores = [\"Ali\": 20]\nscores[\"Sara\"] = 18\nlet old = scores.updateValue(21, forKey: \"Ali\")\nprint(scores[\"Ali\"] ?? 0, old ?? 0)",
        "21 20",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Modification» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(574,
        "Adding Dictionary Entries",
        "Adding Dictionary Entries: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Adding Dictionary Entries: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Adding Dictionary Entries: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Adding Dictionary Entries\nvar scores = [\"Ali\": 20]\nscores[\"Sara\"] = 18\nlet old = scores.updateValue(21, forKey: \"Ali\")\nprint(scores[\"Ali\"] ?? 0, old ?? 0)",
        "21 20",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Adding Dictionary Entries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(575,
        "Updating Dictionary Entries",
        "Updating Dictionary Entries: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Updating Dictionary Entries: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Updating Dictionary Entries: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Updating Dictionary Entries\nvar scores = [\"Ali\": 20]\nscores[\"Sara\"] = 18\nlet old = scores.updateValue(21, forKey: \"Ali\")\nprint(scores[\"Ali\"] ?? 0, old ?? 0)",
        "21 20",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Updating Dictionary Entries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(576,
        "Removing Dictionary Entries",
        "Removing Dictionary Entries: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Removing Dictionary Entries: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Removing Dictionary Entries: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Removing Dictionary Entries\nvar scores = [\"Ali\": 20, \"Sara\": 18]\nlet removed = scores.removeValue(forKey: \"Ali\")\nprint(removed ?? 0, scores.count)\nscores.removeAll()\nprint(scores.isEmpty)",
        "20 1\ntrue",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Removing Dictionary Entries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(577,
        "removeValue(forKey:)",
        "removeValue(forKey:): Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["removeValue(forKey:): دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "removeValue(forKey:): متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// removeValue(forKey:)\nvar scores = [\"Ali\": 20, \"Sara\": 18]\nlet removed = scores.removeValue(forKey: \"Ali\")\nprint(removed ?? 0, scores.count)\nscores.removeAll()\nprint(scores.isEmpty)",
        "20 1\ntrue",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «removeValue(forKey:)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(578,
        "removeAll()",
        "removeAll(): Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["removeAll(): دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "removeAll(): متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// removeAll()\nvar scores = [\"Ali\": 20, \"Sara\": 18]\nlet removed = scores.removeValue(forKey: \"Ali\")\nprint(removed ?? 0, scores.count)\nscores.removeAll()\nprint(scores.isEmpty)",
        "20 1\ntrue",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «removeAll()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(579,
        "Dictionary Iteration",
        "Dictionary Iteration: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Iteration: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Iteration: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Iteration\nlet scores = [\"Ali\": 20]\nfor (name, score) in scores {\n    print(name, score)\n}",
        "Ali 20",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Iteration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(580,
        "Dictionary Keys Collection",
        "Dictionary Keys Collection: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Keys Collection: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Keys Collection: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Keys Collection\nlet scores = [\"Ali\": 20]\nfor (name, score) in scores {\n    print(name, score)\n}",
        "Ali 20",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Keys Collection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(581,
        "Dictionary Values Collection",
        "Dictionary Values Collection: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Values Collection: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Values Collection: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Values Collection\nlet scores = [\"Ali\": 20]\nfor (name, score) in scores {\n    print(name, score)\n}",
        "Ali 20",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Values Collection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(582,
        "Dictionary Filtering",
        "Dictionary Filtering: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Filtering: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Filtering: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Filtering\nlet scores = [\"Ali\": 20, \"Sara\": 15]\nlet passed = scores.filter { $0.value >= 18 }.map { $0.key }.sorted()\nlet doubled = scores.mapValues { $0 * 2 }\nprint(passed, doubled[\"Ali\"] ?? 0)",
        "[\"Ali\"] 40",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Filtering» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(583,
        "Dictionary Mapping",
        "Dictionary Mapping: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Mapping: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Mapping: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Mapping\nlet scores = [\"Ali\": 20, \"Sara\": 15]\nlet passed = scores.filter { $0.value >= 18 }.map { $0.key }.sorted()\nlet doubled = scores.mapValues { $0 * 2 }\nprint(passed, doubled[\"Ali\"] ?? 0)",
        "[\"Ali\"] 40",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(584,
        "Dictionary Compact Mapping",
        "Dictionary Compact Mapping: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Compact Mapping: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Compact Mapping: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Compact Mapping\nlet scores = [\"Ali\": 20, \"Sara\": 15]\nlet passed = scores.filter { $0.value >= 18 }.map { $0.key }.sorted()\nlet doubled = scores.mapValues { $0 * 2 }\nprint(passed, doubled[\"Ali\"] ?? 0)",
        "[\"Ali\"] 40",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Compact Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(585,
        "Dictionary Sorting",
        "Dictionary Sorting: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Sorting: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Sorting: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Sorting\nlet scores = [\"Sara\": 18, \"Ali\": 20]\nprint(scores.sorted { $0.key < $1.key }.map { $0.key })",
        "[\"Ali\", \"Sara\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Sorting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(586,
        "Dictionary Merging",
        "Dictionary Merging: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Merging: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Merging: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Merging\nlet base = [\"a\": 1]\nlet extra = [\"b\": 2]\nlet merged = base.merging(extra) { current, _ in current }\nvar copy = base\ncopy.merge(extra) { current, _ in current }\nprint(merged.keys.sorted(), copy.keys.sorted())",
        "[\"a\", \"b\"] [\"a\", \"b\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Merging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(587,
        "merge()",
        "merge(): Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["merge(): دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "merge(): متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// merge()\nlet base = [\"a\": 1]\nlet extra = [\"b\": 2]\nlet merged = base.merging(extra) { current, _ in current }\nvar copy = base\ncopy.merge(extra) { current, _ in current }\nprint(merged.keys.sorted(), copy.keys.sorted())",
        "[\"a\", \"b\"] [\"a\", \"b\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «merge()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(588,
        "merging()",
        "merging(): Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["merging(): دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "merging(): متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// merging()\nlet base = [\"a\": 1]\nlet extra = [\"b\": 2]\nlet merged = base.merging(extra) { current, _ in current }\nvar copy = base\ncopy.merge(extra) { current, _ in current }\nprint(merged.keys.sorted(), copy.keys.sorted())",
        "[\"a\", \"b\"] [\"a\", \"b\"]",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «merging()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(589,
        "Dictionary Grouping",
        "Dictionary Grouping: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Grouping: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Grouping: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Grouping\nlet words = [\"ant\", \"apple\", \"bee\"]\nlet grouped = Dictionary(grouping: words) { String($0.first!) }\nprint(grouped[\"a\"]?.count ?? 0, grouped[\"b\"]?.count ?? 0)",
        "2 1",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Grouping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(590,
        "Dictionary Equality",
        "Dictionary Equality: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Equality: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Equality: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Equality\nvar original = [\"a\": 1]\nvar copy = original\ncopy[\"b\"] = 2\nprint(original == [\"a\": 1], copy.count)",
        "true 2",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Equality» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(591,
        "Dictionary Copying",
        "Dictionary Copying: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Copying: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Copying: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Copying\nvar original = [\"a\": 1]\nvar copy = original\ncopy[\"b\"] = 2\nprint(original == [\"a\": 1], copy.count)",
        "true 2",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Copying» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(592,
        "Dictionary Mutability",
        "Dictionary Mutability: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Mutability: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Mutability: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Mutability\nvar original = [\"a\": 1]\nvar copy = original\ncopy[\"b\"] = 2\nprint(original == [\"a\": 1], copy.count)",
        "true 2",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Mutability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(593,
        "Dictionary Best Practices",
        "Dictionary Best Practices: Dictionary در Swift نگاشتی از کلیدهای Hashable به مقدارهاست که دسترسی سریع، به‌روزرسانی و گروه‌بندی داده را ممکن می‌کند.",
        ["Dictionary Best Practices: دیکشنری با [Key: Value] تعریف می‌شود؛ subscript مقدار Optional برمی‌گرداند و default مقدار جایگزین را تأمین می‌کند.", "Dictionary Best Practices: متدهای keys، values، filter، map، merge و Dictionary(grouping:by:) پردازش داده‌های کلید-مقدار را ساده می‌کنند.", "این درس بخشی از «17. Swift Dictionaries» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Best Practices\nvar original = [\"a\": 1]\nvar copy = original\ncopy[\"b\"] = 2\nprint(original == [\"a\": 1], copy.count)",
        "true 2",
        "برای جست‌وجوی امن از subscript با default یا if let استفاده کن و به ترتیب پیمایش دیکشنری تکیه نکن. (تمرین «Dictionary Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
