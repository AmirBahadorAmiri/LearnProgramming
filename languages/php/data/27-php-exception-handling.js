(function () {
    const add = phpGroup("27. PHP Exception Handling");

    add(626,
        "Introduction to Exceptions",
        "این درس به موضوع «Introduction to Exceptions» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Introduction to Exceptions: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Introduction to Exceptions: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 626: Introduction to Exceptions\ntry {\n    throw new Exception('Something failed');\n} catch (Exception $e) {\n    echo 'Caught: ' . $e->getMessage();\n}",
        "خروجی نمونه:\nCaught: Something failed\nنکته: نمونهٔ درس «Introduction to Exceptions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(627,
        "try Block",
        "این درس به موضوع «try Block» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["try Block: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "try Block: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 627: try Block\ntry {\n    $result = 10 / 2;\n    echo $result;\n} catch (Throwable $e) {\n    echo 'error';\n}",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «try Block» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(628,
        "catch Block",
        "این درس به موضوع «catch Block» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["catch Block: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "catch Block: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 628: catch Block\ntry {\n    throw new RuntimeException('Catch me');\n} catch (RuntimeException $e) {\n    echo $e->getMessage();\n}",
        "خروجی نمونه:\nCatch me\nنکته: نمونهٔ درس «catch Block» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(629,
        "finally Block",
        "این درس به موضوع «finally Block» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["finally Block: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "finally Block: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 629: finally Block\ntry {\n    echo 'try' . PHP_EOL;\n} finally {\n    echo 'finally';\n}",
        "خروجی نمونه:\ntry\nfinally\nنکته: نمونهٔ درس «finally Block» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(630,
        "throw Statement",
        "این درس به موضوع «throw Statement» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["throw Statement: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "throw Statement: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 630: throw Statement\ntry {\n    throw new InvalidArgumentException('Invalid value');\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage();\n}",
        "خروجی نمونه:\nInvalid value\nنکته: نمونهٔ درس «throw Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(631,
        "Throw Expressions",
        "این درس به موضوع «Throw Expressions» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Throw Expressions: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Throw Expressions: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 631: Throw Expressions\nfunction required(?string $value): string {\n    return $value ?? throw new InvalidArgumentException('Missing value');\n}\ntry {\n    required(null);\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage();\n}",
        "خروجی نمونه:\nMissing value\nنکته: نمونهٔ درس «Throw Expressions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(632,
        "Multiple Catch Blocks",
        "این درس به موضوع «Multiple Catch Blocks» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Multiple Catch Blocks: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Multiple Catch Blocks: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 632: Multiple Catch Blocks\ntry {\n    throw new RuntimeException('Catch me');\n} catch (RuntimeException $e) {\n    echo $e->getMessage();\n}",
        "خروجی نمونه:\nCatch me\nنکته: نمونهٔ درس «Multiple Catch Blocks» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(633,
        "Union Catch Types",
        "این درس به موضوع «Union Catch Types» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Union Catch Types: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Union Catch Types: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 633: Union Catch Types\ntry {\n    throw new RuntimeException('runtime error');\n} catch (LogicException | RuntimeException $e) {\n    echo get_class($e) . ': ' . $e->getMessage();\n}",
        "خروجی نمونه:\nRuntimeException: runtime error\nنکته: نمونهٔ درس «Union Catch Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(634,
        "Exception Hierarchy",
        "این درس به موضوع «Exception Hierarchy» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Hierarchy: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Hierarchy: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 634: Exception Hierarchy\n$e = new RuntimeException('child');\necho ($e instanceof RuntimeException ? 'RuntimeException' : '') . ' / ' . ($e instanceof Exception ? 'Exception' : '');",
        "خروجی نمونه:\nRuntimeException / Exception\nنکته: نمونهٔ درس «Exception Hierarchy» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(635,
        "Custom Exception Classes",
        "این درس به موضوع «Custom Exception Classes» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Custom Exception Classes: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Custom Exception Classes: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 635: Custom Exception Classes\nclass InsufficientFunds extends Exception {\n    public function __construct(public float $amount) {\n        parent::__construct('Insufficient funds');\n    }\n}\ntry {\n    throw new InsufficientFunds(25.5);\n} catch (InsufficientFunds $e) {\n    echo $e->getMessage() . ': ' . $e->amount;\n}",
        "خروجی نمونه:\nInsufficient funds: 25.5\nنکته: نمونهٔ درس «Custom Exception Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(636,
        "Extending Exception",
        "این درس به موضوع «Extending Exception» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Extending Exception: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Extending Exception: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 636: Extending Exception\nclass ValidationException extends Exception {\n    public function __construct(string $message, public string $field) {\n        parent::__construct($message);\n    }\n}\n$e = new ValidationException('Invalid email', 'email');\necho $e->getMessage() . ' in ' . $e->field;",
        "خروجی نمونه:\nInvalid email in email\nنکته: نمونهٔ درس «Extending Exception» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(637,
        "Exception Messages",
        "این درس به موضوع «Exception Messages» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Messages: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Messages: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 637: Exception Messages\ntry {\n    throw new Exception('Friendly message');\n} catch (Exception $e) {\n    echo $e->getMessage();\n}",
        "خروجی نمونه:\nFriendly message\nنکته: نمونهٔ درس «Exception Messages» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(638,
        "Exception Codes",
        "این درس به موضوع «Exception Codes» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Codes: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Codes: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 638: Exception Codes\ntry {\n    throw new Exception('Not found', 404);\n} catch (Exception $e) {\n    echo $e->getCode();\n}",
        "خروجی نمونه:\n404\nنکته: نمونهٔ درس «Exception Codes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(639,
        "Exception Previous",
        "این درس به موضوع «Exception Previous» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Previous: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Previous: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 639: Exception Previous\n$inner = new RuntimeException('inner');\n$outer = new Exception('outer', 0, $inner);\necho $outer->getPrevious()->getMessage();",
        "خروجی نمونه:\ninner\nنکته: نمونهٔ درس «Exception Previous» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(640,
        "Exception Chaining",
        "این درس به موضوع «Exception Chaining» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Chaining: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Chaining: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 640: Exception Chaining\ntry {\n    try {\n        throw new RuntimeException('database failed');\n    } catch (RuntimeException $e) {\n        throw new Exception('request failed', 0, $e);\n    }\n} catch (Exception $e) {\n    echo $e->getMessage() . ' <- ' . $e->getPrevious()->getMessage();\n}",
        "خروجی نمونه:\nrequest failed <- database failed\nنکته: نمونهٔ درس «Exception Chaining» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(641,
        "Exception Propagation",
        "این درس به موضوع «Exception Propagation» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Propagation: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Propagation: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 641: Exception Propagation\nfunction inner(): void { throw new RuntimeException('propagated'); }\nfunction outer(): void { inner(); }\ntry {\n    outer();\n} catch (RuntimeException $e) {\n    echo $e->getMessage();\n}",
        "خروجی نمونه:\npropagated\nنکته: نمونهٔ درس «Exception Propagation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(642,
        "Uncaught Exceptions",
        "این درس به موضوع «Uncaught Exceptions» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Uncaught Exceptions: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Uncaught Exceptions: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 642: Uncaught Exceptions\nset_exception_handler(function (Throwable $e): void {\n    echo 'Global handler: ' . $e->getMessage();\n});\nthrow new RuntimeException('uncaught example');",
        "خروجی نمونه:\nGlobal handler: uncaught example\nنکته: نمونهٔ درس «Uncaught Exceptions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(643,
        "set_exception_handler()",
        "این درس به موضوع «set_exception_handler()» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["set_exception_handler(): نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "set_exception_handler(): در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 643: set_exception_handler()\nset_exception_handler(function (Throwable $e): void {\n    echo 'Handled: ' . $e->getMessage();\n});\nthrow new Exception('demo');",
        "خروجی نمونه:\nHandled: demo\nنکته: نمونهٔ درس «set_exception_handler()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(644,
        "restore_exception_handler()",
        "این درس به موضوع «restore_exception_handler()» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["restore_exception_handler(): نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "restore_exception_handler(): در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 644: restore_exception_handler()\nset_exception_handler(fn(Throwable $e) => null);\necho restore_exception_handler() ? 'handler restored' : 'no handler';",
        "خروجی نمونه:\nhandler restored\nنکته: نمونهٔ درس «restore_exception_handler()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

    add(645,
        "Exception Best Practices",
        "این درس به موضوع «Exception Best Practices» در بخش مدیریت استثناها می‌پردازد. try و catch و finally، throw و throw expression، catchهای چندگانه و union، سلسله‌مراتب استثناها، استثنای سفارشی، پیام و کد و previous و chaining، propagation، استثنای مدیریت‌نشده و set_exception_handler را یاد می‌گیرید.",
        ["Exception Best Practices: نوع استثنا و نقطهٔ بازیابی آن را مشخص کنید.", "Exception Best Practices: در catch نوع مناسب را بگیرید، finally را برای آزادسازی منابع نگه دارید و استثناهای قابل پیش‌بینی را به پیام کاربر تبدیل کنید.", "تمرین کاربردی: یک استثنای سفارشی با کد و previous بسازید و آن را در try/catch/finally مدیریت کنید."],
        "<?php\n// PHP lesson 645: Exception Best Practices\nfunction parseAge(string $value): int {\n    if (!ctype_digit($value)) {\n        throw new InvalidArgumentException('Age must be digits');\n    }\n    return (int) $value;\n}\ntry {\n    parseAge('abc');\n} catch (InvalidArgumentException $e) {\n    echo 'Validation error: ' . $e->getMessage();\n}",
        "خروجی نمونه:\nValidation error: Age must be digits\nنکته: نمونهٔ درس «Exception Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استثناهای دامنهٔ برنامه را تعریف کنید، جزئیات فنی را لاگ کنید و پیام مناسب به کاربر برگردانید.",
        "php");

})();
