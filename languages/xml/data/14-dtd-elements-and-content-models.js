(function () {
    const add = xmlGroup("14. DTD Elements and Content Models");

    add(234,
        "DTD Element Declarations",
        "DTD Element Declarations: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["DTD Element Declarations: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "DTD Element Declarations: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "Element declarations validate note order",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «DTD Element Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(235,
        "ELEMENT Declaration",
        "ELEMENT Declaration: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["ELEMENT Declaration: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "ELEMENT Declaration: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "Element declarations validate note order",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «ELEMENT Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(236,
        "Declaring Empty Elements",
        "Declaring Empty Elements: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Declaring Empty Elements: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Declaring Empty Elements: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (image?)>\n  <!ELEMENT image EMPTY>\n]>\n<note><image /></note>",
        "image must be empty",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Declaring Empty Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(237,
        "Declaring Text-Only Elements",
        "Declaring Text-Only Elements: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Declaring Text-Only Elements: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Declaring Text-Only Elements: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ELEMENT note (#PCDATA)> ]>\n<note>Only text is allowed here</note>",
        "Only text is allowed here",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Declaring Text-Only Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(238,
        "Declaring Element-Only Content",
        "Declaring Element-Only Content: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Declaring Element-Only Content: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Declaring Element-Only Content: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE order [\n  <!ELEMENT order (item+)>\n  <!ELEMENT item (#PCDATA)>\n]>\n<order><item>Book</item><item>Pen</item></order>",
        "order contains two item elements",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Declaring Element-Only Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(239,
        "Declaring Mixed Content",
        "Declaring Mixed Content: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Declaring Mixed Content: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Declaring Mixed Content: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE p [ <!ELEMENT p (#PCDATA | em)*> <!ELEMENT em (#PCDATA)> ]>\n<p>Read <em>XML</em> now</p>",
        "Read XML now",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Declaring Mixed Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(240,
        "Sequence Operator",
        "Sequence Operator: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Sequence Operator: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Sequence Operator: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, subject, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT subject (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><subject>Hi</subject><message>Hello</message></note>",
        "Order is to, subject, message",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Sequence Operator» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(241,
        "Choice Operator",
        "Choice Operator: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Choice Operator: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Choice Operator: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE contact [\n  <!ELEMENT contact (email | phone)>\n  <!ELEMENT email (#PCDATA)>\n  <!ELEMENT phone (#PCDATA)>\n]>\n<contact><email>a@example.com</email></contact>",
        "One of email or phone is required",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Choice Operator» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(242,
        "Occurrence Indicators",
        "Occurrence Indicators: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Occurrence Indicators: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Occurrence Indicators: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE list [\n  <!ELEMENT list (title?, item*, note+)>\n  <!ELEMENT title (#PCDATA)>\n  <!ELEMENT item (#PCDATA)>\n  <!ELEMENT note (#PCDATA)>\n]>\n<list><item>One</item><note>Required</note></list>",
        "title optional, item zero or more, note one or more",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Occurrence Indicators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(243,
        "Zero or One Occurrence",
        "Zero or One Occurrence: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Zero or One Occurrence: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Zero or One Occurrence: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE list [\n  <!ELEMENT list (title?, item*, note+)>\n  <!ELEMENT title (#PCDATA)>\n  <!ELEMENT item (#PCDATA)>\n  <!ELEMENT note (#PCDATA)>\n]>\n<list><item>One</item><note>Required</note></list>",
        "title optional, item zero or more, note one or more",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Zero or One Occurrence» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(244,
        "Zero or More Occurrences",
        "Zero or More Occurrences: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Zero or More Occurrences: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Zero or More Occurrences: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE list [\n  <!ELEMENT list (title?, item*, note+)>\n  <!ELEMENT title (#PCDATA)>\n  <!ELEMENT item (#PCDATA)>\n  <!ELEMENT note (#PCDATA)>\n]>\n<list><item>One</item><note>Required</note></list>",
        "title optional, item zero or more, note one or more",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Zero or More Occurrences» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(245,
        "One or More Occurrences",
        "One or More Occurrences: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["One or More Occurrences: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "One or More Occurrences: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE list [\n  <!ELEMENT list (title?, item*, note+)>\n  <!ELEMENT title (#PCDATA)>\n  <!ELEMENT item (#PCDATA)>\n  <!ELEMENT note (#PCDATA)>\n]>\n<list><item>One</item><note>Required</note></list>",
        "title optional, item zero or more, note one or more",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «One or More Occurrences» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(246,
        "Parentheses and Content Models",
        "Parentheses and Content Models: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Parentheses and Content Models: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Parentheses and Content Models: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE doc [\n  <!ELEMENT doc (header, (section | appendix)+)>\n  <!ELEMENT header (#PCDATA)>\n  <!ELEMENT section (#PCDATA)>\n  <!ELEMENT appendix (#PCDATA)>\n]>\n<doc><header>Title</header><section>Body</section></doc>",
        "Nested content model validated",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Parentheses and Content Models» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(247,
        "Nested Content Models",
        "Nested Content Models: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Nested Content Models: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Nested Content Models: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE doc [\n  <!ELEMENT doc (header, (section | appendix)+)>\n  <!ELEMENT header (#PCDATA)>\n  <!ELEMENT section (#PCDATA)>\n  <!ELEMENT appendix (#PCDATA)>\n]>\n<doc><header>Title</header><section>Body</section></doc>",
        "Nested content model validated",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Nested Content Models» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(248,
        "Element Content Validation",
        "Element Content Validation: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Element Content Validation: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Element Content Validation: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><message>Wrong order</message><to>Ali</to></note>",
        "Invalid: to must appear before message",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Element Content Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(249,
        "Element Declaration Best Practices",
        "Element Declaration Best Practices: DTD از اعلان‌های ELEMENT و مدل‌های محتوایی برای تعیین اجزای مجاز و ترتیب آن‌ها استفاده می‌کند.",
        ["Element Declaration Best Practices: مدل‌های محتوایی با پرانتز، عملگر دنباله (,) و انتخاب (|) و نشانه‌های تکرار ?, *, + ساخته می‌شوند.", "Element Declaration Best Practices: عناصر می‌توانند تهی، متنی (#PCDATA)، فقط عنصری یا محتوای مختلط باشند و مدل‌ها می‌توانند تودرتو شوند.", "این درس بخشی از «14. DTD Elements and Content Models» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE book [\n  <!ELEMENT book (title, author+, year?)>\n  <!ELEMENT title (#PCDATA)>\n  <!ELEMENT author (#PCDATA)>\n  <!ELEMENT year (#PCDATA)>\n]>\n<book><title>XML</title><author>Ali</author></book>",
        "Focused, readable content model",
        "مدل محتوا را تا حد امکان دقیق و خوانا بنویس و برای هر عنصر یک مسئولیت مشخص در نظر بگیر. (تمرین «Element Declaration Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
