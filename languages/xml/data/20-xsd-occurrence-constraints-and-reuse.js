(function () {
    const add = xmlGroup("20. XSD Occurrence, Constraints and Reuse");

    add(359,
        "minOccurs",
        "minOccurs: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["minOccurs: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "minOccurs: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"note\" type=\"xs:string\" minOccurs=\"0\" />",
        "note is optional",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «minOccurs» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(360,
        "maxOccurs",
        "maxOccurs: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["maxOccurs: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "maxOccurs: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"item\" type=\"xs:string\" minOccurs=\"1\" maxOccurs=\"3\" />",
        "item can appear 1 to 3 times",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «maxOccurs» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(361,
        "unbounded Occurrences",
        "unbounded Occurrences: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["unbounded Occurrences: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "unbounded Occurrences: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"item\" type=\"xs:string\" maxOccurs=\"unbounded\" />",
        "item can repeat without a fixed upper limit",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «unbounded Occurrences» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(362,
        "Element Order Constraints",
        "Element Order Constraints: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Element Order Constraints: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Element Order Constraints: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:sequence>\n  <xs:element name=\"first\" type=\"xs:string\" />\n  <xs:element name=\"second\" type=\"xs:string\" />\n</xs:sequence>",
        "first must precede second",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Element Order Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(363,
        "Element Groups",
        "Element Groups: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Element Groups: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Element Groups: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:group name=\"NameGroup\">\n  <xs:sequence>\n    <xs:element name=\"firstName\" type=\"xs:string\" />\n    <xs:element name=\"lastName\" type=\"xs:string\" />\n  </xs:sequence>\n</xs:group>",
        "NameGroup groups firstName and lastName",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Element Groups» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(364,
        "group Element",
        "group Element: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["group Element: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "group Element: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"PersonType\">\n  <xs:sequence>\n    <xs:group ref=\"NameGroup\" />\n  </xs:sequence>\n</xs:complexType>",
        "PersonType includes the NameGroup reference",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «group Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(365,
        "attributeGroup Element",
        "attributeGroup Element: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["attributeGroup Element: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "attributeGroup Element: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:attributeGroup name=\"AuditAttrs\">\n  <xs:attribute name=\"createdBy\" type=\"xs:string\" />\n</xs:attributeGroup>\n<xs:complexType name=\"RecordType\">\n  <xs:attributeGroup ref=\"AuditAttrs\" />\n</xs:complexType>",
        "RecordType reuses AuditAttrs",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «attributeGroup Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(366,
        "Named Complex Types",
        "Named Complex Types: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Named Complex Types: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Named Complex Types: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:simpleType name=\"Code\">\n  <xs:restriction base=\"xs:string\"><xs:length value=\"3\" /></xs:restriction>\n</xs:simpleType>\n<xs:complexType name=\"RecordType\">\n  <xs:sequence><xs:element name=\"code\" type=\"Code\" /></xs:sequence>\n</xs:complexType>",
        "Named simple type Code used by named complex type RecordType",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Named Complex Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(367,
        "Named Simple Types",
        "Named Simple Types: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Named Simple Types: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Named Simple Types: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:simpleType name=\"Code\">\n  <xs:restriction base=\"xs:string\"><xs:length value=\"3\" /></xs:restriction>\n</xs:simpleType>\n<xs:complexType name=\"RecordType\">\n  <xs:sequence><xs:element name=\"code\" type=\"Code\" /></xs:sequence>\n</xs:complexType>",
        "Named simple type Code used by named complex type RecordType",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Named Simple Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(368,
        "Type References",
        "Type References: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Type References: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Type References: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"title\" type=\"xs:string\" />\n<xs:complexType name=\"BookType\">\n  <xs:sequence>\n    <xs:element ref=\"title\" minOccurs=\"0\" />\n  </xs:sequence>\n</xs:complexType>",
        "BookType references the global title element",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Type References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(369,
        "Element References",
        "Element References: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Element References: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Element References: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"title\" type=\"xs:string\" />\n<xs:complexType name=\"BookType\">\n  <xs:sequence>\n    <xs:element ref=\"title\" minOccurs=\"0\" />\n  </xs:sequence>\n</xs:complexType>",
        "BookType references the global title element",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Element References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(370,
        "ref Attribute",
        "ref Attribute: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["ref Attribute: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "ref Attribute: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"title\" type=\"xs:string\" />\n<xs:complexType name=\"BookType\">\n  <xs:sequence>\n    <xs:element ref=\"title\" minOccurs=\"0\" />\n  </xs:sequence>\n</xs:complexType>",
        "BookType references the global title element",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «ref Attribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(371,
        "default Attribute Values",
        "default Attribute Values: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["default Attribute Values: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "default Attribute Values: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:attribute name=\"lang\" type=\"xs:string\" default=\"en\" />\n<xs:attribute name=\"version\" type=\"xs:string\" fixed=\"1.0\" />",
        "lang defaults to en; version is fixed at 1.0",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «default Attribute Values» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(372,
        "fixed Attribute Values",
        "fixed Attribute Values: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["fixed Attribute Values: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "fixed Attribute Values: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:attribute name=\"lang\" type=\"xs:string\" default=\"en\" />\n<xs:attribute name=\"version\" type=\"xs:string\" fixed=\"1.0\" />",
        "lang defaults to en; version is fixed at 1.0",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «fixed Attribute Values» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(373,
        "nillable Elements",
        "nillable Elements: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["nillable Elements: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "nillable Elements: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"note\" type=\"xs:string\" nillable=\"true\" />",
        "Valid instance: <note xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:nil=\"true\"/>",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «nillable Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(374,
        "Substitution Groups",
        "Substitution Groups: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Substitution Groups: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Substitution Groups: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"vehicle\" type=\"xs:string\" abstract=\"true\" />\n<xs:element name=\"car\" type=\"xs:string\" substitutionGroup=\"vehicle\" />\n<xs:element name=\"bike\" type=\"xs:string\" substitutionGroup=\"vehicle\" />",
        "car and bike can substitute for abstract vehicle",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Substitution Groups» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(375,
        "Abstract Elements",
        "Abstract Elements: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Abstract Elements: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Abstract Elements: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"vehicle\" type=\"xs:string\" abstract=\"true\" />\n<xs:element name=\"car\" type=\"xs:string\" substitutionGroup=\"vehicle\" />\n<xs:element name=\"bike\" type=\"xs:string\" substitutionGroup=\"vehicle\" />",
        "car and bike can substitute for abstract vehicle",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Abstract Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(376,
        "Block and Final Constraints",
        "Block and Final Constraints: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Block and Final Constraints: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Block and Final Constraints: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"Base\" final=\"extension\">\n  <xs:sequence><xs:element name=\"id\" type=\"xs:int\" /></xs:sequence>\n</xs:complexType>",
        "Base cannot be extended because final=\"extension\"",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Block and Final Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(377,
        "Wildcard Elements with any",
        "Wildcard Elements with any: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Wildcard Elements with any: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Wildcard Elements with any: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"ExtensibleType\">\n  <xs:sequence>\n    <xs:any namespace=\"##other\" processContents=\"lax\" minOccurs=\"0\" />\n  </xs:sequence>\n</xs:complexType>",
        "ExtensibleType allows optional elements from other namespaces",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Wildcard Elements with any» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(378,
        "Wildcard Attributes with anyAttribute",
        "Wildcard Attributes with anyAttribute: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["Wildcard Attributes with anyAttribute: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "Wildcard Attributes with anyAttribute: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"OpenAttrs\">\n  <xs:anyAttribute namespace=\"##other\" processContents=\"lax\" />\n</xs:complexType>",
        "OpenAttrs allows attributes from other namespaces",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «Wildcard Attributes with anyAttribute» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(379,
        "openContent in XML Schema 1.1",
        "openContent in XML Schema 1.1: XSD با minOccurs/maxOccurs، group، ref، default/fixed، substitution group و wildcardها قواعد تکرار و ترکیب را کنترل می‌کند.",
        ["openContent in XML Schema 1.1: رخداد عناصر با minOccurs و maxOccurs تعیین می‌شود و unbounded تکرار نامحدود را مجاز می‌کند؛ ترتیب عناصر در sequence/choice/all معنا دارد.", "openContent in XML Schema 1.1: گروه‌ها و ارجاع‌ها تعریف‌ها را بازاستفاده می‌کنند و nillable، abstract، block/final و any/anyAttribute انعطاف و محدودیت ایجاد می‌کنند.", "این درس بخشی از «20. XSD Occurrence, Constraints and Reuse» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"OpenRecord\">\n  <xs:openContent mode=\"interleave\">\n    <xs:any namespace=\"##other\" processContents=\"lax\" />\n  </xs:openContent>\n  <xs:sequence><xs:element name=\"id\" type=\"xs:int\" /></xs:sequence>\n</xs:complexType>",
        "XSD 1.1 openContent allows interleaved foreign elements",
        "برای طرح‌های بزرگ از named type و group استفاده کن و wildcard را فقط با processContents مناسب و محدود باز کن. (تمرین «openContent in XML Schema 1.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
