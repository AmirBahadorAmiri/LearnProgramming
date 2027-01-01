(function () {
    const add = pythonGroup("27. Python Exception Handling");

    add(781,
        "Introduction to Exceptions",
        "در این درس موضوع «Introduction to Exceptions» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Exceptions: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Introduction to Exceptions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "print(issubclass(ValueError, Exception))\nprint(issubclass(Exception, BaseException))\nprint(issubclass(SystemExit, Exception))\nprint(issubclass(SystemExit, BaseException))",
        "خروجی نمونه:\nTrue\nTrue\nFalse\nTrue",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(782,
        "Runtime Errors",
        "در این درس موضوع «Runtime Errors» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Runtime Errors: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Runtime Errors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    result = 10 / 0\nexcept ZeroDivisionError as exc:\n    print(\"runtime error:\", type(exc).__name__)\n\naverage = (2 + 4) / 2   # expected 3, wrong logic gives 3? correct data needed\nprint(\"logic check:\", average == 3)",
        "خروجی نمونه:\nruntime error: ZeroDivisionError\nlogic check: True",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(783,
        "Syntax Errors",
        "در این درس موضوع «Syntax Errors» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Syntax Errors: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Syntax Errors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    result = 10 / 0\nexcept ZeroDivisionError as exc:\n    print(\"runtime error:\", type(exc).__name__)\n\naverage = (2 + 4) / 2   # expected 3, wrong logic gives 3? correct data needed\nprint(\"logic check:\", average == 3)",
        "خروجی نمونه:\nruntime error: ZeroDivisionError\nlogic check: True",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(784,
        "Logical Errors",
        "در این درس موضوع «Logical Errors» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Logical Errors: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Logical Errors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    result = 10 / 0\nexcept ZeroDivisionError as exc:\n    print(\"runtime error:\", type(exc).__name__)\n\naverage = (2 + 4) / 2   # expected 3, wrong logic gives 3? correct data needed\nprint(\"logic check:\", average == 3)",
        "خروجی نمونه:\nruntime error: ZeroDivisionError\nlogic check: True",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(785,
        "Exception Hierarchy",
        "در این درس موضوع «Exception Hierarchy» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Hierarchy: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Hierarchy: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "print(issubclass(ValueError, Exception))\nprint(issubclass(Exception, BaseException))\nprint(issubclass(SystemExit, Exception))\nprint(issubclass(SystemExit, BaseException))",
        "خروجی نمونه:\nTrue\nTrue\nFalse\nTrue",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(786,
        "BaseException",
        "در این درس موضوع «BaseException» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["BaseException: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "BaseException: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "print(issubclass(ValueError, Exception))\nprint(issubclass(Exception, BaseException))\nprint(issubclass(SystemExit, Exception))\nprint(issubclass(SystemExit, BaseException))",
        "خروجی نمونه:\nTrue\nTrue\nFalse\nTrue",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(787,
        "Exception",
        "در این درس موضوع «Exception» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "print(issubclass(ValueError, Exception))\nprint(issubclass(Exception, BaseException))\nprint(issubclass(SystemExit, Exception))\nprint(issubclass(SystemExit, BaseException))",
        "خروجی نمونه:\nTrue\nTrue\nFalse\nTrue",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(788,
        "try Statement",
        "در این درس موضوع «try Statement» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["try Statement: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "try Statement: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    number = int(\"42\")\n    print(number)\nexcept ValueError:\n    print(\"invalid number\")",
        "خروجی نمونه:\n42",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(789,
        "except Clause",
        "در این درس موضوع «except Clause» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["except Clause: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "except Clause: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    number = int(\"42\")\n    print(number)\nexcept ValueError:\n    print(\"invalid number\")",
        "خروجی نمونه:\n42",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(790,
        "Multiple except Clauses",
        "در این درس موضوع «Multiple except Clauses» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Multiple except Clauses: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Multiple except Clauses: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse(value):\n    try:\n        return 100 / int(value)\n    except ZeroDivisionError:\n        return \"cannot divide by zero\"\n    except ValueError:\n        return \"not a number\"\n\nprint(parse(\"4\"))\nprint(parse(\"0\"))\nprint(parse(\"abc\"))",
        "خروجی نمونه:\n25.0\ncannot divide by zero\nnot a number",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(791,
        "Handling Multiple Exceptions",
        "در این درس موضوع «Handling Multiple Exceptions» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Handling Multiple Exceptions: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Handling Multiple Exceptions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse(value):\n    try:\n        return 100 / int(value)\n    except ZeroDivisionError:\n        return \"cannot divide by zero\"\n    except ValueError:\n        return \"not a number\"\n\nprint(parse(\"4\"))\nprint(parse(\"0\"))\nprint(parse(\"abc\"))",
        "خروجی نمونه:\n25.0\ncannot divide by zero\nnot a number",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(792,
        "else Clause",
        "در این درس موضوع «else Clause» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["else Clause: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "else Clause: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    value = int(\"10\")\nexcept ValueError:\n    print(\"invalid\")\nelse:\n    print(\"parsed:\", value)\nfinally:\n    print(\"cleanup runs always\")",
        "خروجی نمونه:\nparsed: 10\ncleanup runs always",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(793,
        "finally Clause",
        "در این درس موضوع «finally Clause» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["finally Clause: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "finally Clause: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    value = int(\"10\")\nexcept ValueError:\n    print(\"invalid\")\nelse:\n    print(\"parsed:\", value)\nfinally:\n    print(\"cleanup runs always\")",
        "خروجی نمونه:\nparsed: 10\ncleanup runs always",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(794,
        "raise Statement",
        "در این درس موضوع «raise Statement» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["raise Statement: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "raise Statement: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def validate_age(age):\n    if age < 0:\n        raise ValueError(\"age must be positive\")\n    return age\n\ntry:\n    validate_age(-5)\nexcept ValueError as first:\n    try:\n        raise RuntimeError(\"validation failed\") from first\n    except RuntimeError as exc:\n        print(type(exc).__name__, \"caused by\", type(exc.__cause__).__name__)",
        "خروجی نمونه:\nRuntimeError caused by ValueError",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(795,
        "Raising Exceptions",
        "در این درس موضوع «Raising Exceptions» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Raising Exceptions: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Raising Exceptions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def validate_age(age):\n    if age < 0:\n        raise ValueError(\"age must be positive\")\n    return age\n\ntry:\n    validate_age(-5)\nexcept ValueError as first:\n    try:\n        raise RuntimeError(\"validation failed\") from first\n    except RuntimeError as exc:\n        print(type(exc).__name__, \"caused by\", type(exc.__cause__).__name__)",
        "خروجی نمونه:\nRuntimeError caused by ValueError",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(796,
        "Re-Raising Exceptions",
        "در این درس موضوع «Re-Raising Exceptions» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Re-Raising Exceptions: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Re-Raising Exceptions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def validate_age(age):\n    if age < 0:\n        raise ValueError(\"age must be positive\")\n    return age\n\ntry:\n    validate_age(-5)\nexcept ValueError as first:\n    try:\n        raise RuntimeError(\"validation failed\") from first\n    except RuntimeError as exc:\n        print(type(exc).__name__, \"caused by\", type(exc.__cause__).__name__)",
        "خروجی نمونه:\nRuntimeError caused by ValueError",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(797,
        "Exception Chaining",
        "در این درس موضوع «Exception Chaining» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Chaining: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Chaining: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def validate_age(age):\n    if age < 0:\n        raise ValueError(\"age must be positive\")\n    return age\n\ntry:\n    validate_age(-5)\nexcept ValueError as first:\n    try:\n        raise RuntimeError(\"validation failed\") from first\n    except RuntimeError as exc:\n        print(type(exc).__name__, \"caused by\", type(exc.__cause__).__name__)",
        "خروجی نمونه:\nRuntimeError caused by ValueError",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(798,
        "Custom Exceptions",
        "در این درس موضوع «Custom Exceptions» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Custom Exceptions: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Custom Exceptions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class InsufficientBalance(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(f\"balance {balance} is less than {amount}\")\n\ntry:\n    raise InsufficientBalance(50, 80)\nexcept InsufficientBalance as exc:\n    print(exc)\n    print(exc.balance, exc.amount, exc.args)",
        "خروجی نمونه:\nbalance 50 is less than 80\n50 80 ('balance 50 is less than 80',)",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(799,
        "Custom Exception Classes",
        "در این درس موضوع «Custom Exception Classes» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Custom Exception Classes: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Custom Exception Classes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class InsufficientBalance(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(f\"balance {balance} is less than {amount}\")\n\ntry:\n    raise InsufficientBalance(50, 80)\nexcept InsufficientBalance as exc:\n    print(exc)\n    print(exc.balance, exc.amount, exc.args)",
        "خروجی نمونه:\nbalance 50 is less than 80\n50 80 ('balance 50 is less than 80',)",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(800,
        "Exception Arguments",
        "در این درس موضوع «Exception Arguments» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Arguments: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Arguments: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class InsufficientBalance(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(f\"balance {balance} is less than {amount}\")\n\ntry:\n    raise InsufficientBalance(50, 80)\nexcept InsufficientBalance as exc:\n    print(exc)\n    print(exc.balance, exc.amount, exc.args)",
        "خروجی نمونه:\nbalance 50 is less than 80\n50 80 ('balance 50 is less than 80',)",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(801,
        "Exception Messages",
        "در این درس موضوع «Exception Messages» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Messages: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Messages: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class InsufficientBalance(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(f\"balance {balance} is less than {amount}\")\n\ntry:\n    raise InsufficientBalance(50, 80)\nexcept InsufficientBalance as exc:\n    print(exc)\n    print(exc.balance, exc.amount, exc.args)",
        "خروجی نمونه:\nbalance 50 is less than 80\n50 80 ('balance 50 is less than 80',)",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(802,
        "Exception Attributes",
        "در این درس موضوع «Exception Attributes» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Attributes: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Attributes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class InsufficientBalance(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(f\"balance {balance} is less than {amount}\")\n\ntry:\n    raise InsufficientBalance(50, 80)\nexcept InsufficientBalance as exc:\n    print(exc)\n    print(exc.balance, exc.amount, exc.args)",
        "خروجی نمونه:\nbalance 50 is less than 80\n50 80 ('balance 50 is less than 80',)",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(803,
        "Tracebacks",
        "در این درس موضوع «Tracebacks» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Tracebacks: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Tracebacks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import traceback\n\ntry:\n    1 / 0\nexcept ZeroDivisionError as exc:\n    print(traceback.format_exc().splitlines()[-1])",
        "خروجی نمونه:\nZeroDivisionError: division by zero",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(804,
        "traceback Module",
        "در این درس موضوع «traceback Module» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["traceback Module: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "traceback Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import traceback\n\ntry:\n    1 / 0\nexcept ZeroDivisionError as exc:\n    print(traceback.format_exc().splitlines()[-1])",
        "خروجی نمونه:\nZeroDivisionError: division by zero",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(805,
        "assert Statement",
        "در این درس موضوع «assert Statement» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["assert Statement: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "assert Statement: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def average(values):\n    assert values, \"values must not be empty\"\n    return sum(values) / len(values)\n\nprint(average([2, 4, 6]))\ntry:\n    average([])\nexcept AssertionError as exc:\n    print(\"AssertionError:\", exc)",
        "خروجی نمونه:\n4.0\nAssertionError: values must not be empty",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(806,
        "AssertionError",
        "در این درس موضوع «AssertionError» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["AssertionError: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "AssertionError: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def average(values):\n    assert values, \"values must not be empty\"\n    return sum(values) / len(values)\n\nprint(average([2, 4, 6]))\ntry:\n    average([])\nexcept AssertionError as exc:\n    print(\"AssertionError:\", exc)",
        "خروجی نمونه:\n4.0\nAssertionError: values must not be empty",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(807,
        "Warning Categories",
        "در این درس موضوع «Warning Categories» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Warning Categories: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Warning Categories: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import warnings\nwarnings.warn(\"deprecated feature\", DeprecationWarning)\nprint(\"continues after warning\")",
        "خروجی نمونه:\nUserWarning/DeprecationWarning: deprecated feature\ncontinues after warning",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(808,
        "warnings Module",
        "در این درس موضوع «warnings Module» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["warnings Module: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "warnings Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import warnings\nwarnings.warn(\"deprecated feature\", DeprecationWarning)\nprint(\"continues after warning\")",
        "خروجی نمونه:\nUserWarning/DeprecationWarning: deprecated feature\ncontinues after warning",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(809,
        "Exception Groups",
        "در این درس موضوع «Exception Groups» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Groups: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Groups: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "try:\n    raise ExceptionGroup(\"several errors\", [ValueError(\"bad value\"), TypeError(\"bad type\")])\nexcept* ValueError as group:\n    print(\"handled value errors:\", len(group.exceptions))\nexcept* TypeError as group:\n    print(\"handled type errors:\", len(group.exceptions))",
        "خروجی نمونه:\nhandled value errors: 1\nhandled type errors: 1",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

    add(810,
        "Exception Handling Best Practices",
        "در این درس موضوع «Exception Handling Best Practices» را در بخش «مدیریت خطا، استثناها و هشدارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Handling Best Practices: جایگاه و کاربرد این موضوع را در «مدیریت خطا، استثناها و هشدارها» تشخیص دهید.", "Exception Handling Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مدیریت خطا، استثناها و هشدارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n\nprint(safe_divide(10, 2), safe_divide(10, 0))",
        "خروجی نمونه:\n5.0 None",
        "فقط استثناهای قابل پیش‌بینی و قابل مدیریت را بگیرید و از except خالی اجتناب کنید.",
        "python");

})();
