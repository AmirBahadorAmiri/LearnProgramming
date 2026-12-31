(function () {
    const add = xmlGroup("42. AJAX and XML Data Exchange");

    add(792,
        "What is AJAX?",
        "What is AJAX?: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["What is AJAX?: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "What is AJAX?: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "AJAX = Asynchronous JavaScript and XML\n<!-- XML payload returned by the server -->\n<books><book><title>XML Guide</title></book></books>",
        "Browser updates part of the page with XML data from the server",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «What is AJAX?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "text");

    add(793,
        "AJAX and XML",
        "AJAX and XML: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["AJAX and XML: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "AJAX and XML: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "AJAX = Asynchronous JavaScript and XML\n<!-- XML payload returned by the server -->\n<books><book><title>XML Guide</title></book></books>",
        "Browser updates part of the page with XML data from the server",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «AJAX and XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "text");

    add(794,
        "XMLHttpRequest Object",
        "XMLHttpRequest Object: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["XMLHttpRequest Object: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "XMLHttpRequest Object: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nconsole.log(typeof xhr.open);",
        "function",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «XMLHttpRequest Object» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(795,
        "Creating an XMLHttpRequest",
        "Creating an XMLHttpRequest: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Creating an XMLHttpRequest: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Creating an XMLHttpRequest: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nconsole.log(typeof xhr.open);",
        "function",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Creating an XMLHttpRequest» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(796,
        "Opening a Request",
        "Opening a Request: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Opening a Request: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Opening a Request: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml', true);",
        "GET books.xml asynchronously",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Opening a Request» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(797,
        "Sending a Request",
        "Sending a Request: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Sending a Request: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Sending a Request: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml');\nxhr.send();",
        "Request sent to the server",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Sending a Request» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(798,
        "HTTP Request Methods",
        "HTTP Request Methods: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["HTTP Request Methods: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "HTTP Request Methods: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('POST', '/api/books', true);\nxhr.setRequestHeader('Content-Type', 'application/xml');\nxhr.send('<book><title>XML</title></book>');",
        "POST sends XML to /api/books",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «HTTP Request Methods» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(799,
        "GET and POST",
        "GET and POST: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["GET and POST: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "GET and POST: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('POST', '/api/books', true);\nxhr.setRequestHeader('Content-Type', 'application/xml');\nxhr.send('<book><title>XML</title></book>');",
        "POST sends XML to /api/books",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «GET and POST» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(800,
        "Request Headers",
        "Request Headers: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Request Headers: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Request Headers: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xhr.setRequestHeader('Accept', 'application/xml');\nxhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');",
        "Accept and X-Requested-With headers set",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Request Headers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(801,
        "Asynchronous Requests",
        "Asynchronous Requests: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Asynchronous Requests: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Asynchronous Requests: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml', true);\nxhr.onload = () => console.log('loaded');\nxhr.send();",
        "loaded",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Asynchronous Requests» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(802,
        "Synchronous Request Considerations",
        "Synchronous Request Considerations: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Synchronous Request Considerations: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Synchronous Request Considerations: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Avoid on the main thread: blocks the UI until the response arrives\nconst xhr = new XMLHttpRequest();\nxhr.open('GET', 'books.xml', false);\nxhr.send();",
        "Synchronous request blocks page rendering",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Synchronous Request Considerations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(803,
        "Handling onload and onreadystatechange",
        "Handling onload and onreadystatechange: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Handling onload and onreadystatechange: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Handling onload and onreadystatechange: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) console.log('done');\n};",
        "done",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Handling onload and onreadystatechange» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(804,
        "readyState",
        "readyState: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["readyState: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "readyState: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// 0 UNSENT, 1 OPENED, 2 HEADERS_RECEIVED, 3 LOADING, 4 DONE\nconsole.log(xhr.readyState === 4 ? 'complete' : 'pending');",
        "complete",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «readyState» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(805,
        "status and statusText",
        "status and statusText: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["status and statusText: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "status and statusText: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xhr.onload = () => {\n  console.log(xhr.status, xhr.statusText);\n};",
        "200 OK",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «status and statusText» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(806,
        "Server Responses",
        "Server Responses: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Server Responses: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Server Responses: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xhr.onload = () => {\n  if (xhr.status >= 200 && xhr.status < 300) console.log('success');\n  else console.log('HTTP error', xhr.status);\n};",
        "success",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Server Responses» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(807,
        "responseXML",
        "responseXML: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["responseXML: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "responseXML: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xhr.onload = () => {\n  const doc = xhr.responseXML;\n  console.log(doc.documentElement.nodeName);\n};",
        "books",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «responseXML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(808,
        "responseText",
        "responseText: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["responseText: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "responseText: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xhr.onload = () => {\n  console.log(xhr.responseText.slice(0, 5));\n};",
        "<book",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «responseText» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(809,
        "Loading XML Files",
        "Loading XML Files: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Loading XML Files: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Loading XML Files: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('books.xml').then(r => r.text()).then(xml => console.log(xml.length > 0));",
        "true",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Loading XML Files» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(810,
        "Reading XML Data with AJAX",
        "Reading XML Data with AJAX: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Reading XML Data with AJAX: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Reading XML Data with AJAX: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('books.xml').then(r => r.text()).then(text => {\n  const doc = new DOMParser().parseFromString(text, 'application/xml');\n  return [...doc.querySelectorAll('title')].map(el => el.textContent);\n});",
        "Array of book titles",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Reading XML Data with AJAX» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(811,
        "AJAX with Server-Side Technologies",
        "AJAX with Server-Side Technologies: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["AJAX with Server-Side Technologies: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "AJAX with Server-Side Technologies: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('/api/books').then(r => r.text());\n// Server: PHP/Node/Python reads database and returns application/xml",
        "Server-side endpoint returns XML",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «AJAX with Server-Side Technologies» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(812,
        "AJAX and Databases",
        "AJAX and Databases: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["AJAX and Databases: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "AJAX and Databases: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Server endpoint queries the database and returns -->\n<books><book id=\"1\"><title>XML Guide</title></book></books>",
        "Database rows serialized as XML for AJAX",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «AJAX and Databases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(813,
        "Building AJAX Applications",
        "Building AJAX Applications: AJAX با XMLHttpRequest یا Fetch داده را بدون بارگذاری مجدد صفحه از سرور می‌گیرد و XML یکی از قالب‌های رایج آن است.",
        ["Building AJAX Applications: XMLHttpRequest با open، setRequestHeader، send و رویدادهای onload/onreadystatechange کار می‌کند و readyState، status، responseText و responseXML وضعیت پاسخ را نشان می‌دهند.", "Building AJAX Applications: Fetch جایگزین مدرن و Promise-based است؛ AJAX معمولاً به سرور و پایگاه داده متصل می‌شود و باید خطاها و پاسخ‌های HTTP را بررسی کند.", "این درس بخشی از «42. AJAX and XML Data Exchange» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('books.xml')\n  .then(r => r.text())\n  .then(xml => new DOMParser().parseFromString(xml, 'application/xml'))\n  .then(doc => {\n    document.getElementById('list').textContent = doc.querySelector('book').textContent;\n  });",
        "Book data loaded and displayed asynchronously",
        "از درخواست همگام (sync) در صفحهٔ اصلی پرهیز کن و برای XML پاسخ، status، contentType و parsererror را بررسی کن. (تمرین «Building AJAX Applications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
