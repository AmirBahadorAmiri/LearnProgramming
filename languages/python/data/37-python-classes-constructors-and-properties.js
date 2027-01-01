(function () {
    const add = pythonGroup("37. Python Classes, Constructors and Properties");

    add(1081,
        "Class Constructors",
        "در این درس موضوع «Class Constructors» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Class Constructors: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Class Constructors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Product:\n    def __new__(cls, name, price=0):\n        print(\"creating instance\")\n        return super().__new__(cls)\n    def __init__(self, name, price=0):\n        self.name = name\n        self.price = price\n\nitem = Product(\"Book\", 50)\nprint(item.name, item.price)",
        "خروجی نمونه:\ncreating instance\nBook 50",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1082,
        "__new__() Method",
        "در این درس موضوع «__new__() Method» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__new__() Method: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "__new__() Method: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Product:\n    def __new__(cls, name, price=0):\n        print(\"creating instance\")\n        return super().__new__(cls)\n    def __init__(self, name, price=0):\n        self.name = name\n        self.price = price\n\nitem = Product(\"Book\", 50)\nprint(item.name, item.price)",
        "خروجی نمونه:\ncreating instance\nBook 50",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1083,
        "__init__() Method",
        "در این درس موضوع «__init__() Method» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__init__() Method: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "__init__() Method: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Product:\n    def __new__(cls, name, price=0):\n        print(\"creating instance\")\n        return super().__new__(cls)\n    def __init__(self, name, price=0):\n        self.name = name\n        self.price = price\n\nitem = Product(\"Book\", 50)\nprint(item.name, item.price)",
        "خروجی نمونه:\ncreating instance\nBook 50",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1084,
        "Constructor Parameters",
        "در این درس موضوع «Constructor Parameters» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Constructor Parameters: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Constructor Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Product:\n    def __new__(cls, name, price=0):\n        print(\"creating instance\")\n        return super().__new__(cls)\n    def __init__(self, name, price=0):\n        self.name = name\n        self.price = price\n\nitem = Product(\"Book\", 50)\nprint(item.name, item.price)",
        "خروجی نمونه:\ncreating instance\nBook 50",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1085,
        "Default Constructor Arguments",
        "در این درس موضوع «Default Constructor Arguments» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Default Constructor Arguments: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Default Constructor Arguments: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Product:\n    def __new__(cls, name, price=0):\n        print(\"creating instance\")\n        return super().__new__(cls)\n    def __init__(self, name, price=0):\n        self.name = name\n        self.price = price\n\nitem = Product(\"Book\", 50)\nprint(item.name, item.price)",
        "خروجی نمونه:\ncreating instance\nBook 50",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1086,
        "Object Initialization",
        "در این درس موضوع «Object Initialization» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Object Initialization: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Object Initialization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Product:\n    def __new__(cls, name, price=0):\n        print(\"creating instance\")\n        return super().__new__(cls)\n    def __init__(self, name, price=0):\n        self.name = name\n        self.price = price\n\nitem = Product(\"Book\", 50)\nprint(item.name, item.price)",
        "خروجی نمونه:\ncreating instance\nBook 50",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1087,
        "Object Finalization",
        "در این درس موضوع «Object Finalization» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Object Finalization: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Object Finalization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Resource:\n    def __init__(self, name):\n        self.name = name\n    def __del__(self):\n        print(\"released\", self.name)\n\ndef use():\n    resource = Resource(\"demo\")\n    print(\"using\", resource.name)\n\nuse()\nprint(\"finished\")",
        "خروجی نمونه:\nusing demo\nreleased demo\nfinished",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1088,
        "__del__() Method",
        "در این درس موضوع «__del__() Method» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__del__() Method: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "__del__() Method: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Resource:\n    def __init__(self, name):\n        self.name = name\n    def __del__(self):\n        print(\"released\", self.name)\n\ndef use():\n    resource = Resource(\"demo\")\n    print(\"using\", resource.name)\n\nuse()\nprint(\"finished\")",
        "خروجی نمونه:\nusing demo\nreleased demo\nfinished",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1089,
        "Class Methods",
        "در این درس موضوع «Class Methods» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Class Methods: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Class Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Temperature:\n    unit = \"C\"\n    def __init__(self, value):\n        self.value = value\n    @classmethod\n    def from_fahrenheit(cls, value):\n        return cls((value - 32) * 5 / 9)\n    @staticmethod\n    def is_freezing(value):\n        return value <= 0\n\nprint(Temperature.from_fahrenheit(212).value)\nprint(Temperature.is_freezing(-5))",
        "خروجی نمونه:\n100.0\nTrue",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1090,
        "@classmethod",
        "در این درس موضوع «@classmethod» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["@classmethod: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "@classmethod: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Temperature:\n    unit = \"C\"\n    def __init__(self, value):\n        self.value = value\n    @classmethod\n    def from_fahrenheit(cls, value):\n        return cls((value - 32) * 5 / 9)\n    @staticmethod\n    def is_freezing(value):\n        return value <= 0\n\nprint(Temperature.from_fahrenheit(212).value)\nprint(Temperature.is_freezing(-5))",
        "خروجی نمونه:\n100.0\nTrue",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1091,
        "Static Methods",
        "در این درس موضوع «Static Methods» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Static Methods: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Static Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Temperature:\n    unit = \"C\"\n    def __init__(self, value):\n        self.value = value\n    @classmethod\n    def from_fahrenheit(cls, value):\n        return cls((value - 32) * 5 / 9)\n    @staticmethod\n    def is_freezing(value):\n        return value <= 0\n\nprint(Temperature.from_fahrenheit(212).value)\nprint(Temperature.is_freezing(-5))",
        "خروجی نمونه:\n100.0\nTrue",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1092,
        "@staticmethod",
        "در این درس موضوع «@staticmethod» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["@staticmethod: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "@staticmethod: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Temperature:\n    unit = \"C\"\n    def __init__(self, value):\n        self.value = value\n    @classmethod\n    def from_fahrenheit(cls, value):\n        return cls((value - 32) * 5 / 9)\n    @staticmethod\n    def is_freezing(value):\n        return value <= 0\n\nprint(Temperature.from_fahrenheit(212).value)\nprint(Temperature.is_freezing(-5))",
        "خروجی نمونه:\n100.0\nTrue",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1093,
        "Properties",
        "در این درس موضوع «Properties» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Properties: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Properties: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1094,
        "@property Decorator",
        "در این درس موضوع «@property Decorator» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["@property Decorator: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "@property Decorator: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1095,
        "Property Getters",
        "در این درس موضوع «Property Getters» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Property Getters: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Property Getters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1096,
        "Property Setters",
        "در این درس موضوع «Property Setters» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Property Setters: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Property Setters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1097,
        "Property Deleters",
        "در این درس موضوع «Property Deleters» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Property Deleters: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Property Deleters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1098,
        "Read-Only Properties",
        "در این درس موضوع «Read-Only Properties» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Read-Only Properties: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Read-Only Properties: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1099,
        "Attribute Validation",
        "در این درس موضوع «Attribute Validation» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Attribute Validation: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Attribute Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n    @balance.deleter\n    def balance(self):\n        self._balance = 0\n\naccount = Account(100)\naccount.balance = 250\nprint(account.balance)\ntry:\n    account.balance = -1\nexcept ValueError as exc:\n    print(exc)\ndel account.balance\nprint(account.balance)",
        "خروجی نمونه:\n250\nbalance cannot be negative\n0",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1100,
        "Private Attribute Conventions",
        "در این درس موضوع «Private Attribute Conventions» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Private Attribute Conventions: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Private Attribute Conventions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def __init__(self, name, password):\n        self.name = name          # public\n        self._token = \"abc\"       # protected by convention\n        self.__secret = password  # name mangled\n\nuser = User(\"Sara\", \"1234\")\nprint(user.name, user._token)\nprint(user._User__secret)\nprint(hasattr(user, \"__secret\"))",
        "خروجی نمونه:\nSara abc\n1234\nFalse",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1101,
        "Name Mangling",
        "در این درس موضوع «Name Mangling» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Name Mangling: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Name Mangling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def __init__(self, name, password):\n        self.name = name          # public\n        self._token = \"abc\"       # protected by convention\n        self.__secret = password  # name mangled\n\nuser = User(\"Sara\", \"1234\")\nprint(user.name, user._token)\nprint(user._User__secret)\nprint(hasattr(user, \"__secret\"))",
        "خروجی نمونه:\nSara abc\n1234\nFalse",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1102,
        "Public Attributes",
        "در این درس موضوع «Public Attributes» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Public Attributes: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Public Attributes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def __init__(self, name, password):\n        self.name = name          # public\n        self._token = \"abc\"       # protected by convention\n        self.__secret = password  # name mangled\n\nuser = User(\"Sara\", \"1234\")\nprint(user.name, user._token)\nprint(user._User__secret)\nprint(hasattr(user, \"__secret\"))",
        "خروجی نمونه:\nSara abc\n1234\nFalse",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1103,
        "Protected Attribute Conventions",
        "در این درس موضوع «Protected Attribute Conventions» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Protected Attribute Conventions: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Protected Attribute Conventions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def __init__(self, name, password):\n        self.name = name          # public\n        self._token = \"abc\"       # protected by convention\n        self.__secret = password  # name mangled\n\nuser = User(\"Sara\", \"1234\")\nprint(user.name, user._token)\nprint(user._User__secret)\nprint(hasattr(user, \"__secret\"))",
        "خروجی نمونه:\nSara abc\n1234\nFalse",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1104,
        "Private Attribute Conventions",
        "در این درس موضوع «Private Attribute Conventions» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Private Attribute Conventions: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Private Attribute Conventions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def __init__(self, name, password):\n        self.name = name          # public\n        self._token = \"abc\"       # protected by convention\n        self.__secret = password  # name mangled\n\nuser = User(\"Sara\", \"1234\")\nprint(user.name, user._token)\nprint(user._User__secret)\nprint(hasattr(user, \"__secret\"))",
        "خروجی نمونه:\nSara abc\n1234\nFalse",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1105,
        "Class Decorators",
        "در این درس موضوع «Class Decorators» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Class Decorators: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Class Decorators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from dataclasses import dataclass\n\n@dataclass\nclass User:\n    \"\"\"A simple user record.\"\"\"\n    name: str\n    age: int\n\nprint(User.__doc__)\nprint(User.__annotations__)\nprint(User(\"Sara\", 25))",
        "خروجی نمونه:\nA simple user record.\n{'name': <class 'str'>, 'age': <class 'int'>}\nUser(name='Sara', age=25)",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1106,
        "Class Documentation",
        "در این درس موضوع «Class Documentation» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Class Documentation: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Class Documentation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from dataclasses import dataclass\n\n@dataclass\nclass User:\n    \"\"\"A simple user record.\"\"\"\n    name: str\n    age: int\n\nprint(User.__doc__)\nprint(User.__annotations__)\nprint(User(\"Sara\", 25))",
        "خروجی نمونه:\nA simple user record.\n{'name': <class 'str'>, 'age': <class 'int'>}\nUser(name='Sara', age=25)",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1107,
        "Class Annotations",
        "در این درس موضوع «Class Annotations» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Class Annotations: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Class Annotations: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from dataclasses import dataclass\n\n@dataclass\nclass User:\n    \"\"\"A simple user record.\"\"\"\n    name: str\n    age: int\n\nprint(User.__doc__)\nprint(User.__annotations__)\nprint(User(\"Sara\", 25))",
        "خروجی نمونه:\nA simple user record.\n{'name': <class 'str'>, 'age': <class 'int'>}\nUser(name='Sara', age=25)",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1108,
        "Dynamic Attributes",
        "در این درس موضوع «Dynamic Attributes» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dynamic Attributes: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Dynamic Attributes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Point:\n    __slots__ = (\"x\", \"y\")\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\npoint = Point(2, 3)\nprint(point.x, point.y)\ntry:\n    point.z = 4\nexcept AttributeError as exc:\n    print(\"no dynamic attributes\")",
        "خروجی نمونه:\n2 3\nno dynamic attributes",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1109,
        "__slots__",
        "در این درس موضوع «__slots__» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__slots__: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "__slots__: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Point:\n    __slots__ = (\"x\", \"y\")\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\npoint = Point(2, 3)\nprint(point.x, point.y)\ntry:\n    point.z = 4\nexcept AttributeError as exc:\n    print(\"no dynamic attributes\")",
        "خروجی نمونه:\n2 3\nno dynamic attributes",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

    add(1110,
        "Object Initialization Best Practices",
        "در این درس موضوع «Object Initialization Best Practices» را در بخش «سازنده‌ها، property، دسترسی و slots» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Object Initialization Best Practices: جایگاه و کاربرد این موضوع را در «سازنده‌ها، property، دسترسی و slots» تشخیص دهید.", "Object Initialization Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سازنده‌ها، property، دسترسی و slots را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Task:\n    def __init__(self, title, done=False):\n        self.title = title\n        self.done = done\n\ntask = Task(\"study\")\nprint(task.title, task.done)",
        "خروجی نمونه:\nstudy False",
        "از property برای کنترل دسترسی و اعتبارسنجی استفاده کنید و __slots__ را فقط پس از سنجش نیاز به‌کار ببرید.",
        "python");

})();
