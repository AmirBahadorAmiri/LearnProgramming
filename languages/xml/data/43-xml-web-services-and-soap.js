(function () {
    const add = xmlGroup("43. XML Web Services and SOAP");

    add(814,
        "XML Services Overview",
        "XML Services Overview: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["XML Services Overview: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "XML Services Overview: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<services>\n  <service name=\"BookService\" protocol=\"SOAP/HTTP\" />\n  <service name=\"CatalogFeed\" protocol=\"REST/XML\" />\n</services>",
        "BookService uses SOAP/HTTP; CatalogFeed exposes REST/XML",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «XML Services Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(815,
        "Web Services Concepts",
        "Web Services Concepts: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["Web Services Concepts: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "Web Services Concepts: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<services>\n  <service name=\"BookService\" protocol=\"SOAP/HTTP\" />\n  <service name=\"CatalogFeed\" protocol=\"REST/XML\" />\n</services>",
        "BookService uses SOAP/HTTP; CatalogFeed exposes REST/XML",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «Web Services Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(816,
        "SOAP Introduction",
        "SOAP Introduction: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Introduction: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Introduction: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- SOAP message = Envelope + optional Header + Body -->\n<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><soap:Body><ping>Hello</ping></soap:Body></soap:Envelope>",
        "SOAP messages travel one-way; request/response uses two messages",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(817,
        "SOAP Messaging Model",
        "SOAP Messaging Model: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Messaging Model: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Messaging Model: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- SOAP message = Envelope + optional Header + Body -->\n<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><soap:Body><ping>Hello</ping></soap:Body></soap:Envelope>",
        "SOAP messages travel one-way; request/response uses two messages",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Messaging Model» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(818,
        "SOAP Envelope",
        "SOAP Envelope: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Envelope: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Envelope: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\">\n  <soap:Body><getBook><id>b1</id></getBook></soap:Body>\n</soap:Envelope>",
        "Envelope is the required root of every SOAP message",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Envelope» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(819,
        "SOAP Header",
        "SOAP Header: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Header: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Header: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Header xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\">\n  <auth:token xmlns:auth=\"urn:auth\" soap:mustUnderstand=\"true\">abc123</auth:token>\n</soap:Header>",
        "Header token must be understood by the receiver",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Header» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(820,
        "SOAP Body",
        "SOAP Body: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Body: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Body: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Body xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\">\n  <getBook xmlns=\"urn:books\"><id>b1</id></getBook>\n</soap:Body>",
        "Body carries the getBook request",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Body» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(821,
        "SOAP Fault",
        "SOAP Fault: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Fault: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Fault: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Fault xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\">\n  <soap:Code><soap:Value>soap:Sender</soap:Value></soap:Code>\n  <soap:Reason><soap:Text xml:lang=\"en\">Book not found</soap:Text></soap:Reason>\n</soap:Fault>",
        "SOAP Fault: Book not found",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Fault» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(822,
        "SOAP 1.1 and SOAP 1.2",
        "SOAP 1.1 and SOAP 1.2: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP 1.1 and SOAP 1.2: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP 1.1 and SOAP 1.2: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- SOAP 1.1 namespace -->\n<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\" />\n<!-- SOAP 1.2 namespace -->\n<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\" />",
        "SOAP 1.1 and 1.2 use different envelope namespaces",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP 1.1 and SOAP 1.2» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(823,
        "SOAP over HTTP",
        "SOAP over HTTP: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP over HTTP: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP over HTTP: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "POST /books HTTP/1.1\nContent-Type: application/soap+xml; charset=utf-8\n\n<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><soap:Body><ping/></soap:Body></soap:Envelope>",
        "SOAP envelope sent as HTTP POST body",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP over HTTP» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "http");

    add(824,
        "SOAP Request and Response",
        "SOAP Request and Response: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Request and Response: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Request and Response: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Request -->\n<soap:Body xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><getBook><id>b1</id></getBook></soap:Body>\n<!-- Response -->\n<soap:Body xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><getBookResponse><title>XML Guide</title></getBookResponse></soap:Body>",
        "Response returns the book title",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Request and Response» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(825,
        "SOAP Headers and Processing",
        "SOAP Headers and Processing: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Headers and Processing: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Headers and Processing: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Header xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\">\n  <auth:token xmlns:auth=\"urn:auth\" soap:mustUnderstand=\"true\">abc123</auth:token>\n</soap:Header>",
        "Header token must be understood by the receiver",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Headers and Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(826,
        "SOAP Attachments",
        "SOAP Attachments: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Attachments: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Attachments: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- MTOM/XOP attachment example (conceptual) -->\n<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><soap:Body><include href=\"cid:cover.jpg\" xmlns=\"http://www.w3.org/2004/08/xop/include\" /></soap:Body></soap:Envelope>",
        "Binary cover.jpg is referenced as an attachment",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Attachments» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(827,
        "SOAP Encoding",
        "SOAP Encoding: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Encoding: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Encoding: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\" xmlns:enc=\"http://www.w3.org/2003/05/soap-encoding\">\n  <soap:Body><getBookResponse><return enc:itemType=\"xs:string\">XML Guide</return></getBookResponse></soap:Body>\n</soap:Envelope>",
        "Encoded response carries itemType metadata",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Encoding» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(828,
        "Document/Literal and RPC Styles",
        "Document/Literal and RPC Styles: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["Document/Literal and RPC Styles: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "Document/Literal and RPC Styles: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Document/literal (WS-I compliant) -->\n<soap:Body xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><getBook xmlns=\"urn:books\"><id>b1</id></getBook></soap:Body>",
        "Document/literal body directly contains the schema-defined getBook element",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «Document/Literal and RPC Styles» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(829,
        "Web Services Interoperability",
        "Web Services Interoperability: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["Web Services Interoperability: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "Web Services Interoperability: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<wsp:Policy xmlns:wsp=\"http://www.w3.org/ns/ws-policy\"><wsp:ExactlyOne><wsp:All><wsam:Addressing xmlns:wsam=\"http://www.w3.org/2007/05/addressing/metadata\" /></wsp:All></wsp:ExactlyOne></wsp:Policy>",
        "WS-Policy declares interoperable addressing requirement",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «Web Services Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(830,
        "SOAP Security Overview",
        "SOAP Security Overview: SOAP یک پروتکل پیام‌محور مبتنی بر XML برای وب‌سرویس‌ها است که پیام‌ها را در Envelope، Header و Body ساختار می‌دهد.",
        ["SOAP Security Overview: SOAP Envelope ریشهٔ پیام است، Header متادیتا و قابلیت‌های پردازشی را حمل می‌کند، Body محتوای اصلی و Fault خطا را نگه می‌دارد و معمولاً روی HTTP ارسال می‌شود.", "SOAP Security Overview: نسخه‌های 1.1 و 1.2 فضای نام و ساختار متفاوتی دارند؛ سبک document/literal رایج‌تر است و WS-Security امنیت پیام را تأمین می‌کند.", "این درس بخشی از «43. XML Web Services and SOAP» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\">\n  <soap:Header><wsse:Security xmlns:wsse=\"http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd\" /></soap:Header>\n  <soap:Body><getBook><id>b1</id></getBook></soap:Body>\n</soap:Envelope>",
        "WS-Security header adds message-level security",
        "برای امنیت، SOAP را فقط روی HTTPS و با اعتبارسنجی دقیق پیام و هدرها پردازش کن و ازresolve کردن DTD/موجودیت‌های خارجی خودداری کن. (تمرین «SOAP Security Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
