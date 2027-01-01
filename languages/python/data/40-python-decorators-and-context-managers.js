(function () {
    const add = pythonGroup("40. Python Decorators and Context Managers");

    add(1171,
        "Introduction to Decorators",
        "در این درس موضوع «Introduction to Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Introduction to Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def uppercase(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@uppercase\ndef message():\n    return \"hello\"\n\nprint(message())",
        "خروجی نمونه:\nHELLO",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1172,
        "Function Decorators",
        "در این درس موضوع «Function Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Function Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Function Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def uppercase(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@uppercase\ndef message():\n    return \"hello\"\n\nprint(message())",
        "خروجی نمونه:\nHELLO",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1173,
        "Decorator Syntax",
        "در این درس موضوع «Decorator Syntax» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decorator Syntax: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Decorator Syntax: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def uppercase(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@uppercase\ndef message():\n    return \"hello\"\n\nprint(message())",
        "خروجی نمونه:\nHELLO",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1174,
        "Decorator Functions",
        "در این درس موضوع «Decorator Functions» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decorator Functions: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Decorator Functions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def uppercase(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@uppercase\ndef message():\n    return \"hello\"\n\nprint(message())",
        "خروجی نمونه:\nHELLO",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1175,
        "Returning Wrapped Functions",
        "در این درس موضوع «Returning Wrapped Functions» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Returning Wrapped Functions: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Returning Wrapped Functions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def uppercase(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@uppercase\ndef message():\n    return \"hello\"\n\nprint(message())",
        "خروجی نمونه:\nHELLO",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1176,
        "Decorator Arguments",
        "در این درس موضوع «Decorator Arguments» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decorator Arguments: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Decorator Arguments: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def repeat(times):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            result = None\n            for _ in range(times):\n                result = func(*args, **kwargs)\n            return result\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Sara\")",
        "خروجی نمونه:\nHello Sara\nHello Sara\nHello Sara",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1177,
        "Decorator Parameters",
        "در این درس موضوع «Decorator Parameters» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decorator Parameters: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Decorator Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def repeat(times):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            result = None\n            for _ in range(times):\n                result = func(*args, **kwargs)\n            return result\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Sara\")",
        "خروجی نمونه:\nHello Sara\nHello Sara\nHello Sara",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1178,
        "Nested Decorators",
        "در این درس موضوع «Nested Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Nested Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Nested Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from functools import wraps\n\ndef add_brackets(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return f\"[{func(*args, **kwargs)}]\"\n    return wrapper\n\ndef uppercase(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@add_brackets\n@uppercase\ndef greet():\n    return \"hello\"\n\nprint(greet())\nprint(greet.__name__)",
        "خروجی نمونه:\n[HELLO]\ngreet",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1179,
        "Multiple Decorators",
        "در این درس موضوع «Multiple Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Multiple Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Multiple Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from functools import wraps\n\ndef add_brackets(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return f\"[{func(*args, **kwargs)}]\"\n    return wrapper\n\ndef uppercase(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@add_brackets\n@uppercase\ndef greet():\n    return \"hello\"\n\nprint(greet())\nprint(greet.__name__)",
        "خروجی نمونه:\n[HELLO]\ngreet",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1180,
        "functools.wraps()",
        "در این درس موضوع «functools.wraps()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["functools.wraps(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "functools.wraps(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from functools import wraps\n\ndef add_brackets(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return f\"[{func(*args, **kwargs)}]\"\n    return wrapper\n\ndef uppercase(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@add_brackets\n@uppercase\ndef greet():\n    return \"hello\"\n\nprint(greet())\nprint(greet.__name__)",
        "خروجی نمونه:\n[HELLO]\ngreet",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1181,
        "functools.lru_cache()",
        "در این درس موضوع «functools.lru_cache()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["functools.lru_cache(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "functools.lru_cache(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(10))\nprint(fib.cache_info().hits if hasattr(fib, \"cache_info\") else \"cached\")",
        "خروجی نمونه:\n55\ncached",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1182,
        "functools.cache()",
        "در این درس موضوع «functools.cache()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["functools.cache(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "functools.cache(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from functools import cache\n\n@cache()\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(10))\nprint(fib.cache_info().hits if hasattr(fib, \"cache_info\") else \"cached\")",
        "خروجی نمونه:\n55\ncached",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1183,
        "Class Decorators",
        "در این درس موضوع «Class Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Class Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Class Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def add_method(cls):\n    cls.created = True\n    return cls\n\n@add_method\nclass Service:\n    pass\n\nprint(Service.created)",
        "خروجی نمونه:\nTrue",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1184,
        "Method Decorators",
        "در این درس موضوع «Method Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Method Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Method Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Math:\n    @staticmethod\n    def add(a, b):\n        return a + b\n    @classmethod\n    def name(cls):\n        return cls.__name__\n\nprint(Math.add(2, 3), Math.name())",
        "خروجی نمونه:\n5 Math",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1185,
        "Property Decorators",
        "در این درس موضوع «Property Decorators» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Property Decorators: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Property Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def __init__(self, name):\n        self._name = name\n    @property\n    def name(self):\n        return self._name\n    @name.setter\n    def name(self, value):\n        self._name = value.strip()\n\nuser = User(\" Sara \")\nuser.name = \"  Ali  \"\nprint(user.name)",
        "خروجی نمونه:\nAli",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1186,
        "Context Managers",
        "در این درس موضوع «Context Managers» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Context Managers: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Context Managers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Timer:\n    def __enter__(self):\n        print(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"stop\")\n        return False\n\nwith Timer():\n    print(\"inside block\")",
        "خروجی نمونه:\nstart\ninside block\nstop",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1187,
        "with Statement",
        "در این درس موضوع «with Statement» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["with Statement: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "with Statement: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Timer:\n    def __enter__(self):\n        print(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"stop\")\n        return False\n\nwith Timer():\n    print(\"inside block\")",
        "خروجی نمونه:\nstart\ninside block\nstop",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1188,
        "Context Manager Protocol",
        "در این درس موضوع «Context Manager Protocol» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Context Manager Protocol: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Context Manager Protocol: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Timer:\n    def __enter__(self):\n        print(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"stop\")\n        return False\n\nwith Timer():\n    print(\"inside block\")",
        "خروجی نمونه:\nstart\ninside block\nstop",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1189,
        "__enter__()",
        "در این درس موضوع «__enter__()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__enter__(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "__enter__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Timer:\n    def __enter__(self):\n        print(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"stop\")\n        return False\n\nwith Timer():\n    print(\"inside block\")",
        "خروجی نمونه:\nstart\ninside block\nstop",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1190,
        "__exit__()",
        "در این درس موضوع «__exit__()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__exit__(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "__exit__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Timer:\n    def __enter__(self):\n        print(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"stop\")\n        return False\n\nwith Timer():\n    print(\"inside block\")",
        "خروجی نمونه:\nstart\ninside block\nstop",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1191,
        "contextlib Module",
        "در این درس موضوع «contextlib Module» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["contextlib Module: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "contextlib Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import contextmanager\n\n@contextmanager\ndef managed(name):\n    print(\"enter\", name)\n    try:\n        yield name.upper()\n    finally:\n        print(\"exit\", name)\n\nwith managed(\"demo\") as value:\n    print(\"value:\", value)",
        "خروجی نمونه:\nenter demo\nvalue: DEMO\nexit demo",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1192,
        "contextmanager()",
        "در این درس موضوع «contextmanager()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["contextmanager(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "contextmanager(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import contextmanager\n\n@contextmanager\ndef managed(name):\n    print(\"enter\", name)\n    try:\n        yield name.upper()\n    finally:\n        print(\"exit\", name)\n\nwith managed(\"demo\") as value:\n    print(\"value:\", value)",
        "خروجی نمونه:\nenter demo\nvalue: DEMO\nexit demo",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1193,
        "asynccontextmanager()",
        "در این درس موضوع «asynccontextmanager()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asynccontextmanager(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "asynccontextmanager(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\nfrom contextlib import asynccontextmanager\n\n@asynccontextmanager\nasync def connection():\n    print(\"open\")\n    yield \"conn\"\n    print(\"close\")\n\nasync def main():\n    async with connection() as value:\n        print(\"using\", value)\n\nasyncio.run(main())",
        "خروجی نمونه:\nopen\nusing conn\nclose",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1194,
        "closing()",
        "در این درس موضوع «closing()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["closing(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "closing(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import closing\nimport io\n\nwith closing(io.StringIO(\"data\")) as stream:\n    print(stream.read())",
        "خروجی نمونه:\ndata",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1195,
        "suppress()",
        "در این درس موضوع «suppress()» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["suppress(): جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "suppress(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import suppress\n\nwith suppress(FileNotFoundError):\n    open(\"missing.txt\")\nprint(\"continues after suppressed error\")",
        "خروجی نمونه:\ncontinues after suppressed error",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1196,
        "ExitStack",
        "در این درس موضوع «ExitStack» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ExitStack: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "ExitStack: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import ExitStack\n\nwith ExitStack() as stack:\n    first = stack.enter_context(open(\"a.txt\", \"w\"))\n    second = stack.enter_context(open(\"b.txt\", \"w\"))\n    first.write(\"data\")\nprint(\"resources closed\")",
        "خروجی نمونه:\nresources closed",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1197,
        "AsyncExitStack",
        "در این درس موضوع «AsyncExitStack» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["AsyncExitStack: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "AsyncExitStack: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\nfrom contextlib import asynccontextmanager\n\n@asynccontextmanager\nasync def connection():\n    print(\"open\")\n    yield \"conn\"\n    print(\"close\")\n\nasync def main():\n    async with connection() as value:\n        print(\"using\", value)\n\nasyncio.run(main())",
        "خروجی نمونه:\nopen\nusing conn\nclose",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1198,
        "Custom Context Managers",
        "در این درس موضوع «Custom Context Managers» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Custom Context Managers: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Custom Context Managers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Timer:\n    def __enter__(self):\n        print(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"stop\")\n        return False\n\nwith Timer():\n    print(\"inside block\")",
        "خروجی نمونه:\nstart\ninside block\nstop",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1199,
        "Resource Management",
        "در این درس موضوع «Resource Management» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Resource Management: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Resource Management: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import ExitStack\n\nwith ExitStack() as stack:\n    first = stack.enter_context(open(\"a.txt\", \"w\"))\n    second = stack.enter_context(open(\"b.txt\", \"w\"))\n    first.write(\"data\")\nprint(\"resources closed\")",
        "خروجی نمونه:\nresources closed",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

    add(1200,
        "Decorator and Context Manager Best Practices",
        "در این درس موضوع «Decorator and Context Manager Best Practices» را در بخش «دکوراتورها، مدیران زمینه و مدیریت منابع» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decorator and Context Manager Best Practices: جایگاه و کاربرد این موضوع را در «دکوراتورها، مدیران زمینه و مدیریت منابع» تشخیص دهید.", "Decorator and Context Manager Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: دکوراتورها، مدیران زمینه و مدیریت منابع را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from contextlib import ExitStack\n\nwith ExitStack() as stack:\n    first = stack.enter_context(open(\"a.txt\", \"w\"))\n    second = stack.enter_context(open(\"b.txt\", \"w\"))\n    first.write(\"data\")\nprint(\"resources closed\")",
        "خروجی نمونه:\nresources closed",
        "برای دکوراتورها از functools.wraps و برای منابع از with و contextlib استفاده کنید.",
        "python");

})();
