(function () {
    const add = phpGroup("31. PHP HTTP and Web Development");

    add(711,
        "HTTP Fundamentals",
        "این درس به موضوع «HTTP Fundamentals» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Fundamentals: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Fundamentals: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 711: HTTP Fundamentals\n$request = ['method' => 'GET', 'path' => '/'];$response = ['status' => 200, 'body' => 'Hello'];\necho $request['method'] . ' ' . $request['path'] . ' -> ' . $response['status'];",
        "خروجی نمونه:\nGET / -> 200\nنکته: نمونهٔ درس «HTTP Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(712,
        "HTTP Request",
        "این درس به موضوع «HTTP Request» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Request: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Request: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 712: HTTP Request\n$request = ['method' => 'GET', 'uri' => '/products', 'headers' => ['Accept' => 'application/json']];\necho $request['method'] . ' ' . $request['uri'] . ' (' . $request['headers']['Accept'] . ')';",
        "خروجی نمونه:\nGET /products (application/json)\nنکته: نمونهٔ درس «HTTP Request» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(713,
        "HTTP Response",
        "این درس به موضوع «HTTP Response» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Response: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Response: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 713: HTTP Response\n$response = ['status' => 200, 'headers' => ['Content-Type' => 'text/plain'], 'body' => 'OK'];\necho $response['status'] . ' ' . $response['headers']['Content-Type'] . ' ' . $response['body'];",
        "خروجی نمونه:\n200 text/plain OK\nنکته: نمونهٔ درس «HTTP Response» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(714,
        "HTTP Methods",
        "این درس به موضوع «HTTP Methods» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Methods: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Methods: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 714: HTTP Methods\n$methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];\necho implode(', ', $methods);",
        "خروجی نمونه:\nGET, POST, PUT, PATCH, DELETE\nنکته: نمونهٔ درس «HTTP Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(715,
        "GET Requests",
        "این درس به موضوع «GET Requests» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["GET Requests: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "GET Requests: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 715: GET Requests\n$_GET['page'] = '3';\necho 'GET page=' . $_GET['page'];",
        "خروجی نمونه:\nGET page=3\nنکته: نمونهٔ درس «GET Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(716,
        "POST Requests",
        "این درس به موضوع «POST Requests» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["POST Requests: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "POST Requests: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 716: POST Requests\n$_POST['name'] = 'Sara';\necho 'POST name=' . $_POST['name'];",
        "خروجی نمونه:\nPOST name=Sara\nنکته: نمونهٔ درس «POST Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(717,
        "PUT Requests",
        "این درس به موضوع «PUT Requests» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["PUT Requests: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "PUT Requests: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 717: PUT Requests\n$method = 'PUT';\n$input = json_decode('{\"name\":\"Sara\"}', true);\necho $method . ': ' . $input['name'];",
        "خروجی نمونه:\nPUT: Sara\nنکته: نمونهٔ درس «PUT Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(718,
        "PATCH Requests",
        "این درس به موضوع «PATCH Requests» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["PATCH Requests: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "PATCH Requests: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 718: PATCH Requests\n$method = 'PATCH';\n$changes = ['name' => 'Sara'];\necho $method . ': ' . json_encode($changes);",
        "خروجی نمونه:\nPATCH: {\"name\":\"Sara\"}\nنکته: نمونهٔ درس «PATCH Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(719,
        "DELETE Requests",
        "این درس به موضوع «DELETE Requests» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["DELETE Requests: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "DELETE Requests: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 719: DELETE Requests\n$method = 'DELETE';\n$id = 5;\necho $method . ' resource ' . $id;",
        "خروجی نمونه:\nDELETE resource 5\nنکته: نمونهٔ درس «DELETE Requests» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(720,
        "HTTP Status Codes",
        "این درس به موضوع «HTTP Status Codes» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Status Codes: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Status Codes: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 720: HTTP Status Codes\n$codes = [200 => 'OK', 201 => 'Created', 301 => 'Moved Permanently', 400 => 'Bad Request', 404 => 'Not Found', 500 => 'Server Error'];\nforeach ($codes as $code => $text) {\n    echo \"$code $text\" . PHP_EOL;\n}",
        "خروجی نمونه:\n200 OK\n201 Created\n301 Moved Permanently\n400 Bad Request\n404 Not Found\n500 Server Error\nنکته: نمونهٔ درس «HTTP Status Codes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(721,
        "HTTP Headers",
        "این درس به موضوع «HTTP Headers» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Headers: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Headers: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 721: HTTP Headers\n$_SERVER['HTTP_X_REQUESTED_WITH'] = 'XMLHttpRequest';\necho $_SERVER['HTTP_X_REQUESTED_WITH'];",
        "خروجی نمونه:\nXMLHttpRequest\nنکته: نمونهٔ درس «HTTP Headers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(722,
        "Request Headers",
        "این درس به موضوع «Request Headers» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Request Headers: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Request Headers: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 722: Request Headers\n$_SERVER['HTTP_ACCEPT'] = 'application/json';\necho 'Accept: ' . $_SERVER['HTTP_ACCEPT'];",
        "خروجی نمونه:\nAccept: application/json\nنکته: نمونهٔ درس «Request Headers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(723,
        "Response Headers",
        "این درس به موضوع «Response Headers» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Response Headers: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Response Headers: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 723: Response Headers\nheader('Content-Type: application/json; charset=UTF-8');\nheader('X-Content-Type-Options: nosniff');\necho 'Response headers prepared';",
        "خروجی نمونه:\nResponse headers prepared\nنکته: نمونهٔ درس «Response Headers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(724,
        "header() Function",
        "این درس به موضوع «header() Function» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["header() Function: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "header() Function: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 724: header() Function\nheader('Cache-Control: no-store');\necho 'header() called';",
        "خروجی نمونه:\nheader() called\nنکته: نمونهٔ درس «header() Function» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(725,
        "headers_list()",
        "این درس به موضوع «headers_list()» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["headers_list(): قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "headers_list(): هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 725: headers_list()\nheader('X-Demo: 1');\n$headers = headers_list();\necho PHP_SAPI === 'cli' ? 'CLI SAPI does not populate headers_list()' : implode(', ', $headers);",
        "خروجی نمونه:\nCLI SAPI does not populate headers_list()\nنکته: نمونهٔ درس «headers_list()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(726,
        "headers_sent()",
        "این درس به موضوع «headers_sent()» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["headers_sent(): قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "headers_sent(): هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 726: headers_sent()\necho headers_sent() ? 'headers already sent' : 'headers not sent yet';",
        "خروجی نمونه:\nheaders not sent yet\nنکته: نمونهٔ درس «headers_sent()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(727,
        "HTTP Redirection",
        "این درس به موضوع «HTTP Redirection» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Redirection: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Redirection: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 727: HTTP Redirection\nheader('Location: /login', true, 302);\necho 'Redirect configured';",
        "خروجی نمونه:\nRedirect configured\nنکته: نمونهٔ درس «HTTP Redirection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(728,
        "Setting Response Codes",
        "این درس به موضوع «Setting Response Codes» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Setting Response Codes: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Setting Response Codes: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 728: Setting Response Codes\nhttp_response_code(404);\necho 'Response code: ' . http_response_code();",
        "خروجی نمونه:\nResponse code: 404\nنکته: نمونهٔ درس «Setting Response Codes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(729,
        "http_response_code()",
        "این درس به موضوع «http_response_code()» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["http_response_code(): قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "http_response_code(): هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 729: http_response_code()\nhttp_response_code(404);\necho 'Response code: ' . http_response_code();",
        "خروجی نمونه:\nResponse code: 404\nنکته: نمونهٔ درس «http_response_code()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(730,
        "Content Types",
        "این درس به موضوع «Content Types» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Content Types: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Content Types: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 730: Content Types\n$types = ['text/html', 'application/json', 'text/plain', 'image/png'];\nforeach ($types as $type) { echo $type . PHP_EOL; }",
        "خروجی نمونه:\ntext/html\napplication/json\ntext/plain\nimage/png\nنکته: نمونهٔ درس «Content Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(731,
        "MIME Types",
        "این درس به موضوع «MIME Types» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["MIME Types: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "MIME Types: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 731: MIME Types\n$mime = 'application/json';\necho str_contains($mime, '/') ? 'Valid MIME structure: ' . $mime : 'Invalid';",
        "خروجی نمونه:\nValid MIME structure: application/json\nنکته: نمونهٔ درس «MIME Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(732,
        "Content Negotiation",
        "این درس به موضوع «Content Negotiation» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Content Negotiation: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Content Negotiation: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 732: Content Negotiation\n$accept = 'application/json, text/html;q=0.9';\n$format = str_contains($accept, 'application/json') ? 'json' : 'html';\necho 'Selected format: ' . $format;",
        "خروجی نمونه:\nSelected format: json\nنکته: نمونهٔ درس «Content Negotiation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(733,
        "HTTP Authentication",
        "این درس به موضوع «HTTP Authentication» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["HTTP Authentication: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "HTTP Authentication: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 733: HTTP Authentication\n$_SERVER['PHP_AUTH_USER'] = 'admin';\necho 'Authenticated as ' . ($_SERVER['PHP_AUTH_USER'] ?? 'guest');",
        "خروجی نمونه:\nAuthenticated as admin\nنکته: نمونهٔ درس «HTTP Authentication» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(734,
        "Basic Authentication",
        "این درس به موضوع «Basic Authentication» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Basic Authentication: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Basic Authentication: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 734: Basic Authentication\n$encoded = base64_encode('user:secret');\n[$user, $pass] = explode(':', base64_decode($encoded), 2);\necho $user . ' / ' . ($pass === 'secret' ? 'password ok' : 'wrong');",
        "خروجی نمونه:\nuser / password ok\nنکته: نمونهٔ درس «Basic Authentication» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

    add(735,
        "Digest Authentication",
        "این درس به موضوع «Digest Authentication» در بخش HTTP و توسعهٔ وب می‌پردازد. مبانی HTTP و درخواست و پاسخ، متدهای GET و POST و PUT و PATCH و DELETE، کدهای وضعیت، هدرها، header و headers_list و headers_sent، ریدایرکت، http_response_code، نوع محتوا و MIME، مذاکرهٔ محتوا و احراز هویت پایه را یاد می‌گیرید.",
        ["Digest Authentication: قرارداد درخواست و پاسخ و کد وضعیت مناسب را مشخص کنید.", "Digest Authentication: هدرها باید قبل از هر خروجی ارسال شوند و ورودی هدر نباید شامل کاراکترهای خطرناک باشد.", "تمرین کاربردی: یک پاسخ JSON با کد وضعیت مناسب و هدر Content-Type بسازید و ریدایرکت امن را تمرین کنید."],
        "<?php\n// PHP lesson 735: Digest Authentication\n// Digest auth checks a hashed nonce response instead of a plain password.\n$realm = 'Admin Area';\n$nonce = bin2hex(random_bytes(8));\necho 'Digest challenge realm: ' . $realm;",
        "خروجی نمونه:\nDigest challenge realm: Admin Area\nنکته: نمونهٔ درس «Digest Authentication» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها کد وضعیت و ساختار پاسخ را یکدست کنید و از افشای جزئیات داخلی در پاسخ خطا پرهیز نمایید.",
        "php");

})();
