(function () {
    const add = xmlGroup("41. XML in Web Browsers and JavaScript");

    add(774,
        "XML in Web Applications",
        "XML in Web Applications: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["XML in Web Applications: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "XML in Web Applications: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<books>\n  <book id=\"b1\"><title>XML Guide</title></book>\n</books>",
        "Browser can parse the XML document into a DOM tree",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «XML in Web Applications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(775,
        "Displaying XML in Browsers",
        "Displaying XML in Browsers: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Displaying XML in Browsers: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Displaying XML in Browsers: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml-stylesheet type=\"text/xsl\" href=\"style.xsl\"?>\n<catalog><book><title>XML Guide</title></book></catalog>",
        "Browser renders the XML using style.xsl",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Displaying XML in Browsers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(776,
        "Browser XML Support",
        "Browser XML Support: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Browser XML Support: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Browser XML Support: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<books>\n  <book id=\"b1\"><title>XML Guide</title></book>\n</books>",
        "Browser can parse the XML document into a DOM tree",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Browser XML Support» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(777,
        "XML Stylesheet Association",
        "XML Stylesheet Association: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["XML Stylesheet Association: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "XML Stylesheet Association: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link rel=\"stylesheet\" type=\"text/xsl\" href=\"style.xsl\" />",
        "Associates an XSLT stylesheet with the document",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «XML Stylesheet Association» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "html");

    add(778,
        "XML Processing in JavaScript",
        "XML Processing in JavaScript: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["XML Processing in JavaScript: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "XML Processing in JavaScript: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xml = '<note><message>Hello</message></note>';\nconst doc = new DOMParser().parseFromString(xml, 'application/xml');\nconsole.log(doc.documentElement.nodeName);",
        "note",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «XML Processing in JavaScript» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(779,
        "DOMParser",
        "DOMParser: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["DOMParser: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "DOMParser: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<books><book>XML</book></books>', 'application/xml');\nconsole.log(doc.getElementsByTagName('book')[0].textContent);",
        "XML",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «DOMParser» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(780,
        "Parsing XML from Strings",
        "Parsing XML from Strings: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Parsing XML from Strings: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Parsing XML from Strings: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<books><book>XML</book></books>', 'application/xml');\nconsole.log(doc.getElementsByTagName('book')[0].textContent);",
        "XML",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Parsing XML from Strings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(781,
        "XMLSerializer",
        "XMLSerializer: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["XMLSerializer: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "XMLSerializer: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hi</note>', 'application/xml');\nconst xml = new XMLSerializer().serializeToString(doc);\nconsole.log(xml);",
        "<note>Hi</note>",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «XMLSerializer» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(782,
        "Serializing XML Documents",
        "Serializing XML Documents: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Serializing XML Documents: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Serializing XML Documents: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hi</note>', 'application/xml');\nconst xml = new XMLSerializer().serializeToString(doc);\nconsole.log(xml);",
        "<note>Hi</note>",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Serializing XML Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(783,
        "XMLHttpRequest",
        "XMLHttpRequest: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["XMLHttpRequest: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "XMLHttpRequest: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml');\nxhr.onload = () => {\n  console.log(xhr.status, xhr.responseXML.documentElement.nodeName);\n};\nxhr.send();",
        "200 books",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «XMLHttpRequest» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(784,
        "responseXML",
        "responseXML: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["responseXML: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "responseXML: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml');\nxhr.onload = () => {\n  console.log(xhr.status, xhr.responseXML.documentElement.nodeName);\n};\nxhr.send();",
        "200 books",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «responseXML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(785,
        "responseText",
        "responseText: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["responseText: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "responseText: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml');\nxhr.onload = () => {\n  console.log(xhr.status, xhr.responseXML.documentElement.nodeName);\n};\nxhr.send();",
        "200 books",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «responseText» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(786,
        "Fetch API and XML Responses",
        "Fetch API and XML Responses: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Fetch API and XML Responses: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Fetch API and XML Responses: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('books.xml')\n  .then(response => response.text())\n  .then(text => new DOMParser().parseFromString(text, 'application/xml'))\n  .then(doc => console.log(doc.documentElement.nodeName));",
        "books",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Fetch API and XML Responses» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(787,
        "Parsing XML with fetch()",
        "Parsing XML with fetch(): مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Parsing XML with fetch(): DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Parsing XML with fetch(): خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('books.xml')\n  .then(response => response.text())\n  .then(text => new DOMParser().parseFromString(text, 'application/xml'))\n  .then(doc => console.log(doc.documentElement.nodeName));",
        "books",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Parsing XML with fetch()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(788,
        "Namespace-Aware Browser DOM",
        "Namespace-Aware Browser DOM: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Namespace-Aware Browser DOM: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Namespace-Aware Browser DOM: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<x:note xmlns:x=\"urn:notes\">Hi</x:note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.namespaceURI, el.localName);",
        "urn:notes note",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Namespace-Aware Browser DOM» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(789,
        "Handling XML Parse Errors",
        "Handling XML Parse Errors: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Handling XML Parse Errors: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Handling XML Parse Errors: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><unclosed></note>', 'application/xml');\nconst err = doc.querySelector('parsererror');\nconsole.log(err ? 'invalid XML' : 'valid XML');",
        "invalid XML",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Handling XML Parse Errors» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(790,
        "Displaying XML Data in HTML",
        "Displaying XML Data in HTML: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Displaying XML Data in HTML: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Displaying XML Data in HTML: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<books><book>XML</book></books>', 'application/xml');\nconst title = doc.querySelector('book').textContent;\ndocument.getElementById('out').textContent = title;",
        "HTML element displays: XML",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Displaying XML Data in HTML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(791,
        "Browser Security Considerations",
        "Browser Security Considerations: مرورگرها XML را با DOMParser، XMLSerializer، Fetch و DOM namespace-aware پردازش می‌کنند و می‌توانند آن را با XSLT نمایش دهند.",
        ["Browser Security Considerations: DOMParser رشتهٔ XML را به DOM و XMLSerializer درخت را به متن تبدیل می‌کند؛ responseXML در XHR و fetch پاسخ XML را در اختیار می‌گذارد.", "Browser Security Considerations: خطاهای parse باید با parsererror بررسی شوند و نمایش XML در HTML نیاز به تبدیل یا استایل XSLT دارد؛ ورودی نامعتبر نیز باید امن پردازش شود.", "این درس بخشی از «41. XML in Web Browsers and JavaScript» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString(xmlText, 'application/xml');\nif (!doc.querySelector('parsererror')) {\n  // Render extracted text with textContent, not innerHTML\n}",
        "Parse untrusted XML as data and render text safely",
        "برای XML دریافتی از شبکه، contentType و parsererror را بررسی کن و هرگز HTML حاصل از XSLT نامعتبر را بدون escape در صفحه قرار نده. (تمرین «Browser Security Considerations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
