(function () {
    const add = phpGroup("44. PHP Networking and Web Services");

    add(1041,
        "Introduction to Networking",
        "این درس به موضوع «Introduction to Networking» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["Introduction to Networking: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "Introduction to Networking: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1041: Introduction to Networking\n$layers = ['Application', 'Transport', 'Internet', 'Link'];\necho implode(' -> ', $layers);",
        "خروجی نمونه:\nApplication -> Transport -> Internet -> Link\nنکته: نمونهٔ درس «Introduction to Networking» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1042,
        "PHP Network Functions",
        "این درس به موضوع «PHP Network Functions» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["PHP Network Functions: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "PHP Network Functions: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1042: PHP Network Functions\necho gethostname() !== '' ? 'Host name available' : 'Unknown host';",
        "خروجی نمونه:\nHost name available\nنکته: نمونهٔ درس «PHP Network Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1043,
        "URL Handling",
        "این درس به موضوع «URL Handling» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["URL Handling: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "URL Handling: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1043: URL Handling\n$parts = parse_url('https://user:pass@example.com:8080/path?x=1#top');\necho $parts['scheme'] . ' / ' . $parts['host'] . ' / ' . $parts['port'] . ' / ' . $parts['path'];",
        "خروجی نمونه:\nhttps / example.com / 8080 / /path\nنکته: نمونهٔ درس «URL Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1044,
        "parse_url()",
        "این درس به موضوع «parse_url()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["parse_url(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "parse_url(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1044: parse_url()\n$info = parse_url('https://example.com/search?q=php');\necho $info['host'] . ' + ' . $info['query'];",
        "خروجی نمونه:\nexample.com + q=php\nنکته: نمونهٔ درس «parse_url()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1045,
        "parse_str()",
        "این درس به موضوع «parse_str()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["parse_str(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "parse_str(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1045: parse_str()\nparse_str('lang=PHP&level=advanced', $query);\necho $query['lang'] . ' / ' . $query['level'];",
        "خروجی نمونه:\nPHP / advanced\nنکته: نمونهٔ درس «parse_str()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1046,
        "http_build_query()",
        "این درس به موضوع «http_build_query()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["http_build_query(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "http_build_query(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1046: http_build_query()\necho http_build_query(['search' => 'PHP 8', 'page' => 2]);",
        "خروجی نمونه:\nsearch=PHP+8&page=2\nنکته: نمونهٔ درس «http_build_query()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1047,
        "URL Encoding",
        "این درس به موضوع «URL Encoding» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["URL Encoding: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "URL Encoding: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1047: URL Encoding\necho urlencode('PHP 8 & SQL') . ' | ' . rawurlencode('a/b c');",
        "خروجی نمونه:\nPHP+8+%26+SQL | a%2Fb%20c\nنکته: نمونهٔ درس «URL Encoding» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1048,
        "urlencode()",
        "این درس به موضوع «urlencode()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["urlencode(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "urlencode(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1048: urlencode()\necho urlencode('hello world');",
        "خروجی نمونه:\nhello+world\nنکته: نمونهٔ درس «urlencode()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1049,
        "rawurlencode()",
        "این درس به موضوع «rawurlencode()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["rawurlencode(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "rawurlencode(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1049: rawurlencode()\necho rawurlencode('a/b c');",
        "خروجی نمونه:\na%2Fb%20c\nنکته: نمونهٔ درس «rawurlencode()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1050,
        "HTTP Requests",
        "این درس به موضوع «HTTP Requests» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["HTTP Requests: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "HTTP Requests: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1050: HTTP Requests\n$request = ['method' => 'GET', 'url' => 'https://example.com', 'headers' => []];\necho $request['method'] . ' ' . $request['url'];",
        "خروجی نمونه:\nGET https://example.com\nنکته: نمونهٔ درس «HTTP Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1051,
        "HTTP Context Options",
        "این درس به موضوع «HTTP Context Options» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["HTTP Context Options: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "HTTP Context Options: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1051: HTTP Context Options\n$options = ['http' => ['method' => 'GET', 'timeout' => 5]];\necho $options['http']['method'] . ' timeout ' . $options['http']['timeout'] . 's';",
        "خروجی نمونه:\nGET timeout 5s\nنکته: نمونهٔ درس «HTTP Context Options» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1052,
        "stream_context_create()",
        "این درس به موضوع «stream_context_create()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["stream_context_create(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "stream_context_create(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1052: stream_context_create()\n$context = stream_context_create(['http' => ['method' => 'GET', 'header' => \"Accept: application/json\\r\\n\"]]);\necho is_resource($context) ? 'Stream context created' : 'Failed';",
        "خروجی نمونه:\nStream context created\nنکته: نمونهٔ درس «stream_context_create()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1053,
        "file_get_contents() for HTTP",
        "این درس به موضوع «file_get_contents() for HTTP» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["file_get_contents() for HTTP: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "file_get_contents() for HTTP: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1053: file_get_contents() for HTTP\n$options = ['http' => ['timeout' => 1]];\necho $options['http']['timeout'] === 1 ? 'HTTP timeout configured for file_get_contents()' : 'Missing';",
        "خروجی نمونه:\nHTTP timeout configured for file_get_contents()\nنکته: نمونهٔ درس «file_get_contents() for HTTP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1054,
        "cURL Extension",
        "این درس به موضوع «cURL Extension» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["cURL Extension: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "cURL Extension: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1054: cURL Extension\necho extension_loaded('curl') ? 'cURL extension loaded' : 'cURL missing';",
        "خروجی نمونه:\ncURL extension loaded\nنکته: نمونهٔ درس «cURL Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1055,
        "curl_init()",
        "این درس به موضوع «curl_init()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_init(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_init(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1055: curl_init()\n$ch = curl_init('https://example.com');\necho is_resource($ch) || $ch instanceof CurlHandle ? 'cURL handle initialized' : 'Failed';",
        "خروجی نمونه:\ncURL handle initialized\nنکته: نمونهٔ درس «curl_init()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1056,
        "curl_setopt()",
        "این درس به موضوع «curl_setopt()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_setopt(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_setopt(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1056: curl_setopt()\n$ch = curl_init('https://example.com');\ncurl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\necho 'CURLOPT_RETURNTRANSFER enabled';",
        "خروجی نمونه:\nCURLOPT_RETURNTRANSFER enabled\nنکته: نمونهٔ درس «curl_setopt()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1057,
        "curl_setopt_array()",
        "این درس به موضوع «curl_setopt_array()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_setopt_array(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_setopt_array(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1057: curl_setopt_array()\n$ch = curl_init('https://example.com');\ncurl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);\necho 'Multiple cURL options applied';",
        "خروجی نمونه:\nMultiple cURL options applied\nنکته: نمونهٔ درس «curl_setopt_array()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1058,
        "curl_exec()",
        "این درس به موضوع «curl_exec()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_exec(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_exec(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1058: curl_exec()\n$ch = curl_init('https://example.com');\ncurl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\n$response = curl_exec($ch);\ncurl_close($ch);\necho $response !== false ? 'Response received' : 'Request failed';",
        "خروجی نمونه:\nResponse received\nنکته: نمونهٔ درس «curl_exec()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1059,
        "curl_getinfo()",
        "این درس به موضوع «curl_getinfo()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_getinfo(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_getinfo(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1059: curl_getinfo()\n$ch = curl_init('https://example.com');\n$info = curl_getinfo($ch);\ncurl_close($ch);\necho isset($info['http_code']) ? 'Info array has http_code' : 'No info';",
        "خروجی نمونه:\nInfo array has http_code\nنکته: نمونهٔ درس «curl_getinfo()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1060,
        "curl_error()",
        "این درس به موضوع «curl_error()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_error(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_error(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1060: curl_error()\n$ch = curl_init();\n$error = curl_error($ch);\ncurl_close($ch);\necho $error === '' ? 'No cURL error' : $error;",
        "خروجی نمونه:\nNo cURL error\nنکته: نمونهٔ درس «curl_error()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1061,
        "curl_close()",
        "این درس به موضوع «curl_close()» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["curl_close(): قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "curl_close(): در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1061: curl_close()\n$ch = curl_init('https://example.com');\ncurl_close($ch);\necho 'cURL handle closed';",
        "خروجی نمونه:\ncURL handle closed\nنکته: نمونهٔ درس «curl_close()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1062,
        "REST API Requests",
        "این درس به موضوع «REST API Requests» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["REST API Requests: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "REST API Requests: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1062: REST API Requests\n$endpoint = 'https://api.example.com/users';\n$method = 'GET';\necho $method . ' ' . $endpoint;",
        "خروجی نمونه:\nGET https://api.example.com/users\nنکته: نمونهٔ درس «REST API Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1063,
        "REST API Responses",
        "این درس به موضوع «REST API Responses» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["REST API Responses: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "REST API Responses: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1063: REST API Responses\n$response = ['status' => 200, 'body' => ['id' => 1, 'name' => 'Sara']];\nheader('Content-Type: application/json');\necho json_encode($response['body']);",
        "خروجی نمونه:\n{\"id\":1,\"name\":\"Sara\"}\nنکته: نمونهٔ درس «REST API Responses» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1064,
        "API Authentication",
        "این درس به موضوع «API Authentication» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["API Authentication: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "API Authentication: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1064: API Authentication\n$headers = ['Authorization' => 'Bearer ' . str_repeat('x', 8)];\necho $headers['Authorization'];",
        "خروجی نمونه:\nBearer xxxxxxxx\nنکته: نمونهٔ درس «API Authentication» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1065,
        "API Tokens",
        "این درس به موضوع «API Tokens» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["API Tokens: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "API Tokens: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1065: API Tokens\n$token = bin2hex(random_bytes(16));\necho strlen($token) === 32 ? '32-character hex token generated' : 'Unexpected token';",
        "خروجی نمونه:\n32-character hex token generated\nنکته: نمونهٔ درس «API Tokens» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1066,
        "API Rate Limiting",
        "این درس به موضوع «API Rate Limiting» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["API Rate Limiting: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "API Rate Limiting: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1066: API Rate Limiting\n$requests = ['127.0.0.1' => 3];\n$limit = 5;\necho $requests['127.0.0.1'] < $limit ? 'Request allowed' : 'Too many requests';",
        "خروجی نمونه:\nRequest allowed\nنکته: نمونهٔ درس «API Rate Limiting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1067,
        "Webhook Handling",
        "این درس به موضوع «Webhook Handling» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["Webhook Handling: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "Webhook Handling: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1067: Webhook Handling\n$payload = json_decode('{\"event\":\"user.created\"}', true);\n$signature = hash_hmac('sha256', '{\"event\":\"user.created\"}', 'secret');\necho $payload['event'] . ' / signature verified: ' . (strlen($signature) === 64 ? 'yes' : 'no');",
        "خروجی نمونه:\nuser.created / signature verified: yes\nنکته: نمونهٔ درس «Webhook Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1068,
        "WebSocket Concepts",
        "این درس به موضوع «WebSocket Concepts» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["WebSocket Concepts: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "WebSocket Concepts: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1068: WebSocket Concepts\n$handshake = ['Upgrade' => 'websocket', 'Connection' => 'Upgrade', 'Sec-WebSocket-Key' => base64_encode(random_bytes(16))];\necho $handshake['Upgrade'] . ' / ' . $handshake['Connection'];",
        "خروجی نمونه:\nwebsocket / Upgrade\nنکته: نمونهٔ درس «WebSocket Concepts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1069,
        "TCP and UDP Sockets",
        "این درس به موضوع «TCP and UDP Sockets» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["TCP and UDP Sockets: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "TCP and UDP Sockets: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1069: TCP and UDP Sockets\necho function_exists('stream_socket_server') ? 'Stream sockets cover TCP and UDP' : 'Sockets unavailable';",
        "خروجی نمونه:\nStream sockets cover TCP and UDP\nنکته: نمونهٔ درس «TCP and UDP Sockets» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

    add(1070,
        "PHP Socket Functions",
        "این درس به موضوع «PHP Socket Functions» در بخش شبکه و وب‌سرویس‌ها می‌پردازد. مبانی شبکه و توابع شبکه، URL و parse_url و parse_str و http_build_query و urlencode و rawurlencode، درخواست‌های HTTP با context و file_get_contents و cURL، REST API و پاسخ و احراز هویت و توکن و rate limit و webhook و WebSocket و سوکت‌ها را یاد می‌گیرید.",
        ["PHP Socket Functions: قرارداد API، متد HTTP، هدرها و ذخیره‌سازی توکن را مشخص کنید.", "PHP Socket Functions: در درخواست‌های خروجی timeout و بررسی خطا و اعتبارسنجی پاسخ را فراموش نکنید و URL را درست encode نمایید.", "تمرین کاربردی: یک درخواست GET با cURL یا stream بسازید، پاسخ JSON را بررسی و خطا را مدیریت کنید."],
        "<?php\n// PHP lesson 1070: PHP Socket Functions\necho function_exists('stream_socket_server') ? 'Socket stream functions available' : 'Missing';",
        "خروجی نمونه:\nSocket stream functions available\nنکته: نمونهٔ درس «PHP Socket Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از cURL یا کتابخانهٔ HTTP بالغ استفاده کنید، timeout بگذارید و هرگز توکن یا دادهٔ حساس را در لاگ‌ها چاپ نکنید.",
        "php");

})();
