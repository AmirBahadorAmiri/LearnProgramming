(function () {
    const add = xmlGroup("10. XML Encoding and Unicode");

    add(169,
        "Character Encoding",
        "Character Encoding: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Character Encoding: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Character Encoding: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<greeting>سلام دنیا</greeting>",
        "سلام دنیا",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Character Encoding» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(170,
        "Unicode Basics",
        "Unicode Basics: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Unicode Basics: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Unicode Basics: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<greeting>سلام دنیا</greeting>",
        "سلام دنیا",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Unicode Basics» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(171,
        "UTF-8",
        "UTF-8: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["UTF-8: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "UTF-8: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<text>UTF-8 supports: é, Ω, 日本語</text>",
        "UTF-8 supports: é, Ω, 日本語",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «UTF-8» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(172,
        "UTF-16",
        "UTF-16: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["UTF-16: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "UTF-16: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-16\"?>\n<text>UTF-16 document</text>",
        "UTF-16 document",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «UTF-16» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(173,
        "Other Supported Encodings",
        "Other Supported Encodings: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Other Supported Encodings: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Other Supported Encodings: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"ISO-8859-1\"?>\n<text>caf&#233;</text>",
        "café",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Other Supported Encodings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(174,
        "Encoding Declaration",
        "Encoding Declaration: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Encoding Declaration: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Encoding Declaration: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>Encoding declared as UTF-8</note>",
        "Encoding declared as UTF-8",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Encoding Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(175,
        "Byte Order Mark",
        "Byte Order Mark: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Byte Order Mark: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Byte Order Mark: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- UTF-8 BOM bytes: EF BB BF; parser consumes them before XML declaration -->\n<note>BOM is optional</note>",
        "BOM is optional",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Byte Order Mark» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(176,
        "XML Character Set",
        "XML Character Set: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["XML Character Set: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "XML Character Set: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<allowed>Letters, digits, punctuation and Unicode characters</allowed>",
        "Allowed XML 1.0 characters do not include most control characters.",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «XML Character Set» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(177,
        "Valid XML Characters",
        "Valid XML Characters: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Valid XML Characters: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Valid XML Characters: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<allowed>Letters, digits, punctuation and Unicode characters</allowed>",
        "Allowed XML 1.0 characters do not include most control characters.",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Valid XML Characters» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(178,
        "Unicode Character References",
        "Unicode Character References: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Unicode Character References: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Unicode Character References: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>A = &#65;, smile = &#x1F642;</text>",
        "A = A, smile = 🙂",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Unicode Character References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(179,
        "Normalization of Line Endings",
        "Normalization of Line Endings: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Normalization of Line Endings: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Normalization of Line Endings: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>CRLF is normalized to LF\r\nin parsed XML</text>",
        "CRLF is normalized to LF\nin parsed XML",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Normalization of Line Endings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(180,
        "Attribute Value Normalization",
        "Attribute Value Normalization: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Attribute Value Normalization: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Attribute Value Normalization: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ATTLIST note value CDATA \"default\"> ]>\n<note value=\"a&#10;b\">Normalized attribute</note>",
        "value contains a line feed",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Attribute Value Normalization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(181,
        "Text Encoding and Decoding",
        "Text Encoding and Decoding: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Text Encoding and Decoding: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Text Encoding and Decoding: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const bytes = new TextEncoder().encode('<note>سلام</note>');\nconst xml = new TextDecoder('utf-8').decode(bytes);\nconsole.log(xml);",
        "<note>سلام</note>",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Text Encoding and Decoding» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(182,
        "Encoding Mismatches",
        "Encoding Mismatches: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["Encoding Mismatches: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "Encoding Mismatches: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!-- Saving this file as UTF-16 without changing encoding causes a mismatch -->\n<note>Encoding must match bytes</note>",
        "Encoding must match bytes",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «Encoding Mismatches» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(183,
        "XML 1.0 Character Rules",
        "XML 1.0 Character Rules: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["XML 1.0 Character Rules: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "XML 1.0 Character Rules: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<allowed>Letters, digits, punctuation and Unicode characters</allowed>",
        "Allowed XML 1.0 characters do not include most control characters.",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «XML 1.0 Character Rules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(184,
        "XML 1.1 Character Rules",
        "XML 1.1 Character Rules: کدگذاری نویسه‌ها و پشتیبانی یونیکد تضمین می‌کند متن XML در انتقال بین سیستم‌ها درست خوانده شود.",
        ["XML 1.1 Character Rules: UTF-8 رایج‌ترین کدگذاری XML است، UTF-16 نیز پشتیبانی می‌شود و اعلان encoding باید با بایت‌های واقعی فایل هماهنگ باشد.", "XML 1.1 Character Rules: XML مجموعهٔ نویسه‌های مجاز، ارجاع‌های یونیکد، نرمال‌سازی پایان خط و قواعد XML 1.0 و 1.1 را تعیین می‌کند.", "این درس بخشی از «10. XML Encoding and Unicode» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<allowed>Letters, digits, punctuation and Unicode characters</allowed>",
        "Allowed XML 1.0 characters do not include most control characters.",
        "فایل‌ها را با UTF-8 بدون BOM ذخیره کن و در صورت دریافت خطای encoding، هم اعلان و هم کدگذاری واقعی فایل را بررسی کن. (تمرین «XML 1.1 Character Rules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
