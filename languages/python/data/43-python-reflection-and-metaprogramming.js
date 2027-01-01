(function () {
    const add = pythonGroup("43. Python Reflection and Metaprogramming");

    add(1261,
        "Introduction to Metaprogramming",
        "در این درس موضوع «Introduction to Metaprogramming» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Metaprogramming: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Introduction to Metaprogramming: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def greet(self):\n        return \"hello\"\n\nuser = User()\nprint(type(user).__name__)\nprint(hasattr(user, \"greet\"))\nprint([name for name in dir(user) if not name.startswith(\"_\")])",
        "خروجی نمونه:\nUser\nTrue\n['greet']",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1262,
        "Reflection",
        "در این درس موضوع «Reflection» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reflection: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Reflection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def greet(self):\n        return \"hello\"\n\nuser = User()\nprint(type(user).__name__)\nprint(hasattr(user, \"greet\"))\nprint([name for name in dir(user) if not name.startswith(\"_\")])",
        "خروجی نمونه:\nUser\nTrue\n['greet']",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1263,
        "Introspection",
        "در این درس موضوع «Introspection» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introspection: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Introspection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def greet(self):\n        return \"hello\"\n\nuser = User()\nprint(type(user).__name__)\nprint(hasattr(user, \"greet\"))\nprint([name for name in dir(user) if not name.startswith(\"_\")])",
        "خروجی نمونه:\nUser\nTrue\n['greet']",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1264,
        "Runtime Type Inspection",
        "در این درس موضوع «Runtime Type Inspection» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Runtime Type Inspection: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Runtime Type Inspection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    def greet(self):\n        return \"hello\"\n\nuser = User()\nprint(type(user).__name__)\nprint(hasattr(user, \"greet\"))\nprint([name for name in dir(user) if not name.startswith(\"_\")])",
        "خروجی نمونه:\nUser\nTrue\n['greet']",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1265,
        "inspect Module",
        "در این درس موضوع «inspect Module» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["inspect Module: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "inspect Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import inspect\n\ndef example(a, b=2):\n    return a + b\n\nprint(inspect.isfunction(example), inspect.signature(example))",
        "خروجی نمونه:\nTrue (a, b=2)",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1266,
        "inspect.signature()",
        "در این درس موضوع «inspect.signature()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["inspect.signature(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "inspect.signature(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import inspect\n\ndef greet(name: str, times: int = 1) -> str:\n    return name * times\n\nsignature = inspect.signature(greet)\nprint(signature)\nprint(list(signature.parameters))",
        "خروجی نمونه:\n(name: str, times: int = 1) -> str\n['name', 'times']",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1267,
        "inspect.getmembers()",
        "در این درس موضوع «inspect.getmembers()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["inspect.getmembers(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "inspect.getmembers(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import inspect\nclass Sample:\n    value = 10\n    def method(self):\n        return 1\n\nprint([name for name, _ in inspect.getmembers(Sample) if not name.startswith(\"__\")][:2])",
        "خروجی نمونه:\n['method', 'value']",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1268,
        "inspect.getsource()",
        "در این درس موضوع «inspect.getsource()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["inspect.getsource(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "inspect.getsource(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import inspect\ndef add(a, b):\n    return a + b\n\nprint(inspect.getsource(add).strip().splitlines()[-1])",
        "خروجی نمونه:\nreturn a + b",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1269,
        "callable()",
        "در این درس موضوع «callable()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["callable(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "callable(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Runner:\n    def __call__(self):\n        return \"running\"\n\ndef func():\n    return \"function\"\n\nprint(callable(func), callable(Runner()), callable(10))",
        "خروجی نمونه:\nTrue True False",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1270,
        "globals()",
        "در این درس موضوع «globals()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["globals(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "globals(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "global_value = 10\ndef show():\n    local_value = 20\n    print(\"local_value\" in locals())\n    print(\"global_value\" in globals())\n    return local_value\n\nprint(show())",
        "خروجی نمونه:\nTrue\nTrue\n20",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1271,
        "locals()",
        "در این درس موضوع «locals()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["locals(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "locals(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "global_value = 10\ndef show():\n    local_value = 20\n    print(\"local_value\" in locals())\n    print(\"global_value\" in globals())\n    return local_value\n\nprint(show())",
        "خروجی نمونه:\nTrue\nTrue\n20",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1272,
        "compile()",
        "در این درس موضوع «compile()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["compile(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "compile(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "source = \"result = 6 * 7\"\ncode = compile(source, \"<lesson>\", \"exec\")\nnamespace = {}\nexec(code, namespace)\nprint(namespace[\"result\"])",
        "خروجی نمونه:\n42",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1273,
        "eval()",
        "در این درس موضوع «eval()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["eval(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "eval(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "expression = \"2 ** 10\"\nprint(eval(expression))\nnamespace = {}\nexec(\"value = 5 * 5\", namespace)\nprint(namespace[\"value\"])\nprint(\"Never eval or exec untrusted input.\")",
        "خروجی نمونه:\n1024\n25\nNever eval or exec untrusted input.",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1274,
        "exec()",
        "در این درس موضوع «exec()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["exec(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "exec(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "expression = \"2 ** 10\"\nprint(eval(expression))\nnamespace = {}\nexec(\"value = 5 * 5\", namespace)\nprint(namespace[\"value\"])\nprint(\"Never eval or exec untrusted input.\")",
        "خروجی نمونه:\n1024\n25\nNever eval or exec untrusted input.",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1275,
        "Dynamic Code Execution",
        "در این درس موضوع «Dynamic Code Execution» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dynamic Code Execution: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Dynamic Code Execution: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "expression = \"2 ** 10\"\nprint(eval(expression))\nnamespace = {}\nexec(\"value = 5 * 5\", namespace)\nprint(namespace[\"value\"])\nprint(\"Never eval or exec untrusted input.\")",
        "خروجی نمونه:\n1024\n25\nNever eval or exec untrusted input.",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1276,
        "Dynamic Attribute Access",
        "در این درس موضوع «Dynamic Attribute Access» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dynamic Attribute Access: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Dynamic Attribute Access: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    pass\n\nuser = User()\nsetattr(user, \"name\", \"Sara\")\nprint(getattr(user, \"name\"))\ndelattr(user, \"name\")\nprint(hasattr(user, \"name\"))",
        "خروجی نمونه:\nSara\nFalse",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1277,
        "setattr()",
        "در این درس موضوع «setattr()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["setattr(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "setattr(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    pass\n\nuser = User()\nsetattr(user, \"name\", \"Sara\")\nprint(getattr(user, \"name\"))\ndelattr(user, \"name\")\nprint(hasattr(user, \"name\"))",
        "خروجی نمونه:\nSara\nFalse",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1278,
        "getattr()",
        "در این درس موضوع «getattr()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["getattr(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "getattr(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    pass\n\nuser = User()\nsetattr(user, \"name\", \"Sara\")\nprint(getattr(user, \"name\"))\ndelattr(user, \"name\")\nprint(hasattr(user, \"name\"))",
        "خروجی نمونه:\nSara\nFalse",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1279,
        "delattr()",
        "در این درس موضوع «delattr()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["delattr(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "delattr(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class User:\n    pass\n\nuser = User()\nsetattr(user, \"name\", \"Sara\")\nprint(getattr(user, \"name\"))\ndelattr(user, \"name\")\nprint(hasattr(user, \"name\"))",
        "خروجی نمونه:\nSara\nFalse",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1280,
        "Descriptors",
        "در این درس موضوع «Descriptors» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Descriptors: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Descriptors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Positive:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return getattr(instance, \"_\" + self.name)\n    def __set__(self, instance, value):\n        if value <= 0:\n            raise ValueError(\"must be positive\")\n        setattr(instance, \"_\" + self.name, value)\n\nclass Product:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nproduct = Product(100)\nprint(product.price)\ntry:\n    product.price = -5\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n100\nmust be positive",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1281,
        "Descriptor Protocol",
        "در این درس موضوع «Descriptor Protocol» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Descriptor Protocol: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Descriptor Protocol: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Positive:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return getattr(instance, \"_\" + self.name)\n    def __set__(self, instance, value):\n        if value <= 0:\n            raise ValueError(\"must be positive\")\n        setattr(instance, \"_\" + self.name, value)\n\nclass Product:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nproduct = Product(100)\nprint(product.price)\ntry:\n    product.price = -5\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n100\nmust be positive",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1282,
        "__get__()",
        "در این درس موضوع «__get__()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__get__(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "__get__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Lowercase:\n    def __get__(self, instance, owner):\n        return instance._name.lower()\n\nclass User:\n    name = Lowercase()\n    def __init__(self, name):\n        self._name = name\n\nprint(User(\"SARA\").name)",
        "خروجی نمونه:\nsara",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1283,
        "__set__()",
        "در این درس موضوع «__set__()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__set__(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "__set__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Positive:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return getattr(instance, \"_\" + self.name)\n    def __set__(self, instance, value):\n        if value <= 0:\n            raise ValueError(\"must be positive\")\n        setattr(instance, \"_\" + self.name, value)\n\nclass Product:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nproduct = Product(100)\nprint(product.price)\ntry:\n    product.price = -5\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n100\nmust be positive",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1284,
        "__delete__()",
        "در این درس موضوع «__delete__()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__delete__(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "__delete__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Positive:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return getattr(instance, \"_\" + self.name)\n    def __set__(self, instance, value):\n        if value <= 0:\n            raise ValueError(\"must be positive\")\n        setattr(instance, \"_\" + self.name, value)\n\nclass Product:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nproduct = Product(100)\nprint(product.price)\ntry:\n    product.price = -5\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n100\nmust be positive",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1285,
        "Data Descriptors",
        "در این درس موضوع «Data Descriptors» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Descriptors: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Data Descriptors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Positive:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return getattr(instance, \"_\" + self.name)\n    def __set__(self, instance, value):\n        if value <= 0:\n            raise ValueError(\"must be positive\")\n        setattr(instance, \"_\" + self.name, value)\n\nclass Product:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nproduct = Product(100)\nprint(product.price)\ntry:\n    product.price = -5\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n100\nmust be positive",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1286,
        "Non-Data Descriptors",
        "در این درس موضوع «Non-Data Descriptors» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Non-Data Descriptors: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Non-Data Descriptors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Positive:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return getattr(instance, \"_\" + self.name)\n    def __set__(self, instance, value):\n        if value <= 0:\n            raise ValueError(\"must be positive\")\n        setattr(instance, \"_\" + self.name, value)\n\nclass Product:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nproduct = Product(100)\nprint(product.price)\ntry:\n    product.price = -5\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n100\nmust be positive",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1287,
        "Metaclasses",
        "در این درس موضوع «Metaclasses» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Metaclasses: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Metaclasses: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Meta(type):\n    def __new__(mcls, name, bases, namespace):\n        namespace[\"kind\"] = \"generated\"\n        return super().__new__(mcls, name, bases, namespace)\n\nclass Service(metaclass=Meta):\n    pass\n\nprint(Service.kind, type(Service).__name__)",
        "خروجی نمونه:\ngenerated Meta",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1288,
        "type() as a Metaclass",
        "در این درس موضوع «type() as a Metaclass» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["type() as a Metaclass: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "type() as a Metaclass: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Meta(type):\n    def __new__(mcls, name, bases, namespace):\n        namespace[\"kind\"] = \"generated\"\n        return super().__new__(mcls, name, bases, namespace)\n\nclass Service(metaclass=Meta):\n    pass\n\nprint(Service.kind, type(Service).__name__)",
        "خروجی نمونه:\ngenerated Meta",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1289,
        "__init_subclass__()",
        "در این درس موضوع «__init_subclass__()» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["__init_subclass__(): جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "__init_subclass__(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Base:\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        cls.registered = True\n\nclass Child(Base):\n    pass\n\nprint(Child.registered)",
        "خروجی نمونه:\nTrue",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

    add(1290,
        "Metaprogramming Best Practices",
        "در این درس موضوع «Metaprogramming Best Practices» را در بخش «بازتاب، دسکریپتور و متاکلاس» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Metaprogramming Best Practices: جایگاه و کاربرد این موضوع را در «بازتاب، دسکریپتور و متاکلاس» تشخیص دهید.", "Metaprogramming Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بازتاب، دسکریپتور و متاکلاس را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Example:\n    \"\"\"Example class.\"\"\"\n    value = 1\n\nprint(Example.__name__, Example.__doc__)\nprint(vars(Example)[\"value\"])",
        "خروجی نمونه:\nExample Example class.\n1",
        "از eval و exec روی ورودی نامعتمد پرهیز کنید و متاپروگرم‌نویسی را تنها در صورت نیاز واقعی به‌کار ببرید.",
        "python");

})();
