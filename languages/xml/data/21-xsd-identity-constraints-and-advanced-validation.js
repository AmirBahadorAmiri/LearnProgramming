(function () {
    const add = xmlGroup("21. XSD Identity Constraints and Advanced Validation");

    add(380,
        "identity Constraint Overview",
        "identity Constraint Overview: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["identity Constraint Overview: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "identity Constraint Overview: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"library\">\n  <xs:complexType>\n    <xs:sequence><xs:element name=\"book\" maxOccurs=\"unbounded\">\n      <xs:complexType><xs:attribute name=\"id\" type=\"xs:string\" /></xs:complexType>\n    </xs:element></xs:sequence>\n  </xs:complexType>\n  <xs:unique name=\"bookKey\">\n    <xs:selector xpath=\"book\" />\n    <xs:field xpath=\"@id\" />\n  </xs:unique>\n</xs:element>",
        "bookKey enforces unique book @id values",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «identity Constraint Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(381,
        "unique Element",
        "unique Element: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["unique Element: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "unique Element: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:unique name=\"uniqueEmail\">\n  <xs:selector xpath=\"user\" />\n  <xs:field xpath=\"email\" />\n</xs:unique>",
        "uniqueEmail requires distinct email values",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «unique Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(382,
        "key Element",
        "key Element: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["key Element: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "key Element: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:key name=\"bookKey\">\n  <xs:selector xpath=\"book\" />\n  <xs:field xpath=\"@id\" />\n</xs:key>",
        "bookKey requires @id and makes it unique",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «key Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(383,
        "keyref Element",
        "keyref Element: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["keyref Element: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "keyref Element: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:keyref name=\"loanRef\" refer=\"bookKey\">\n  <xs:selector xpath=\"loan\" />\n  <xs:field xpath=\"@book\" />\n</xs:keyref>",
        "loanRef must match a bookKey value",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «keyref Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(384,
        "Selector XPath",
        "Selector XPath: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Selector XPath: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Selector XPath: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:selector xpath=\"book\" />",
        "Selects every book child element",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Selector XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(385,
        "Field XPath",
        "Field XPath: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Field XPath: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Field XPath: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:field xpath=\"@id\" />",
        "Selects the id attribute of each selected book",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Field XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(386,
        "Key and Reference Validation",
        "Key and Reference Validation: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Key and Reference Validation: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Key and Reference Validation: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<library>\n  <book id=\"b1\">XML</book>\n  <loan book=\"b1\" />\n  <!-- loan book=\"missing\" would violate keyref -->\n</library>",
        "loan book b1 resolves to book b1",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Key and Reference Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(387,
        "Type Derivation",
        "Type Derivation: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Type Derivation: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Type Derivation: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"BaseType\">\n  <xs:sequence><xs:element name=\"id\" type=\"xs:int\" /></xs:sequence>\n</xs:complexType>\n<xs:complexType name=\"ExtendedType\">\n  <xs:complexContent>\n    <xs:extension base=\"BaseType\">\n      <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n    </xs:extension>\n  </xs:complexContent>\n</xs:complexType>",
        "ExtendedType derives from BaseType by extension",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Type Derivation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(388,
        "Type Substitution",
        "Type Substitution: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Type Substitution: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Type Substitution: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"vehicle\" type=\"xs:string\" />\n<!-- xsi:type can select a derived type when allowed -->\n<vehicle xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"xs:string\">Car</vehicle>",
        "xsi:type selects the string type explicitly",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Type Substitution» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(389,
        "Type Alternatives",
        "Type Alternatives: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Type Alternatives: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Type Alternatives: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"value\">\n  <xs:alternative test=\"@kind = 'int'\" type=\"xs:int\" />\n  <xs:alternative test=\"@kind = 'text'\" type=\"xs:string\" />\n</xs:element>",
        "XSD 1.1 type alternative chooses int or string by @kind",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Type Alternatives» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(390,
        "Assertions in XSD 1.1",
        "Assertions in XSD 1.1: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Assertions in XSD 1.1: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Assertions in XSD 1.1: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"DateRange\">\n  <xs:sequence>\n    <xs:element name=\"start\" type=\"xs:date\" />\n    <xs:element name=\"end\" type=\"xs:date\" />\n  </xs:sequence>\n  <xs:assert test=\"start le end\" />\n</xs:complexType>",
        "Assertion requires start <= end",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Assertions in XSD 1.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(391,
        "Schema Components and Component Design",
        "Schema Components and Component Design: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Schema Components and Component Design: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Schema Components and Component Design: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n  <xs:simpleType name=\"Code\"><xs:restriction base=\"xs:string\"><xs:length value=\"3\" /></xs:restriction></xs:simpleType>\n  <xs:complexType name=\"NoteType\"><xs:simpleContent><xs:extension base=\"xs:string\" /></xs:simpleContent></xs:complexType>\n</xs:schema>",
        "Elements, simple types and complex types are schema components",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Schema Components and Component Design» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(392,
        "Schema Documentation with annotation",
        "Schema Documentation with annotation: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Schema Documentation with annotation: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Schema Documentation with annotation: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:annotation>\n  <xs:documentation>Human-readable description</xs:documentation>\n  <xs:appinfo>Machine-readable note</xs:appinfo>\n</xs:annotation>",
        "annotation holds documentation and appinfo",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Schema Documentation with annotation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(393,
        "appinfo and documentation",
        "appinfo and documentation: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["appinfo and documentation: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "appinfo and documentation: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:annotation>\n  <xs:documentation>Human-readable description</xs:documentation>\n  <xs:appinfo>Machine-readable note</xs:appinfo>\n</xs:annotation>",
        "annotation holds documentation and appinfo",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «appinfo and documentation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(394,
        "include Schema Documents",
        "include Schema Documents: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["include Schema Documents: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "include Schema Documents: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" targetNamespace=\"urn:main\">\n  <xs:include schemaLocation=\"common.xsd\" />\n  <xs:import namespace=\"urn:other\" schemaLocation=\"other.xsd\" />\n</xs:schema>",
        "include reuses same namespace; import brings urn:other",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «include Schema Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(395,
        "import External Namespaces",
        "import External Namespaces: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["import External Namespaces: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "import External Namespaces: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" targetNamespace=\"urn:main\">\n  <xs:include schemaLocation=\"common.xsd\" />\n  <xs:import namespace=\"urn:other\" schemaLocation=\"other.xsd\" />\n</xs:schema>",
        "include reuses same namespace; import brings urn:other",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «import External Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(396,
        "redefine and override",
        "redefine and override: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["redefine and override: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "redefine and override: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:redefine schemaLocation=\"base.xsd\">\n  <xs:simpleType name=\"Code\">\n    <xs:restriction base=\"Code\"><xs:pattern value=\"[A-Z]{4}\" /></xs:restriction>\n  </xs:simpleType>\n</xs:redefine>",
        "redefine narrows Code from base.xsd",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «redefine and override» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(397,
        "Schema Versioning",
        "Schema Versioning: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Schema Versioning: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Schema Versioning: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" version=\"1.0\">\n  <xs:include schemaLocation=\"common.xsd\" />\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Versioned schema composed from common.xsd",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Schema Versioning» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(398,
        "Schema Composition",
        "Schema Composition: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Schema Composition: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Schema Composition: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" version=\"1.0\">\n  <xs:include schemaLocation=\"common.xsd\" />\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Versioned schema composed from common.xsd",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Schema Composition» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(399,
        "Schema Design Best Practices",
        "Schema Design Best Practices: XSD با قیدهای هویتی، نوع‌های مشتق و assertionها اعتبارسنجی پیشرفتهٔ داده را ممکن می‌کند.",
        ["Schema Design Best Practices: unique، key و keyref یکتایی و ارجاع بین عناصر را با selector و field XPath تعریف می‌کنند.", "Schema Design Best Practices: Type derivation، type substitution، type alternatives و assertions در XSD 1.1 کنترل نوع و منطق را گسترش می‌دهند و annotation/include/import/redefine اسکیما را مستند و مرکب می‌کنند.", "این درس بخشی از «21. XSD Identity Constraints and Advanced Validation» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" version=\"1.0\">\n  <xs:include schemaLocation=\"common.xsd\" />\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Versioned schema composed from common.xsd",
        "قیدهای هویتی را روی عنصر ریشه یا عنصر دارای scope مناسب تعریف کن و برای هر key یک keyref متناظر در صورت نیاز بساز. (تمرین «Schema Design Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
