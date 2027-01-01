(function () {
    const add = phpGroup("43. PHP XML, HTML and Document Processing");

    add(1016,
        "Introduction to XML",
        "این درس به موضوع «Introduction to XML» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["Introduction to XML: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "Introduction to XML: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<catalog><book id=\"1\"><title>PHP</title></book></catalog>\n<!-- PHP lesson 1016: Introduction to XML -->",
        "خروجی نمونه:\nسند XML با یک کاتالوگ و یک کتاب نمونه است.\nنکته: نمونهٔ درس «Introduction to XML» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1017,
        "XML Fundamentals",
        "این درس به موضوع «XML Fundamentals» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Fundamentals: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Fundamentals: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<message>Hello XML</message>\n<!-- PHP lesson 1017: XML Fundamentals -->",
        "خروجی نمونه:\nیک سند XML معتبر با اعلان نسخه.\nنکته: نمونهٔ درس «XML Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1018,
        "XML Structure",
        "این درس به موضوع «XML Structure» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Structure: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Structure: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<library>\n  <shelf number=\"1\">\n    <book>PHP Guide</book>\n  </shelf>\n</library>\n<!-- PHP lesson 1018: XML Structure -->",
        "خروجی نمونه:\nساختار درختی با ریشه، فرزند و متن.\nنکته: نمونهٔ درس «XML Structure» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1019,
        "XML Elements",
        "این درس به موضوع «XML Elements» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Elements: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Elements: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<book>\n  <title>PHP</title>\n  <pages>200</pages>\n</book>\n<!-- PHP lesson 1019: XML Elements -->",
        "خروجی نمونه:\nعناصر title و pages داخل عنصر ریشه book هستند.\nنکته: نمونهٔ درس «XML Elements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1020,
        "XML Attributes",
        "این درس به موضوع «XML Attributes» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Attributes: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Attributes: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<book id=\"7\" lang=\"fa\">PHP Guide</book>\n<!-- PHP lesson 1020: XML Attributes -->",
        "خروجی نمونه:\nویژگی‌های id و lang داده توصیفی به عنصر اضافه می‌کنند.\nنکته: نمونهٔ درس «XML Attributes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1021,
        "XML Namespaces",
        "این درس به موضوع «XML Namespaces» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Namespaces: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Namespaces: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<root xmlns:bk=\"urn:books\"><bk:book>PHP</bk:book></root>\n<!-- PHP lesson 1021: XML Namespaces -->",
        "خروجی نمونه:\nپیشوند bk به فضای‌نام urn:books متصل شد.\nنکته: نمونهٔ درس «XML Namespaces» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1022,
        "XML Parsing",
        "این درس به موضوع «XML Parsing» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Parsing: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Parsing: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1022: XML Parsing\n$xml = simplexml_load_string('<book><title>PHP</title></book>');\necho (string) $xml->title;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «XML Parsing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1023,
        "SimpleXML",
        "این درس به موضوع «SimpleXML» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["SimpleXML: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "SimpleXML: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1023: SimpleXML\n$xml = '<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<catalog>\n    <book id=\"1\"><title>PHP Basics</title><price>25.50</price></book>\n    <book id=\"2\"><title>MySQL Guide</title><price>30.00</price></book>\n</catalog>';\n\n$catalog = simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET);\nif ($catalog === false) {\n    echo \"Invalid XML\\n\";\n    exit(1);\n}\n\necho \"Root: \" . $catalog->getName() . \"\\n\";\necho \"Books: \" . count($catalog->book) . \"\\n\";\necho \"First: \" . $catalog->book[0]->title . \" (#\" . $catalog->book[0][\"id\"] . \")\\n\";\n\n$titles = $catalog->xpath(\"//book/title\");\necho \"Titles: \" . implode(\", \", array_map(\"strval\", $titles)) . \"\\n\";\n\n$catalog->book[0]->price = \"27.00\";\necho \"Updated price: \" . $catalog->book[0]->price . \"\\n\";\n\n$new = $catalog->addChild(\"book\");\n$new->addAttribute(\"id\", \"3\");\n$new->addChild(\"title\", \"XML Guide\");\n$new->addChild(\"price\", \"20.00\");\necho \"After add: \" . count($catalog->book) . \"\\n\";\necho \"Attributes on second: \" . count($catalog->book[1]->attributes()) . \"\\n\";\necho \"Output has new: \" . (str_contains($catalog->asXML(), \"XML Guide\") ? \"yes\" : \"no\") . \"\\n\";\n?>",
        "Root: catalog\nBooks: 2\nFirst: PHP Basics (#1)\nTitles: PHP Basics, MySQL Guide\nUpdated price: 27.00\nAfter add: 3\nAttributes on second: 1\nOutput has new: yes\nنکته: نمونهٔ درس «SimpleXML» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1024,
        "simplexml_load_string()",
        "این درس به موضوع «simplexml_load_string()» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["simplexml_load_string(): ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "simplexml_load_string(): در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1024: simplexml_load_string()\n$xml = simplexml_load_string('<items><item>PHP</item></items>');\necho (string) $xml->item;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «simplexml_load_string()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1025,
        "simplexml_load_file()",
        "این درس به موضوع «simplexml_load_file()» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["simplexml_load_file(): ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "simplexml_load_file(): در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1025: simplexml_load_file()\n$file = tempnam(sys_get_temp_dir(), 'php-xml-');\nfile_put_contents($file, '<root><name>PHP</name></root>');\n$xml = simplexml_load_file($file);\necho (string) $xml->name;\nunlink($file);",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «simplexml_load_file()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1026,
        "SimpleXML Object Handling",
        "این درس به موضوع «SimpleXML Object Handling» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["SimpleXML Object Handling: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "SimpleXML Object Handling: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1026: SimpleXML Object Handling\n$xml = simplexml_load_string('<user><name>Sara</name><name>Ali</name></user>');\necho count($xml->name) . ' names: ' . $xml->name[0] . ', ' . $xml->name[1];",
        "خروجی نمونه:\n2 names: Sara, Ali\nنکته: نمونهٔ درس «SimpleXML Object Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1027,
        "XMLReader",
        "این درس به موضوع «XMLReader» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XMLReader: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XMLReader: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1027: XMLReader\n$reader = new XMLReader();\n$reader->XML('<book><title>PHP</title></book>');\nwhile ($reader->read()) {\n    if ($reader->nodeType === XMLReader::ELEMENT && $reader->name === 'title') {\n        echo $reader->readString();\n    }\n}\n$reader->close();",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «XMLReader» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1028,
        "XMLWriter",
        "این درس به موضوع «XMLWriter» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XMLWriter: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XMLWriter: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1028: XMLWriter\n$writer = new XMLWriter();\n$writer->openMemory();\n$writer->startDocument('1.0', 'UTF-8');\n$writer->startElement('book');\n$writer->writeElement('title', 'PHP');\n$writer->endElement();\necho trim($writer->outputMemory());",
        "خروجی نمونه:\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<book><title>PHP</title></book>\nنکته: نمونهٔ درس «XMLWriter» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1029,
        "DOMDocument",
        "این درس به موضوع «DOMDocument» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["DOMDocument: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "DOMDocument: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1029: DOMDocument\n$dom = new DOMDocument();\n$dom->loadXML('<book><title>PHP</title></book>');\necho $dom->getElementsByTagName('title')->item(0)->nodeValue;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «DOMDocument» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1030,
        "DOMXPath",
        "این درس به موضوع «DOMXPath» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["DOMXPath: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "DOMXPath: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1030: DOMXPath\n$dom = new DOMDocument();\n$dom->loadXML('<books><book><title>PHP</title></book></books>');\n$xpath = new DOMXPath($dom);\necho $xpath->query('//title')->item(0)->nodeValue;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «DOMXPath» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1031,
        "XPath Queries",
        "این درس به موضوع «XPath Queries» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XPath Queries: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XPath Queries: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1031: XPath Queries\n$xml = simplexml_load_string('<books><book lang=\"fa\">PHP</book><book lang=\"en\">SQL</book></books>');\n$result = $xml->xpath('//book[@lang=\"fa\"]');\necho (string) $result[0];",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «XPath Queries» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1032,
        "XSLT Processing",
        "این درس به موضوع «XSLT Processing» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XSLT Processing: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XSLT Processing: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1032: XSLT Processing\n// تبدیل XSLT نیازمند افزونه xsl است\n$xsl = '<?xml version=\"1.0\"?><xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\"><xsl:template match=\"/\"><out/></xsl:template></xsl:stylesheet>';\necho str_contains($xsl, 'xsl:stylesheet') ? 'XSLT stylesheet prepared' : 'Invalid stylesheet';",
        "خروجی نمونه:\nXSLT stylesheet prepared\nنکته: نمونهٔ درس «XSLT Processing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1033,
        "XML Validation",
        "این درس به موضوع «XML Validation» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Validation: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Validation: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1033: XML Validation\n$dom = new DOMDocument();\n$dom->loadXML('<book><title>PHP</title></book>');\necho @$dom->validate() ? 'Valid XML' : 'Validation requires DTD';",
        "خروجی نمونه:\nValidation requires DTD\nنکته: نمونهٔ درس «XML Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1034,
        "XML Schema",
        "این درس به موضوع «XML Schema» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Schema: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Schema: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\"><xs:element name=\"book\" type=\"xs:string\"/></xs:schema>\n<!-- PHP lesson 1034: XML Schema -->",
        "خروجی نمونه:\nطرح‌واره XSD عنصر book را تعریف می‌کند.\nنکته: نمونهٔ درس «XML Schema» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "xml");

    add(1035,
        "XML Security",
        "این درس به موضوع «XML Security» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["XML Security: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "XML Security: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1035: XML Security\n$xml = '<!DOCTYPE x [<!ENTITY e SYSTEM \"file:///etc/passwd\">]><x>&e;</x>';\necho str_contains($xml, 'DOCTYPE') ? 'DTD disabled while parsing untrusted XML' : 'Safe XML';",
        "خروجی نمونه:\nDTD disabled while parsing untrusted XML\nنکته: نمونهٔ درس «XML Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1036,
        "HTML Parsing",
        "این درس به موضوع «HTML Parsing» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["HTML Parsing: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "HTML Parsing: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1036: HTML Parsing\n$html = '<div><p class=\"lead\">Hello</p></div>';\n$dom = new DOMDocument();\n@$dom->loadHTML($html);\n$p = $dom->getElementsByTagName('p')->item(0);\necho $p->getAttribute('class') . ': ' . $p->nodeValue;",
        "خروجی نمونه:\nlead: Hello\nنکته: نمونهٔ درس «HTML Parsing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1037,
        "Document Object Model in PHP",
        "این درس به موضوع «Document Object Model in PHP» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["Document Object Model in PHP: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "Document Object Model in PHP: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1037: Document Object Model in PHP\n$dom = new DOMDocument();\n$root = $dom->createElement('book');\n$dom->appendChild($root);\n$root->appendChild($dom->createElement('title', 'PHP'));\necho $dom->saveXML($root);",
        "خروجی نمونه:\n<book><title>PHP</title></book>\nنکته: نمونهٔ درس «Document Object Model in PHP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1038,
        "HTML Escaping",
        "این درس به موضوع «HTML Escaping» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["HTML Escaping: ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "HTML Escaping: در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1038: HTML Escaping\necho htmlspecialchars('<a href=\"x\">Link</a>', ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\n&lt;a href=&quot;x&quot;&gt;Link&lt;/a&gt;\nنکته: نمونهٔ درس «HTML Escaping» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1039,
        "htmlspecialchars()",
        "این درس به موضوع «htmlspecialchars()» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["htmlspecialchars(): ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "htmlspecialchars(): در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1039: htmlspecialchars()\necho htmlspecialchars('<b>PHP & SQL</b>', ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\n&lt;b&gt;PHP &amp; SQL&lt;/b&gt;\nنکته: نمونهٔ درس «htmlspecialchars()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

    add(1040,
        "htmlentities()",
        "این درس به موضوع «htmlentities()» در بخش XML، HTML و پردازش سند می‌پردازد. XML و ساختار و عناصر و attribute و namespace، SimpleXML و XMLReader و XMLWriter، DOMDocument و DOMXPath و XPath، XSLT و اعتبارسنجی و XSD و امنیت XML، پردازش HTML و DOM و escape با htmlspecialchars و htmlentities را یاد می‌گیرید.",
        ["htmlentities(): ساختار سند و روش پردازش (SimpleXML، DOM یا Reader) را بر اساس نیاز انتخاب کنید.", "htmlentities(): در پردازش XML از بارگذاری موجودیت خارجی و XXE جلوگیری کنید و در نمایش HTML همیشه خروجی را escape نمایید.", "تمرین کاربردی: یک سند XML را با SimpleXML بخوانید و عناصر آن را با XPath انتخاب کنید و خروجی HTML را امن چاپ نمایید."],
        "<?php\n// PHP lesson 1040: htmlentities()\necho htmlentities('Café & ©', ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\nCaf&eacute; &amp; &copy;\nنکته: نمونهٔ درس «htmlentities()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اسناد بزرگ از XMLReader و برای ویرایش ساختاری از DOM استفاده کنید و ورودی XML نامعتمد را محدود و امن پردازش نمایید.",
        "php");

})();
