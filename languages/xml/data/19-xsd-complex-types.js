(function () {
    const add = xmlGroup("19. XSD Complex Types");

    add(339,
        "Complex Type Definitions",
        "Complex Type Definitions: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Complex Type Definitions: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Complex Type Definitions: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:complexType name=\"BookType\">\n    <xs:sequence>\n      <xs:element name=\"title\" type=\"xs:string\" />\n      <xs:element name=\"author\" type=\"xs:string\" />\n    </xs:sequence>\n  </xs:complexType>\n</xs:schema>",
        "BookType contains title then author",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Complex Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(340,
        "complexType Element",
        "complexType Element: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["complexType Element: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "complexType Element: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:complexType name=\"BookType\">\n    <xs:sequence>\n      <xs:element name=\"title\" type=\"xs:string\" />\n      <xs:element name=\"author\" type=\"xs:string\" />\n    </xs:sequence>\n  </xs:complexType>\n</xs:schema>",
        "BookType contains title then author",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «complexType Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(341,
        "sequence Element",
        "sequence Element: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["sequence Element: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "sequence Element: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"BookType\">\n  <xs:sequence>\n    <xs:element name=\"title\" type=\"xs:string\" />\n    <xs:element name=\"year\" type=\"xs:gYear\" />\n  </xs:sequence>\n</xs:complexType>",
        "title must come before year",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «sequence Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(342,
        "choice Element",
        "choice Element: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["choice Element: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "choice Element: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"ContactType\">\n  <xs:choice>\n    <xs:element name=\"email\" type=\"xs:string\" />\n    <xs:element name=\"phone\" type=\"xs:string\" />\n  </xs:choice>\n</xs:complexType>",
        "Exactly one of email or phone",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «choice Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(343,
        "all Element",
        "all Element: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["all Element: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "all Element: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"PersonType\">\n  <xs:all>\n    <xs:element name=\"name\" type=\"xs:string\" />\n    <xs:element name=\"age\" type=\"xs:int\" />\n  </xs:all>\n</xs:complexType>",
        "name and age can appear in any order",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «all Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(344,
        "Nested Elements",
        "Nested Elements: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Nested Elements: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Nested Elements: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"OrderType\">\n  <xs:sequence>\n    <xs:element name=\"customer\">\n      <xs:complexType>\n        <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n      </xs:complexType>\n    </xs:element>\n  </xs:sequence>\n</xs:complexType>",
        "customer has nested name child",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Nested Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(345,
        "Attributes in Complex Types",
        "Attributes in Complex Types: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Attributes in Complex Types: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Attributes in Complex Types: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"BookType\">\n  <xs:sequence><xs:element name=\"title\" type=\"xs:string\" /></xs:sequence>\n  <xs:attribute name=\"id\" type=\"xs:ID\" use=\"required\" />\n</xs:complexType>",
        "BookType requires attribute id",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Attributes in Complex Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(346,
        "attribute Element",
        "attribute Element: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["attribute Element: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "attribute Element: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"BookType\">\n  <xs:sequence><xs:element name=\"title\" type=\"xs:string\" /></xs:sequence>\n  <xs:attribute name=\"id\" type=\"xs:ID\" use=\"required\" />\n</xs:complexType>",
        "BookType requires attribute id",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «attribute Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(347,
        "attributeGroup Element",
        "attributeGroup Element: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["attributeGroup Element: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "attributeGroup Element: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:attributeGroup name=\"CommonAttrs\">\n  <xs:attribute name=\"id\" type=\"xs:ID\" use=\"required\" />\n  <xs:attribute name=\"lang\" type=\"xs:language\" />\n</xs:attributeGroup>\n<xs:complexType name=\"NoteType\">\n  <xs:attributeGroup ref=\"CommonAttrs\" />\n</xs:complexType>",
        "NoteType reuses CommonAttrs group",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «attributeGroup Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(348,
        "attribute References",
        "attribute References: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["attribute References: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "attribute References: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:attributeGroup name=\"CommonAttrs\">\n  <xs:attribute name=\"id\" type=\"xs:ID\" use=\"required\" />\n  <xs:attribute name=\"lang\" type=\"xs:language\" />\n</xs:attributeGroup>\n<xs:complexType name=\"NoteType\">\n  <xs:attributeGroup ref=\"CommonAttrs\" />\n</xs:complexType>",
        "NoteType reuses CommonAttrs group",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «attribute References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(349,
        "Simple Content",
        "Simple Content: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Simple Content: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Simple Content: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"PriceType\">\n  <xs:simpleContent>\n    <xs:extension base=\"xs:decimal\">\n      <xs:attribute name=\"currency\" type=\"xs:string\" use=\"required\" />\n    </xs:extension>\n  </xs:simpleContent>\n</xs:complexType>",
        "PriceType has decimal text plus currency attribute",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Simple Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(350,
        "Complex Content",
        "Complex Content: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Complex Content: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Complex Content: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"BaseType\">\n  <xs:sequence><xs:element name=\"id\" type=\"xs:int\" /></xs:sequence>\n</xs:complexType>\n<xs:complexType name=\"ChildType\">\n  <xs:complexContent>\n    <xs:extension base=\"BaseType\">\n      <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n    </xs:extension>\n  </xs:complexContent>\n</xs:complexType>",
        "ChildType extends BaseType",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Complex Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(351,
        "Mixed Content",
        "Mixed Content: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Mixed Content: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Mixed Content: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"ParagraphType\" mixed=\"true\">\n  <xs:sequence>\n    <xs:element name=\"em\" type=\"xs:string\" minOccurs=\"0\" maxOccurs=\"unbounded\" />\n  </xs:sequence>\n</xs:complexType>",
        "Paragraph may mix text and em elements",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Mixed Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(352,
        "Empty Complex Types",
        "Empty Complex Types: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Empty Complex Types: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Empty Complex Types: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"EmptyType\" />",
        "EmptyType allows no content",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Empty Complex Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(353,
        "Element-Only Content",
        "Element-Only Content: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Element-Only Content: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Element-Only Content: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"ListType\">\n  <xs:sequence>\n    <xs:element name=\"item\" type=\"xs:string\" maxOccurs=\"unbounded\" />\n  </xs:sequence>\n</xs:complexType>",
        "ListType contains only item elements",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Element-Only Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(354,
        "Text-Only Content",
        "Text-Only Content: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Text-Only Content: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Text-Only Content: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"TextType\">\n  <xs:simpleContent>\n    <xs:extension base=\"xs:string\" />\n  </xs:simpleContent>\n</xs:complexType>",
        "TextType contains only text",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Text-Only Content» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(355,
        "Complex Type Extension",
        "Complex Type Extension: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Complex Type Extension: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Complex Type Extension: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"NamedType\">\n  <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n</xs:complexType>\n<xs:complexType name=\"RestrictedName\">\n  <xs:complexContent>\n    <xs:restriction base=\"NamedType\">\n      <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n    </xs:restriction>\n  </xs:complexContent>\n</xs:complexType>",
        "RestrictedName restricts NamedType",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Complex Type Extension» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(356,
        "Complex Type Restriction",
        "Complex Type Restriction: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Complex Type Restriction: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Complex Type Restriction: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"NamedType\">\n  <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n</xs:complexType>\n<xs:complexType name=\"RestrictedName\">\n  <xs:complexContent>\n    <xs:restriction base=\"NamedType\">\n      <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n    </xs:restriction>\n  </xs:complexContent>\n</xs:complexType>",
        "RestrictedName restricts NamedType",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Complex Type Restriction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(357,
        "Abstract Complex Types",
        "Abstract Complex Types: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Abstract Complex Types: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Abstract Complex Types: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:complexType name=\"AbstractBase\" abstract=\"true\">\n  <xs:sequence><xs:element name=\"id\" type=\"xs:int\" /></xs:sequence>\n</xs:complexType>\n<xs:complexType name=\"ConcreteType\">\n  <xs:complexContent>\n    <xs:extension base=\"AbstractBase\">\n      <xs:sequence><xs:element name=\"name\" type=\"xs:string\" /></xs:sequence>\n    </xs:extension>\n  </xs:complexContent>\n</xs:complexType>",
        "AbstractBase cannot be used directly; ConcreteType extends it",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Abstract Complex Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(358,
        "Anonymous Complex Types",
        "Anonymous Complex Types: نوع‌های پیچیده (Complex Types) در XSD عناصری با فرزند، ویژگی یا محتوای مختلط را تعریف می‌کنند.",
        ["Anonymous Complex Types: complexType می‌تواند sequence، choice یا all داشته باشد و با attribute و attributeGroup ویژگی‌ها را اضافه می‌کند.", "Anonymous Complex Types: simpleContent برای متن با ویژگی، complexContent برای گسترش/محدودسازی نوع پیچیده و mixed برای محتوای ترکیبی استفاده می‌شود.", "این درس بخشی از «19. XSD Complex Types» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:element name=\"note\">\n  <xs:complexType>\n    <xs:sequence><xs:element name=\"text\" type=\"xs:string\" /></xs:sequence>\n  </xs:complexType>\n</xs:element>",
        "note uses an inline anonymous complexType",
        "محتوای نوع پیچیده را با sequence/choice دقیق بیان کن و برای عناصر بدون فرزند از complexType خالی یا نوع ساده استفاده کن. (تمرین «Anonymous Complex Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
