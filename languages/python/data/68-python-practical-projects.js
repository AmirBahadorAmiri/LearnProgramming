(function () {
    const add = pythonGroup("68. Python Practical Projects");

    add(2011,
        "Hello World Application",
        "در این درس موضوع «Hello World Application» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Hello World Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Hello World Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "def main():\n    print(\"Hello, World!\")\n\nif __name__ == \"__main__\":\n    main()",
        "خروجی نمونه:\nHello, World!",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2012,
        "Command-Line Calculator",
        "در این درس موضوع «Command-Line Calculator» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Command-Line Calculator: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Command-Line Calculator: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "def calculate(a, op, b):\n    operations = {\n        \"+\": lambda x, y: x + y,\n        \"-\": lambda x, y: x - y,\n        \"*\": lambda x, y: x * y,\n        \"/\": lambda x, y: x / y,\n    }\n    if op not in operations:\n        raise ValueError(\"unsupported operator\")\n    return operations[op](a, b)\n\nprint(calculate(6, \"*\", 7))\nprint(calculate(10, \"+\", 5))\n# For CLI input use argparse with a, op and b arguments.",
        "خروجی نمونه:\n42\n15",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2013,
        "Number Guessing Game",
        "در این درس موضوع «Number Guessing Game» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Number Guessing Game: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Number Guessing Game: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "secret = 7\nfor guess in (5, 8, 7):\n    if guess < secret:\n        print(guess, \"too low\")\n    elif guess > secret:\n        print(guess, \"too high\")\n    else:\n        print(guess, \"correct\")\n        break",
        "خروجی نمونه:\n5 too low\n8 too high\n7 correct",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2014,
        "Unit Converter",
        "در این درس موضوع «Unit Converter» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Unit Converter: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Unit Converter: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "def km_to_miles(km):\n    return round(km * 0.621371, 2)\n\ndef celsius_to_fahrenheit(celsius):\n    return celsius * 9 / 5 + 32\n\nprint(km_to_miles(10))\nprint(celsius_to_fahrenheit(0))",
        "خروجی نمونه:\n6.21\n32.0",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2015,
        "Currency Converter",
        "در این درس موضوع «Currency Converter» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Currency Converter: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Currency Converter: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "rates = {\"USD\": 1.0, \"EUR\": 0.92, \"GBP\": 0.79}\n\ndef convert(amount, source, target):\n    usd = amount / rates[source]\n    return round(usd * rates[target], 2)\n\nprint(convert(100, \"USD\", \"EUR\"))\nprint(convert(92, \"EUR\", \"USD\"))",
        "خروجی نمونه:\n92.0\n100.0",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2016,
        "Random Password Generator",
        "در این درس موضوع «Random Password Generator» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Random Password Generator: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Random Password Generator: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import secrets\nimport string\n\nalphabet = string.ascii_letters + string.digits\npassword = (\n    secrets.choice(string.ascii_uppercase)\n    + secrets.choice(string.digits)\n    + \"\".join(secrets.choice(alphabet) for _ in range(10))\n)\nprint(len(password), any(char.isdigit() for char in password), any(char.isupper() for char in password))",
        "خروجی نمونه:\n12 True True",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2017,
        "To-Do List Application",
        "در این درس موضوع «To-Do List Application» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["To-Do List Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "To-Do List Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "tasks = []\n\ndef add_task(title):\n    tasks.append({\"title\": title, \"done\": False})\n\ndef complete(index):\n    tasks[index][\"done\"] = True\n\nadd_task(\"study\")\nadd_task(\"exercise\")\ncomplete(0)\nprint(tasks)",
        "خروجی نمونه:\n[{'title': 'study', 'done': True}, {'title': 'exercise', 'done': False}]",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2018,
        "Notes Application",
        "در این درس موضوع «Notes Application» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Notes Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Notes Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import json\nimport tempfile\nfrom pathlib import Path\n\nnotes = {\"1\": \"Buy milk\", \"2\": \"Study Python\"}\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"notes.json\"\n    path.write_text(json.dumps(notes, ensure_ascii=False), encoding=\"utf-8\")\n    loaded = json.loads(path.read_text(encoding=\"utf-8\"))\nprint(loaded[\"2\"])",
        "خروجی نمونه:\nStudy Python",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2019,
        "Contact Management System",
        "در این درس موضوع «Contact Management System» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Contact Management System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Contact Management System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "contacts = {}\n\ndef add_contact(name, phone):\n    contacts[name] = phone\n\ndef find_contact(name):\n    return contacts.get(name, \"not found\")\n\nadd_contact(\"Sara\", \"09120000000\")\nprint(find_contact(\"Sara\"))\nprint(find_contact(\"Ali\"))",
        "خروجی نمونه:\n09120000000\nnot found",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2020,
        "Student Management System",
        "در این درس موضوع «Student Management System» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Student Management System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Student Management System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    scores: list[int]\n\n    def average(self):\n        return sum(self.scores) / len(self.scores)\n\nstudents = [Student(\"Sara\", [18, 20]), Student(\"Ali\", [15, 17])]\nfor student in students:\n    print(student.name, round(student.average(), 2))",
        "خروجی نمونه:\nSara 19.0\nAli 16.0",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2021,
        "Library Management System",
        "در این درس موضوع «Library Management System» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Library Management System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Library Management System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "class Library:\n    def __init__(self):\n        self.books = {\"Clean Code\": 1, \"Python Tricks\": 1}\n\n    def borrow(self, title):\n        if self.books.get(title, 0) > 0:\n            self.books[title] -= 1\n            return True\n        return False\n\n    def available(self, title):\n        return self.books.get(title, 0) > 0\n\nlibrary = Library()\nprint(library.borrow(\"Clean Code\"), library.available(\"Clean Code\"))\nprint(library.borrow(\"Clean Code\"))",
        "خروجی نمونه:\nTrue False\nFalse",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2022,
        "Inventory Management System",
        "در این درس موضوع «Inventory Management System» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Inventory Management System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Inventory Management System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "inventory = {}\n\ndef add_item(name, quantity):\n    inventory[name] = inventory.get(name, 0) + quantity\n\ndef remove_item(name, quantity):\n    if inventory.get(name, 0) < quantity:\n        raise ValueError(\"not enough stock\")\n    inventory[name] -= quantity\n\nadd_item(\"book\", 5)\nremove_item(\"book\", 2)\nprint(inventory)",
        "خروجی نمونه:\n{'book': 3}",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2023,
        "Expense Tracker",
        "در این درس موضوع «Expense Tracker» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Expense Tracker: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Expense Tracker: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "expenses = [\n    {\"title\": \"food\", \"amount\": 120},\n    {\"title\": \"transport\", \"amount\": 40},\n    {\"title\": \"food\", \"amount\": 80},\n]\ntotals = {}\nfor expense in expenses:\n    totals[expense[\"title\"]] = totals.get(expense[\"title\"], 0) + expense[\"amount\"]\nprint(totals)\nprint(\"total:\", sum(item[\"amount\"] for item in expenses))",
        "خروجی نمونه:\n{'food': 200, 'transport': 40}\ntotal: 240",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2024,
        "Personal Budget Manager",
        "در این درس موضوع «Personal Budget Manager» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Personal Budget Manager: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Personal Budget Manager: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "budget = 1000\nexpenses = {\"rent\": 400, \"food\": 250, \"transport\": 100}\ntotal = sum(expenses.values())\nprint(\"spent:\", total)\nprint(\"remaining:\", budget - total)\nprint(\"within budget:\", total <= budget)",
        "خروجی نمونه:\nspent: 750\nremaining: 250\nwithin budget: True",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2025,
        "File Manager",
        "در این درس موضوع «File Manager» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["File Manager: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "File Manager: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    (root / \"docs\").mkdir()\n    (root / \"notes.txt\").write_text(\"hello\", encoding=\"utf-8\")\n    for path in sorted(root.rglob(\"*\")):\n        kind = \"dir\" if path.is_dir() else \"file\"\n        print(path.relative_to(root), kind)",
        "خروجی نمونه:\ndocs dir\nnotes.txt file",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2026,
        "Batch File Renamer",
        "در این درس موضوع «Batch File Renamer» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Batch File Renamer: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Batch File Renamer: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    for name in (\"photo1.txt\", \"photo2.txt\"):\n        (root / name).write_text(\"data\", encoding=\"utf-8\")\n    for path in root.glob(\"photo*.txt\"):\n        path.rename(root / path.name.replace(\"photo\", \"image\"))\n    print(sorted(path.name for path in root.iterdir()))",
        "خروجی نمونه:\n['image1.txt', 'image2.txt']",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2027,
        "Duplicate File Finder",
        "در این درس موضوع «Duplicate File Finder» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Duplicate File Finder: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Duplicate File Finder: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import hashlib\nimport tempfile\nfrom pathlib import Path\n\ndef digest(path):\n    return hashlib.sha256(path.read_bytes()).hexdigest()\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    (root / \"a.txt\").write_text(\"same\", encoding=\"utf-8\")\n    (root / \"b.txt\").write_text(\"same\", encoding=\"utf-8\")\n    (root / \"c.txt\").write_text(\"different\", encoding=\"utf-8\")\n    groups = {}\n    for path in root.iterdir():\n        groups.setdefault(digest(path), []).append(path.name)\n    duplicates = [sorted(names) for names in groups.values() if len(names) > 1]\nprint(duplicates)",
        "خروجی نمونه:\n[['a.txt', 'b.txt']]",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2028,
        "Log File Analyzer",
        "در این درس موضوع «Log File Analyzer» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Log File Analyzer: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Log File Analyzer: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from collections import Counter\nimport io\n\nlog = \"\"\"INFO started\nWARNING slow request\nERROR failed login\nERROR failed login\nINFO finished\"\"\"\nlevels = Counter(line.split()[0] for line in io.StringIO(log) if line.strip())\nprint(levels)\nprint(levels[\"ERROR\"])",
        "خروجی نمونه:\nCounter({'ERROR': 2, 'INFO': 2, 'WARNING': 1})\n2",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2029,
        "CSV Data Processor",
        "در این درس موضوع «CSV Data Processor» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CSV Data Processor: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "CSV Data Processor: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import csv\nimport io\n\ndata = \"\"\"name,score\nSara,18\nAli,15\nMina,20\"\"\"\nrows = list(csv.DictReader(io.StringIO(data)))\npassed = [row[\"name\"] for row in rows if int(row[\"score\"]) >= 18]\nprint(passed)\nprint(round(sum(int(row[\"score\"]) for row in rows) / len(rows), 2))",
        "خروجی نمونه:\n['Sara', 'Mina']\n17.67",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2030,
        "Excel Automation Tool",
        "در این درس موضوع «Excel Automation Tool» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Excel Automation Tool: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Excel Automation Tool: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import tempfile\nfrom pathlib import Path\nfrom openpyxl import Workbook, load_workbook\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"sales.xlsx\"\n    workbook = Workbook()\n    sheet = workbook.active\n    sheet.append([\"product\", \"sales\"])\n    sheet.append([\"book\", 20])\n    sheet.append([\"pen\", 5])\n    workbook.save(path)\n    loaded = load_workbook(path)\n    total = sum(row[1].value for row in list(loaded.active.iter_rows(min_row=2)))\n    print(total)",
        "خروجی نمونه:\n25",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2031,
        "PDF Management Tool",
        "در این درس موضوع «PDF Management Tool» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PDF Management Tool: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "PDF Management Tool: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from pypdf import PdfReader, PdfWriter\n\nreader = PdfReader(\"book.pdf\")\nwriter = PdfWriter()\nfor page in reader.pages[:1]:\n    writer.add_page(page)\nwith open(\"chapter1.pdf\", \"wb\") as file:\n    writer.write(file)\nprint(\"pages:\", len(reader.pages))",
        "خروجی نمونه:\npages: 12",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2032,
        "Image Processing Application",
        "در این درس موضوع «Image Processing Application» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Image Processing Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Image Processing Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from PIL import Image\n\nimage = Image.open(\"photo.jpg\")\nimage.thumbnail((300, 300))\nimage.save(\"photo-small.jpg\")\nprint(image.size)",
        "خروجی نمونه:\n(300, 200)",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2033,
        "Weather Application",
        "در این درس موضوع «Weather Application» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Weather Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Weather Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import requests\n\nresponse = requests.get(\n    \"https://api.open-meteo.com/v1/forecast\",\n    params={\"latitude\": 35.69, \"longitude\": 51.39, \"current\": \"temperature_2m\"},\n    timeout=10,\n)\nresponse.raise_for_status()\ndata = response.json()\nprint(\"temperature:\", data[\"current\"][\"temperature_2m\"])",
        "خروجی نمونه:\ntemperature: 12.4",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2034,
        "Web Scraper",
        "در این درس موضوع «Web Scraper» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Web Scraper: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Web Scraper: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import requests\nfrom bs4 import BeautifulSoup\n\nresponse = requests.get(\"https://example.com\", timeout=10)\nresponse.raise_for_status()\nsoup = BeautifulSoup(response.text, \"html.parser\")\nprint([heading.get_text(strip=True) for heading in soup.find_all([\"h1\", \"h2\"])])",
        "خروجی نمونه:\n['Example Domain']",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2035,
        "Website Uptime Monitor",
        "در این درس موضوع «Website Uptime Monitor» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Website Uptime Monitor: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Website Uptime Monitor: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import urllib.request\n\nsites = [\"https://example.com\"]\nfor site in sites:\n    try:\n        with urllib.request.urlopen(site, timeout=5) as response:\n            print(site, response.status)\n    except Exception as exc:\n        print(site, \"down:\", type(exc).__name__)",
        "خروجی نمونه:\nhttps://example.com 200",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2036,
        "REST API Client",
        "در این درس موضوع «REST API Client» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["REST API Client: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "REST API Client: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import requests\n\nbase = \"https://httpbin.org\"\n\ndef get_json(path):\n    response = requests.get(base + path, timeout=10)\n    response.raise_for_status()\n    return response.json()\n\ndef create_item(payload):\n    response = requests.post(base + \"/post\", json=payload, timeout=10)\n    response.raise_for_status()\n    return response.json()[\"json\"]\n\nprint(get_json(\"/get\")[\"url\"].endswith(\"/get\"))\nprint(create_item({\"name\": \"book\"})[\"name\"])",
        "خروجی نمونه:\nTrue\nbook",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2037,
        "Blog Backend",
        "در این درس موضوع «Blog Backend» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Blog Backend: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Blog Backend: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from flask import Flask, jsonify, request\n\napp = Flask(__name__)\nposts = []\n\n@app.get(\"/posts\")\ndef list_posts():\n    return jsonify(posts)\n\n@app.post(\"/posts\")\ndef create_post():\n    post = {\"id\": len(posts) + 1, \"title\": request.get_json()[\"title\"]}\n    posts.append(post)\n    return jsonify(post), 201\n\nprint(\"Blog routes ready: GET /posts, POST /posts\")",
        "خروجی نمونه:\nBlog routes ready: GET /posts, POST /posts",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2038,
        "Authentication API",
        "در این درس موضوع «Authentication API» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Authentication API: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Authentication API: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import secrets\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI()\nusers = {\"sara\": \"hashed-password\"}\ntokens = {}\n\nclass Login(BaseModel):\n    username: str\n    password: str\n\n@app.post(\"/login\")\ndef login(data: Login):\n    if users.get(data.username) != data.password:\n        raise HTTPException(status_code=401, detail=\"invalid credentials\")\n    token = secrets.token_urlsafe(24)\n    tokens[token] = data.username\n    return {\"access_token\": token, \"token_type\": \"bearer\"}\n\nprint(\"Authentication endpoints ready\")",
        "خروجی نمونه:\nAuthentication endpoints ready",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2039,
        "E-Commerce Backend",
        "در این درس موضوع «E-Commerce Backend» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["E-Commerce Backend: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "E-Commerce Backend: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI()\nproducts = {1: {\"name\": \"Book\", \"price\": 20, \"stock\": 3}}\norders = []\n\nclass Order(BaseModel):\n    product_id: int\n    quantity: int\n\n@app.post(\"/orders\")\ndef create_order(order: Order):\n    product = products.get(order.product_id)\n    if not product or product[\"stock\"] < order.quantity:\n        raise HTTPException(status_code=400, detail=\"not enough stock\")\n    product[\"stock\"] -= order.quantity\n    total = product[\"price\"] * order.quantity\n    orders.append({\"product_id\": order.product_id, \"quantity\": order.quantity, \"total\": total})\n    return orders[-1]\n\nprint(\"E-commerce order route ready\")",
        "خروجی نمونه:\nE-commerce order route ready",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

    add(2040,
        "Chat Application",
        "در این درس موضوع «Chat Application» را در بخش «پروژه‌های کاربردی خط فرمان، فایل و وب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Chat Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Chat Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import socket\nimport threading\n\ndef handle(connection):\n    connection.sendall(b\"welcome\")\n    data = connection.recv(1024)\n    print(\"server received:\", data.decode())\n    connection.close()\n\nlistener = socket.socket()\nlistener.bind((\"127.0.0.1\", 0))\nlistener.listen()\nclient = socket.create_connection(listener.getsockname())\nconnection, _ = listener.accept()\nthread = threading.Thread(target=handle, args=(connection,))\nthread.start()\nprint(client.recv(1024).decode())\nclient.sendall(b\"hello\")\nthread.join()\nclient.close()\nlistener.close()",
        "خروجی نمونه:\nwelcome\nserver received: hello",
        "پروژه را از نسخهٔ کوچک قابل اجرا شروع کنید، ورودی نامعتبر را تست کنید و سپس قابلیت اضافه کنید.",
        "python");

})();
