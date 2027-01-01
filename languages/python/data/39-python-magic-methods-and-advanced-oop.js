(function () {
    const add = pythonGroup("39. Python Magic Methods and Advanced OOP");

    add(1141,
        "Introduction to Magic Methods",
        "در این درس موضوع «Introduction to Magic Methods» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Magic Methods: جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "Introduction to Magic Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __str__(self):\n        return f\"{self.amount} coins\"\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n    def __format__(self, spec):\n        return format(self.amount, spec) + \" coins\"\n\nvalue = Money(1250)\nprint(str(value), repr(value))\nprint(f\"{value:,}\")",
        "خروجی نمونه:\n1250 coins Money(1250)\n1,250 coins",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1142,
        "Special Methods",
        "در این درس موضوع «Special Methods» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Special Methods: جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "Special Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __str__(self):\n        return f\"{self.amount} coins\"\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n    def __format__(self, spec):\n        return format(self.amount, spec) + \" coins\"\n\nvalue = Money(1250)\nprint(str(value), repr(value))\nprint(f\"{value:,}\")",
        "خروجی نمونه:\n1250 coins Money(1250)\n1,250 coins",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1143,
        "Dunder Methods",
        "در این درس موضوع «Dunder Methods» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dunder Methods: جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "Dunder Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __str__(self):\n        return f\"{self.amount} coins\"\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n    def __format__(self, spec):\n        return format(self.amount, spec) + \" coins\"\n\nvalue = Money(1250)\nprint(str(value), repr(value))\nprint(f\"{value:,}\")",
        "خروجی نمونه:\n1250 coins Money(1250)\n1,250 coins",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1144,
        "__str__()",
        "در این درس موضوع «__str__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__str__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__str__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __str__(self):\n        return f\"{self.amount} coins\"\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n    def __format__(self, spec):\n        return format(self.amount, spec) + \" coins\"\n\nvalue = Money(1250)\nprint(str(value), repr(value))\nprint(f\"{value:,}\")",
        "خروجی نمونه:\n1250 coins Money(1250)\n1,250 coins",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1145,
        "__repr__()",
        "در این درس موضوع «__repr__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__repr__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__repr__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __str__(self):\n        return f\"{self.amount} coins\"\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n    def __format__(self, spec):\n        return format(self.amount, spec) + \" coins\"\n\nvalue = Money(1250)\nprint(str(value), repr(value))\nprint(f\"{value:,}\")",
        "خروجی نمونه:\n1250 coins Money(1250)\n1,250 coins",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1146,
        "__format__()",
        "در این درس موضوع «__format__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__format__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__format__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __str__(self):\n        return f\"{self.amount} coins\"\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n    def __format__(self, spec):\n        return format(self.amount, spec) + \" coins\"\n\nvalue = Money(1250)\nprint(str(value), repr(value))\nprint(f\"{value:,}\")",
        "خروجی نمونه:\n1250 coins Money(1250)\n1,250 coins",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1147,
        "__bytes__()",
        "در این درس موضوع «__bytes__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__bytes__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__bytes__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Token:\n    def __init__(self, value):\n        self.value = value\n    def __bytes__(self):\n        return self.value.encode(\"utf-8\")\n\nprint(bytes(Token(\"abc\")))",
        "خروجی نمونه:\nb'abc'",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1148,
        "__bool__()",
        "در این درس موضوع «__bool__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__bool__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__bool__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n    def __len__(self):\n        return len(self.songs)\n    def __bool__(self):\n        return len(self.songs) > 0\n    def __contains__(self, song):\n        return song in self.songs\n\nplaylist = Playlist([\"song1\", \"song2\"])\nprint(bool(playlist), len(playlist), \"song2\" in playlist)\nprint(bool(Playlist([])))",
        "خروجی نمونه:\nTrue 2 True\nFalse",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1149,
        "__len__()",
        "در این درس موضوع «__len__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__len__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__len__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n    def __len__(self):\n        return len(self.songs)\n    def __bool__(self):\n        return len(self.songs) > 0\n    def __contains__(self, song):\n        return song in self.songs\n\nplaylist = Playlist([\"song1\", \"song2\"])\nprint(bool(playlist), len(playlist), \"song2\" in playlist)\nprint(bool(Playlist([])))",
        "خروجی نمونه:\nTrue 2 True\nFalse",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1150,
        "__getitem__()",
        "در این درس موضوع «__getitem__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__getitem__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__getitem__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Box:\n    def __init__(self):\n        self.data = {}\n    def __getitem__(self, key):\n        return self.data[key]\n    def __setitem__(self, key, value):\n        self.data[key] = value\n    def __delitem__(self, key):\n        del self.data[key]\n\nbox = Box()\nbox[\"a\"] = 1\nprint(box[\"a\"])\ndel box[\"a\"]\nprint(box.data)",
        "خروجی نمونه:\n1\n{}",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1151,
        "__setitem__()",
        "در این درس موضوع «__setitem__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__setitem__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__setitem__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Box:\n    def __init__(self):\n        self.data = {}\n    def __getitem__(self, key):\n        return self.data[key]\n    def __setitem__(self, key, value):\n        self.data[key] = value\n    def __delitem__(self, key):\n        del self.data[key]\n\nbox = Box()\nbox[\"a\"] = 1\nprint(box[\"a\"])\ndel box[\"a\"]\nprint(box.data)",
        "خروجی نمونه:\n1\n{}",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1152,
        "__delitem__()",
        "در این درس موضوع «__delitem__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__delitem__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__delitem__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Box:\n    def __init__(self):\n        self.data = {}\n    def __getitem__(self, key):\n        return self.data[key]\n    def __setitem__(self, key, value):\n        self.data[key] = value\n    def __delitem__(self, key):\n        del self.data[key]\n\nbox = Box()\nbox[\"a\"] = 1\nprint(box[\"a\"])\ndel box[\"a\"]\nprint(box.data)",
        "خروجی نمونه:\n1\n{}",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1153,
        "__iter__()",
        "در این درس موضوع «__iter__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__iter__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__iter__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Countdown:\n    def __init__(self, start):\n        self.current = start\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value\n\nprint(list(Countdown(3)))",
        "خروجی نمونه:\n[3, 2, 1]",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1154,
        "__next__()",
        "در این درس موضوع «__next__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__next__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__next__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Countdown:\n    def __init__(self, start):\n        self.current = start\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value\n\nprint(list(Countdown(3)))",
        "خروجی نمونه:\n[3, 2, 1]",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1155,
        "__contains__()",
        "در این درس موضوع «__contains__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__contains__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__contains__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n    def __len__(self):\n        return len(self.songs)\n    def __bool__(self):\n        return len(self.songs) > 0\n    def __contains__(self, song):\n        return song in self.songs\n\nplaylist = Playlist([\"song1\", \"song2\"])\nprint(bool(playlist), len(playlist), \"song2\" in playlist)\nprint(bool(Playlist([])))",
        "خروجی نمونه:\nTrue 2 True\nFalse",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1156,
        "__call__()",
        "در این درس موضوع «__call__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__call__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__call__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Adder:\n    def __init__(self, n):\n        self.n = n\n    def __call__(self, value):\n        return value + self.n\n\nadd_five = Adder(5)\nprint(add_five(10), callable(add_five))",
        "خروجی نمونه:\n15 True",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1157,
        "__eq__()",
        "در این درس موضوع «__eq__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__eq__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__eq__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Version:\n    def __init__(self, number):\n        self.number = number\n    def __eq__(self, other):\n        return self.number == other.number\n    def __lt__(self, other):\n        return self.number < other.number\n    def __le__(self, other):\n        return self.number <= other.number\n    def __gt__(self, other):\n        return self.number > other.number\n    def __ge__(self, other):\n        return self.number >= other.number\n\nprint(Version(1) < Version(2), Version(2) == Version(2))\nprint(sorted([Version(3), Version(1), Version(2)], key=lambda v: v.number)[0].number)",
        "خروجی نمونه:\nTrue True\n1",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1158,
        "__lt__()",
        "در این درس موضوع «__lt__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__lt__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__lt__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Version:\n    def __init__(self, number):\n        self.number = number\n    def __eq__(self, other):\n        return self.number == other.number\n    def __lt__(self, other):\n        return self.number < other.number\n    def __le__(self, other):\n        return self.number <= other.number\n    def __gt__(self, other):\n        return self.number > other.number\n    def __ge__(self, other):\n        return self.number >= other.number\n\nprint(Version(1) < Version(2), Version(2) == Version(2))\nprint(sorted([Version(3), Version(1), Version(2)], key=lambda v: v.number)[0].number)",
        "خروجی نمونه:\nTrue True\n1",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1159,
        "__le__()",
        "در این درس موضوع «__le__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__le__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__le__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Version:\n    def __init__(self, number):\n        self.number = number\n    def __eq__(self, other):\n        return self.number == other.number\n    def __lt__(self, other):\n        return self.number < other.number\n    def __le__(self, other):\n        return self.number <= other.number\n    def __gt__(self, other):\n        return self.number > other.number\n    def __ge__(self, other):\n        return self.number >= other.number\n\nprint(Version(1) < Version(2), Version(2) == Version(2))\nprint(sorted([Version(3), Version(1), Version(2)], key=lambda v: v.number)[0].number)",
        "خروجی نمونه:\nTrue True\n1",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1160,
        "__gt__()",
        "در این درس موضوع «__gt__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__gt__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__gt__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Version:\n    def __init__(self, number):\n        self.number = number\n    def __eq__(self, other):\n        return self.number == other.number\n    def __lt__(self, other):\n        return self.number < other.number\n    def __le__(self, other):\n        return self.number <= other.number\n    def __gt__(self, other):\n        return self.number > other.number\n    def __ge__(self, other):\n        return self.number >= other.number\n\nprint(Version(1) < Version(2), Version(2) == Version(2))\nprint(sorted([Version(3), Version(1), Version(2)], key=lambda v: v.number)[0].number)",
        "خروجی نمونه:\nTrue True\n1",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1161,
        "__ge__()",
        "در این درس موضوع «__ge__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__ge__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__ge__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Version:\n    def __init__(self, number):\n        self.number = number\n    def __eq__(self, other):\n        return self.number == other.number\n    def __lt__(self, other):\n        return self.number < other.number\n    def __le__(self, other):\n        return self.number <= other.number\n    def __gt__(self, other):\n        return self.number > other.number\n    def __ge__(self, other):\n        return self.number >= other.number\n\nprint(Version(1) < Version(2), Version(2) == Version(2))\nprint(sorted([Version(3), Version(1), Version(2)], key=lambda v: v.number)[0].number)",
        "خروجی نمونه:\nTrue True\n1",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1162,
        "__add__()",
        "در این درس موضوع «__add__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__add__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__add__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __add__(self, other):\n        return Number(self.value + other.value)\n    def __sub__(self, other):\n        return Number(self.value - other.value)\n    def __mul__(self, other):\n        return Number(self.value * other.value)\n    def __truediv__(self, other):\n        return Number(self.value / other.value)\n    def __repr__(self):\n        return f\"Number({self.value})\"\n\nprint(Number(6) + Number(2), Number(6) - Number(2))\nprint(Number(6) * Number(2), Number(6) / Number(2))",
        "خروجی نمونه:\nNumber(8) Number(4)\nNumber(12) Number(3.0)",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1163,
        "__sub__()",
        "در این درس موضوع «__sub__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__sub__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__sub__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __add__(self, other):\n        return Number(self.value + other.value)\n    def __sub__(self, other):\n        return Number(self.value - other.value)\n    def __mul__(self, other):\n        return Number(self.value * other.value)\n    def __truediv__(self, other):\n        return Number(self.value / other.value)\n    def __repr__(self):\n        return f\"Number({self.value})\"\n\nprint(Number(6) + Number(2), Number(6) - Number(2))\nprint(Number(6) * Number(2), Number(6) / Number(2))",
        "خروجی نمونه:\nNumber(8) Number(4)\nNumber(12) Number(3.0)",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1164,
        "__mul__()",
        "در این درس موضوع «__mul__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__mul__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__mul__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __add__(self, other):\n        return Number(self.value + other.value)\n    def __sub__(self, other):\n        return Number(self.value - other.value)\n    def __mul__(self, other):\n        return Number(self.value * other.value)\n    def __truediv__(self, other):\n        return Number(self.value / other.value)\n    def __repr__(self):\n        return f\"Number({self.value})\"\n\nprint(Number(6) + Number(2), Number(6) - Number(2))\nprint(Number(6) * Number(2), Number(6) / Number(2))",
        "خروجی نمونه:\nNumber(8) Number(4)\nNumber(12) Number(3.0)",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1165,
        "__truediv__()",
        "در این درس موضوع «__truediv__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__truediv__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__truediv__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __add__(self, other):\n        return Number(self.value + other.value)\n    def __sub__(self, other):\n        return Number(self.value - other.value)\n    def __mul__(self, other):\n        return Number(self.value * other.value)\n    def __truediv__(self, other):\n        return Number(self.value / other.value)\n    def __repr__(self):\n        return f\"Number({self.value})\"\n\nprint(Number(6) + Number(2), Number(6) - Number(2))\nprint(Number(6) * Number(2), Number(6) / Number(2))",
        "خروجی نمونه:\nNumber(8) Number(4)\nNumber(12) Number(3.0)",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1166,
        "__enter__()",
        "در این درس موضوع «__enter__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__enter__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__enter__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Resource:\n    def __enter__(self):\n        print(\"open resource\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"close resource\")\n        return False\n\nwith Resource() as resource:\n    print(\"working\")",
        "خروجی نمونه:\nopen resource\nworking\nclose resource",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1167,
        "__exit__()",
        "در این درس موضوع «__exit__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__exit__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__exit__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Resource:\n    def __enter__(self):\n        print(\"open resource\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print(\"close resource\")\n        return False\n\nwith Resource() as resource:\n    print(\"working\")",
        "خروجی نمونه:\nopen resource\nworking\nclose resource",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1168,
        "__getattr__()",
        "در این درس موضوع «__getattr__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__getattr__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__getattr__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Config:\n    def __getattr__(self, name):\n        return f\"default-{name}\"\n    def __setattr__(self, name, value):\n        print(\"setting\", name)\n        object.__setattr__(self, name, value)\n\nconfig = Config()\nconfig.mode = \"dark\"\nprint(config.mode, config.missing)",
        "خروجی نمونه:\nsetting mode\ndark default-missing",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1169,
        "__getattribute__()",
        "در این درس موضوع «__getattribute__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__getattribute__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__getattribute__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Config:\n    def __getattr__(self, name):\n        return f\"default-{name}\"\n    def __setattr__(self, name, value):\n        print(\"setting\", name)\n        object.__setattr__(self, name, value)\n\nconfig = Config()\nconfig.mode = \"dark\"\nprint(config.mode, config.missing)",
        "خروجی نمونه:\nsetting mode\ndark default-missing",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

    add(1170,
        "__setattr__()",
        "در این درس موضوع «__setattr__()» را در بخش «متدهای جادویی و پروتکل‌های شیء» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__setattr__(): جایگاه و کاربرد این موضوع را در «متدهای جادویی و پروتکل‌های شیء» تشخیص دهید.", "__setattr__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متدهای جادویی و پروتکل‌های شیء را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Config:\n    def __getattr__(self, name):\n        return f\"default-{name}\"\n    def __setattr__(self, name, value):\n        print(\"setting\", name)\n        object.__setattr__(self, name, value)\n\nconfig = Config()\nconfig.mode = \"dark\"\nprint(config.mode, config.missing)",
        "خروجی نمونه:\nsetting mode\ndark default-missing",
        "متدهای جادویی باید رفتار مورد انتظار پایتون را رعایت کنند و پیاده‌سازی __repr__ برای اشیای عمومی مفید است.",
        "python");

})();
