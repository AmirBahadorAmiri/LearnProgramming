(function () {
    const add = swiftGroup("10. Swift Strings and Characters");

    add(307,
        "Swift Strings",
        "Swift Strings: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Swift Strings: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Swift Strings: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Strings\nvar text = \"Hello\"\ntext += \", Swift\"\nlet empty = \"\"\nprint(text, empty.isEmpty)",
        "Hello, Swift true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Swift Strings» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(308,
        "String Literals",
        "String Literals: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Literals: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Literals: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Literals\nvar text = \"Hello\"\ntext += \", Swift\"\nlet empty = \"\"\nprint(text, empty.isEmpty)",
        "Hello, Swift true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(309,
        "String Initialization",
        "String Initialization: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Initialization: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Initialization: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Initialization\nvar text = \"Hello\"\ntext += \", Swift\"\nlet empty = \"\"\nprint(text, empty.isEmpty)",
        "Hello, Swift true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(310,
        "Empty Strings",
        "Empty Strings: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Empty Strings: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Empty Strings: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Empty Strings\nvar text = \"Hello\"\ntext += \", Swift\"\nlet empty = \"\"\nprint(text, empty.isEmpty)",
        "Hello, Swift true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Empty Strings» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(311,
        "Multiline String Literals",
        "Multiline String Literals: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Multiline String Literals: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Multiline String Literals: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiline String Literals\nlet multi = \"\"\"\nLine 1\nLine 2\n\"\"\"\nlet raw = #\"raw \"quoted\" value\"#\nprint(multi, raw)",
        "Line 1\nLine 2\nraw \"quoted\" value",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Multiline String Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(312,
        "Raw String Literals",
        "Raw String Literals: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Raw String Literals: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Raw String Literals: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Raw String Literals\nlet multi = \"\"\"\nLine 1\nLine 2\n\"\"\"\nlet raw = #\"raw \"quoted\" value\"#\nprint(multi, raw)",
        "Line 1\nLine 2\nraw \"quoted\" value",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Raw String Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(313,
        "String Interpolation",
        "String Interpolation: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Interpolation: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Interpolation: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Interpolation\nlet name = \"Swift\"\nlet version = 6\nvar message = \"Language: \" + name\nmessage.append(\"!\")\nprint(\"\\(message) v\\(version)\")",
        "Language: Swift! v6",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Interpolation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(314,
        "String Concatenation",
        "String Concatenation: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Concatenation: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Concatenation: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Concatenation\nlet name = \"Swift\"\nlet version = 6\nvar message = \"Language: \" + name\nmessage.append(\"!\")\nprint(\"\\(message) v\\(version)\")",
        "Language: Swift! v6",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Concatenation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(315,
        "String Mutability",
        "String Mutability: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Mutability: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Mutability: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Mutability\nvar text = \"Hello\"\ntext += \", Swift\"\nlet empty = \"\"\nprint(text, empty.isEmpty)",
        "Hello, Swift true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Mutability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(316,
        "String Immutability",
        "String Immutability: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Immutability: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Immutability: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Immutability\nvar text = \"Hello\"\ntext += \", Swift\"\nlet empty = \"\"\nprint(text, empty.isEmpty)",
        "Hello, Swift true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Immutability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(317,
        "String Length",
        "String Length: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Length: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Length: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Length\nlet text = \"Hello, Swift\"\nprint(text.count)",
        "12",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Length» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(318,
        "String Count",
        "String Count: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Count: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Count: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Count\nlet text = \"Hello, Swift\"\nprint(text.count)",
        "12",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Count» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(319,
        "String Indexing",
        "String Indexing: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Indexing: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Indexing: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Indexing\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Indexing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(320,
        "String Indices",
        "String Indices: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Indices: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Indices: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Indices\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Indices» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(321,
        "String Start Index",
        "String Start Index: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Start Index: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Start Index: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Start Index\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Start Index» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(322,
        "String End Index",
        "String End Index: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String End Index: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String End Index: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String End Index\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String End Index» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(323,
        "String Index Advancement",
        "String Index Advancement: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Index Advancement: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Index Advancement: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Index Advancement\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Index Advancement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(324,
        "String Index Offset",
        "String Index Offset: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Index Offset: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Index Offset: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Index Offset\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Index Offset» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(325,
        "String Subscripts",
        "String Subscripts: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Subscripts: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Subscripts: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Subscripts\nlet text = \"Swift\"\nlet first = text[text.startIndex]\nlet second = text[text.index(after: text.startIndex)]\nlet last = text[text.index(before: text.endIndex)]\nprint(first, second, last)",
        "S w t",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(326,
        "String Slicing",
        "String Slicing: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Slicing: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Slicing: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Slicing\nlet text = \"Hello, Swift\"\nlet sub = text.prefix(5)\nprint(sub, type(of: sub))",
        "Hello Substring",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Slicing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(327,
        "String Substrings",
        "String Substrings: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Substrings: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Substrings: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Substrings\nlet text = \"Hello, Swift\"\nlet sub = text.prefix(5)\nprint(sub, type(of: sub))",
        "Hello Substring",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Substrings» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(328,
        "Substring Type",
        "Substring Type: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Substring Type: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Substring Type: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Substring Type\nlet text = \"Hello, Swift\"\nlet sub = text.prefix(5)\nprint(sub, type(of: sub))",
        "Hello Substring",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Substring Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(329,
        "String Insertion",
        "String Insertion: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Insertion: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Insertion: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Insertion\nvar text = \"Hello World\"\ntext.replaceSubrange(text.startIndex..<text.index(text.startIndex, offsetBy: 5), with: \"Hi\")\nprint(text)",
        "Hi World",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Insertion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(330,
        "String Removal",
        "String Removal: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Removal: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Removal: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Removal\nvar text = \"Hello World\"\ntext.replaceSubrange(text.startIndex..<text.index(text.startIndex, offsetBy: 5), with: \"Hi\")\nprint(text)",
        "Hi World",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Removal» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(331,
        "String Replacement",
        "String Replacement: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Replacement: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Replacement: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Replacement\nvar text = \"Hello World\"\ntext.replaceSubrange(text.startIndex..<text.index(text.startIndex, offsetBy: 5), with: \"Hi\")\nprint(text)",
        "Hi World",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Replacement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(332,
        "String Append",
        "String Append: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Append: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Append: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Append\nlet name = \"Swift\"\nlet version = 6\nvar message = \"Language: \" + name\nmessage.append(\"!\")\nprint(\"\\(message) v\\(version)\")",
        "Language: Swift! v6",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Append» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(333,
        "String Comparison",
        "String Comparison: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Comparison: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Comparison: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Comparison\nlet text = \"Hello.swift\"\nprint(text == \"Hello.swift\", text.hasPrefix(\"Hello\"), text.hasSuffix(\".swift\"))",
        "true true true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Comparison» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(334,
        "String Equality",
        "String Equality: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Equality: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Equality: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Equality\nlet text = \"Hello.swift\"\nprint(text == \"Hello.swift\", text.hasPrefix(\"Hello\"), text.hasSuffix(\".swift\"))",
        "true true true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Equality» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(335,
        "String Prefix",
        "String Prefix: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Prefix: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Prefix: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Prefix\nlet text = \"Hello.swift\"\nprint(text == \"Hello.swift\", text.hasPrefix(\"Hello\"), text.hasSuffix(\".swift\"))",
        "true true true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Prefix» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(336,
        "String Suffix",
        "String Suffix: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Suffix: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Suffix: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Suffix\nlet text = \"Hello.swift\"\nprint(text == \"Hello.swift\", text.hasPrefix(\"Hello\"), text.hasSuffix(\".swift\"))",
        "true true true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Suffix» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(337,
        "hasPrefix()",
        "hasPrefix(): String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["hasPrefix(): String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "hasPrefix(): Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// hasPrefix()\nlet text = \"Hello.swift\"\nprint(text == \"Hello.swift\", text.hasPrefix(\"Hello\"), text.hasSuffix(\".swift\"))",
        "true true true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «hasPrefix()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(338,
        "hasSuffix()",
        "hasSuffix(): String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["hasSuffix(): String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "hasSuffix(): Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// hasSuffix()\nlet text = \"Hello.swift\"\nprint(text == \"Hello.swift\", text.hasPrefix(\"Hello\"), text.hasSuffix(\".swift\"))",
        "true true true",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «hasSuffix()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(339,
        "String Searching",
        "String Searching: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Searching: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Searching: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Searching\nimport Foundation\nlet text = \"  a,b,c  \"\nlet trimmed = text.trimmingCharacters(in: .whitespaces)\nlet parts = trimmed.split(separator: \",\")\nprint(trimmed.contains(\"b\"), parts.count)",
        "true 3",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Searching» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(340,
        "String Splitting",
        "String Splitting: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Splitting: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Splitting: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Splitting\nimport Foundation\nlet text = \"  a,b,c  \"\nlet trimmed = text.trimmingCharacters(in: .whitespaces)\nlet parts = trimmed.split(separator: \",\")\nprint(trimmed.contains(\"b\"), parts.count)",
        "true 3",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Splitting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(341,
        "String Trimming",
        "String Trimming: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Trimming: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Trimming: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Trimming\nimport Foundation\nlet text = \"  a,b,c  \"\nlet trimmed = text.trimmingCharacters(in: .whitespaces)\nlet parts = trimmed.split(separator: \",\")\nprint(trimmed.contains(\"b\"), parts.count)",
        "true 3",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Trimming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(342,
        "String Formatting",
        "String Formatting: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Formatting: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Formatting: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Formatting\nimport Foundation\nprint(String(format: \"%d items\", 3))",
        "3 items",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Formatting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(343,
        "String Encoding",
        "String Encoding: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Encoding: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Encoding: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Encoding\nlet text = \"A\"\nprint(text.utf8.count, text.utf16.count, text.unicodeScalars.count)",
        "1 1 1",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Encoding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(344,
        "UTF-8",
        "UTF-8: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["UTF-8: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "UTF-8: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UTF-8\nlet text = \"A\"\nprint(text.utf8.count, text.utf16.count, text.unicodeScalars.count)",
        "1 1 1",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «UTF-8» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(345,
        "UTF-16",
        "UTF-16: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["UTF-16: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "UTF-16: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UTF-16\nlet text = \"A\"\nprint(text.utf8.count, text.utf16.count, text.unicodeScalars.count)",
        "1 1 1",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «UTF-16» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(346,
        "Unicode Scalars",
        "Unicode Scalars: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Unicode Scalars: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Unicode Scalars: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unicode Scalars\nlet text = \"A\"\nprint(text.utf8.count, text.utf16.count, text.unicodeScalars.count)",
        "1 1 1",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Unicode Scalars» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(347,
        "Unicode Normalization",
        "Unicode Normalization: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Unicode Normalization: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Unicode Normalization: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unicode Normalization\nlet decomposed = \"e\\u{301}\"\nprint(decomposed.count, decomposed.unicodeScalars.count)",
        "1 2",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Unicode Normalization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(348,
        "Extended Grapheme Clusters",
        "Extended Grapheme Clusters: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Extended Grapheme Clusters: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Extended Grapheme Clusters: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extended Grapheme Clusters\nlet decomposed = \"e\\u{301}\"\nprint(decomposed.count, decomposed.unicodeScalars.count)",
        "1 2",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Extended Grapheme Clusters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(349,
        "Character Iteration",
        "Character Iteration: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["Character Iteration: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "Character Iteration: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Character Iteration\nlet text = \"abc\"\nfor ch in text { print(ch, terminator: \" \") }\nprint(\"\")",
        "a b c ",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «Character Iteration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(350,
        "String Iteration",
        "String Iteration: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Iteration: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Iteration: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Iteration\nlet text = \"abc\"\nfor ch in text { print(ch, terminator: \" \") }\nprint(\"\")",
        "a b c ",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Iteration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(351,
        "String Transformation",
        "String Transformation: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Transformation: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Transformation: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Transformation\nlet text = \"abc\"\nfor ch in text { print(ch, terminator: \" \") }\nprint(\"\")",
        "a b c ",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Transformation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(352,
        "uppercased()",
        "uppercased(): String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["uppercased(): String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "uppercased(): Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// uppercased()\nlet text = \"Swift\"\nprint(text.uppercased(), text.lowercased(), String(text.reversed()))",
        "SWIFT swift tfiwS",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «uppercased()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(353,
        "lowercased()",
        "lowercased(): String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["lowercased(): String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "lowercased(): Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// lowercased()\nlet text = \"Swift\"\nprint(text.uppercased(), text.lowercased(), String(text.reversed()))",
        "SWIFT swift tfiwS",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «lowercased()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(354,
        "String Reversal",
        "String Reversal: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Reversal: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Reversal: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Reversal\nlet text = \"Swift\"\nprint(text.uppercased(), text.lowercased(), String(text.reversed()))",
        "SWIFT swift tfiwS",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Reversal» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(355,
        "String Performance",
        "String Performance: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Performance: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Performance: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Performance\nlet text = \"Swift\"\nprint(text.uppercased(), text.lowercased(), String(text.reversed()))",
        "SWIFT swift tfiwS",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(356,
        "String Best Practices",
        "String Best Practices: String در Swift مجموعه‌ای از Characterها با پشتیبانی کامل یونیکد، index امن و APIهای غنی برای جست‌وجو و تغییر است.",
        ["String Best Practices: String و Substring نوع‌های مقدار هستند؛ String.Index برای پیمایش استفاده می‌شود و count تعداد Extended Grapheme Clusterها را می‌شمارد.", "String Best Practices: Stringها از UTF-8، UTF-16 و unicodeScalars پشتیبانی می‌کنند و متدهایی مانند hasPrefix، split، trimmingCharacters و uppercased دارند.", "این درس بخشی از «10. Swift Strings and Characters» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Best Practices\nlet text = \"Swift\"\nprint(text.uppercased(), text.lowercased(), String(text.reversed()))",
        "SWIFT swift tfiwS",
        "برای دسترسی به کاراکترها از String.Index استفاده کن و برای اصلاح‌های زیاد، کار روی آرایه‌ای از Characterها را در نظر بگیر. (تمرین «String Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
