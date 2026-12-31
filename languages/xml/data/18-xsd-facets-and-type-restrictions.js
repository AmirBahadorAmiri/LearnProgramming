(function () {
    const add = xmlGroup("18. XSD Facets and Type Restrictions");

    add(319,
        "What are Facets?",
        "What are Facets?: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["What are Facets?: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "What are Facets?: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- What are Facets? -->\n<xs:simpleType name=\"ShortName\">\n  <xs:restriction base=\"xs:string\">\n    <xs:minLength value=\"3\" />\n    <xs:maxLength value=\"20\" />\n  </xs:restriction>\n</xs:simpleType>",
        "ShortName allows 3 to 20 characters",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «What are Facets?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(320,
        "restriction Element",
        "restriction Element: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["restriction Element: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "restriction Element: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- restriction Element -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:minLength value=\"2\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: XML",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «restriction Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(321,
        "length Facet",
        "length Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["length Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "length Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- length Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:length value=\"5\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: Hello",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «length Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(322,
        "minLength Facet",
        "minLength Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["minLength Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "minLength Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- minLength Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:minLength value=\"3\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: abc",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «minLength Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(323,
        "maxLength Facet",
        "maxLength Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["maxLength Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "maxLength Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- maxLength Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:maxLength value=\"5\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: Hello",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «maxLength Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(324,
        "pattern Facet",
        "pattern Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["pattern Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "pattern Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- pattern Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:pattern value=\"[A-Z]{3}\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: ABC",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «pattern Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(325,
        "enumeration Facet",
        "enumeration Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["enumeration Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "enumeration Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- enumeration Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:enumeration value=\"red\" />\n      <xs:enumeration value=\"green\" />\n      <xs:enumeration value=\"blue\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: green",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «enumeration Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(326,
        "whiteSpace Facet",
        "whiteSpace Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["whiteSpace Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "whiteSpace Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- whiteSpace Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:whiteSpace value=\"collapse\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value:   a   b  becomes a b",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «whiteSpace Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(327,
        "minInclusive Facet",
        "minInclusive Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["minInclusive Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "minInclusive Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- minInclusive Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:minInclusive value=\"1\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 1",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «minInclusive Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(328,
        "maxInclusive Facet",
        "maxInclusive Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["maxInclusive Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "maxInclusive Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- maxInclusive Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:maxInclusive value=\"100\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 100",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «maxInclusive Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(329,
        "minExclusive Facet",
        "minExclusive Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["minExclusive Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "minExclusive Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- minExclusive Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:minExclusive value=\"0\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 1",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «minExclusive Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(330,
        "maxExclusive Facet",
        "maxExclusive Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["maxExclusive Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "maxExclusive Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- maxExclusive Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:maxExclusive value=\"100\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 99",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «maxExclusive Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(331,
        "totalDigits Facet",
        "totalDigits Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["totalDigits Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "totalDigits Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- totalDigits Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:totalDigits value=\"5\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 123.45",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «totalDigits Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(332,
        "fractionDigits Facet",
        "fractionDigits Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["fractionDigits Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "fractionDigits Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- fractionDigits Facet -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:fractionDigits value=\"2\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 12.34",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «fractionDigits Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(333,
        "Explicit Timezone Facet",
        "Explicit Timezone Facet: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["Explicit Timezone Facet: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "Explicit Timezone Facet: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Explicit Timezone Facet -->\n<xs:simpleType name=\"DateTimeWithZone\">\n  <xs:restriction base=\"xs:dateTime\">\n    <xs:explicitTimezone value=\"required\" />\n  </xs:restriction>\n</xs:simpleType>",
        "Sample value: 2026-12-31T10:30:00Z",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «Explicit Timezone Facet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(334,
        "Assertions on Simple Types",
        "Assertions on Simple Types: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["Assertions on Simple Types: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "Assertions on Simple Types: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Assertions on Simple Types -->\n<xs:simpleType name=\"EvenNumber\">\n  <xs:restriction base=\"xs:integer\">\n    <xs:assertion test=\"$value mod 2 = 0\" />\n  </xs:restriction>\n</xs:simpleType>",
        "Sample value: 4 passes the even assertion",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «Assertions on Simple Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(335,
        "Deriving Simple Types by Restriction",
        "Deriving Simple Types by Restriction: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["Deriving Simple Types by Restriction: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "Deriving Simple Types by Restriction: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Deriving Simple Types by Restriction -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Limited\">\n    <xs:restriction base=\"xs:string\">\n      <xs:pattern value=\"[0-9]{4}\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Sample value: 2026",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «Deriving Simple Types by Restriction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(336,
        "Deriving List Types",
        "Deriving List Types: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["Deriving List Types: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "Deriving List Types: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Deriving List Types -->\n<xs:simpleType name=\"IntList\">\n  <xs:list itemType=\"xs:integer\" />\n</xs:simpleType>",
        "Sample value: 1 2 3",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «Deriving List Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(337,
        "Deriving Union Types",
        "Deriving Union Types: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["Deriving Union Types: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "Deriving Union Types: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Deriving Union Types -->\n<xs:simpleType name=\"IntOrBool\">\n  <xs:union memberTypes=\"xs:integer xs:boolean\" />\n</xs:simpleType>",
        "Sample values: 42 or true",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «Deriving Union Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(338,
        "Simple Type Validation",
        "Simple Type Validation: Facetها در XSD دامنه، طول، الگو و ترتیب مقادیر نوع‌های ساده را محدود می‌کنند.",
        ["Simple Type Validation: restriction نوع پایه را محدود می‌کند و facetهایی مانند length، minLength، maxLength، pattern، enumeration و min/maxInclusive دامنه را تعیین می‌کنند.", "Simple Type Validation: whiteSpace نرمال‌سازی متن، totalDigits و fractionDigits دقت اعداد و explicitTimezone منطقهٔ زمانی را کنترل می‌کنند؛ XSD 1.1 assertion نیز پشتیبانی می‌کند.", "این درس بخشی از «18. XSD Facets and Type Restrictions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Simple Type Validation -->\n<value>123</value>\n<!-- Valid when element value is restricted to xs:integer -->",
        "123 is valid as xs:integer",
        "پیام‌ها و الگوها را ساده نگه دار و محدودیت‌های ترکیبی را با تست‌های مثبت و منفی بررسی کن. (تمرین «Simple Type Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
