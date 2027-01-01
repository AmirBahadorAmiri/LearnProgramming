(function () {
    const add = pythonGroup("70. Python Exercises and Challenges");

    add(2071,
        "Python Basic Exercises",
        "در این درس موضوع «Python Basic Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Basic Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Python Basic Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "numbers = [3, 8, 1, 6, 10]\neven_total = sum(number for number in numbers if number % 2 == 0)\nassert even_total == 24\nprint(\"sum of evens:\", even_total)",
        "خروجی نمونه:\nsum of evens: 24",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2072,
        "Syntax Exercises",
        "در این درس موضوع «Syntax Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Syntax Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Syntax Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def greet(name):\n    message = \"Hello, \" + name\n    return message\n\nassert greet(\"Sara\") == \"Hello, Sara\"\nprint(\"syntax OK\")",
        "خروجی نمونه:\nsyntax OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2073,
        "Variable Exercises",
        "در این درس موضوع «Variable Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Variable Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Variable Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "a, b = 10, 20\na, b = b, a\nassert (a, b) == (20, 10)\nprint(a, b)",
        "خروجی نمونه:\n20 10",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2074,
        "Data Type Exercises",
        "در این درس موضوع «Data Type Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Type Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Data Type Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "values = [1, \"text\", 3.5, True, [1, 2]]\ntypes = [type(value).__name__ for value in values]\nassert types == [\"int\", \"str\", \"float\", \"bool\", \"list\"]\nprint(types)",
        "خروجی نمونه:\n['int', 'str', 'float', 'bool', 'list']",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2075,
        "Type Conversion Exercises",
        "در این درس موضوع «Type Conversion Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Type Conversion Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Type Conversion Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "text = \"42\"\nnumber = int(text)\nassert number == 42 and str(number) == \"42\"\nassert float(\"2.5\") == 2.5\nassert bool(\"\") is False and bool(\"x\") is True\nprint(\"conversions OK\")",
        "خروجی نمونه:\nconversions OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2076,
        "Operator Exercises",
        "در این درس موضوع «Operator Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Operator Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Operator Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "assert 2 + 3 * 4 == 14\nassert (2 + 3) * 4 == 20\nassert 7 // 2 == 3 and 7 % 2 == 1\nassert 2 ** 3 == 8\nprint(\"operators OK\")",
        "خروجی نمونه:\noperators OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2077,
        "String Exercises",
        "در این درس موضوع «String Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["String Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "String Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "word = \"Python\"\nassert word[::-1] == \"nohtyP\"\nassert word.lower() == \"python\"\nassert word.startswith(\"Py\")\nphrase = \"level\"\nassert phrase == phrase[::-1]\nprint(\"strings OK\")",
        "خروجی نمونه:\nstrings OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2078,
        "Number Exercises",
        "در این درس موضوع «Number Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Number Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Number Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def is_prime(number):\n    if number < 2:\n        return False\n    for divisor in range(2, int(number ** 0.5) + 1):\n        if number % divisor == 0:\n            return False\n    return True\n\nassert [n for n in range(10) if is_prime(n)] == [2, 3, 5, 7]\nprint(\"primes OK\")",
        "خروجی نمونه:\nprimes OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2079,
        "Boolean Exercises",
        "در این درس موضوع «Boolean Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Boolean Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Boolean Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def is_leap(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\nassert is_leap(2024) and not is_leap(2026) and is_leap(2000)\nprint(\"leap year logic OK\")",
        "خروجی نمونه:\nleap year logic OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2080,
        "Conditional Statement Exercises",
        "در این درس موضوع «Conditional Statement Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Conditional Statement Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Conditional Statement Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def grade(score):\n    if score >= 90:\n        return \"A\"\n    if score >= 75:\n        return \"B\"\n    if score >= 50:\n        return \"C\"\n    return \"F\"\n\nassert [grade(score) for score in (95, 80, 60, 30)] == [\"A\", \"B\", \"C\", \"F\"]\nprint(\"grades OK\")",
        "خروجی نمونه:\ngrades OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2081,
        "Match Statement Exercises",
        "در این درس موضوع «Match Statement Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Match Statement Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Match Statement Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def day_type(name):\n    match name:\n        case \"Saturday\" | \"Sunday\" | \"Friday\":\n            return \"weekend\"\n        case \"Monday\" | \"Tuesday\" | \"Wednesday\" | \"Thursday\":\n            return \"workday\"\n        case _:\n            return \"unknown\"\n\nassert day_type(\"Friday\") == \"weekend\"\nassert day_type(\"Monday\") == \"workday\"\nprint(\"match OK\")",
        "خروجی نمونه:\nmatch OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2082,
        "Loop Exercises",
        "در این درس موضوع «Loop Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Loop Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Loop Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def factorial(n):\n    result = 1\n    for number in range(2, n + 1):\n        result *= number\n    return result\n\nassert factorial(5) == 120\nassert factorial(0) == 1\nprint(factorial(6))",
        "خروجی نمونه:\n720",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2083,
        "Range Exercises",
        "در این درس موضوع «Range Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Range Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Range Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "assert list(range(1, 10, 2)) == [1, 3, 5, 7, 9]\nassert sum(range(1, 11)) == 55\nassert list(range(5, 0, -1)) == [5, 4, 3, 2, 1]\nprint(\"range OK\")",
        "خروجی نمونه:\nrange OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2084,
        "List Exercises",
        "در این درس موضوع «List Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["List Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "List Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "numbers = [4, 9, 2, 9, 7]\nunique = []\nfor number in numbers:\n    if number not in unique:\n        unique.append(number)\nassert sorted(unique, reverse=True)[1] == 7\nprint(unique)",
        "خروجی نمونه:\n[4, 9, 2, 7]",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2085,
        "Tuple Exercises",
        "در این درس موضوع «Tuple Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Tuple Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Tuple Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "point = (3, 4)\nx, y = point\ndistance = (x ** 2 + y ** 2) ** 0.5\nassert distance == 5.0\nassert point.count(3) == 1 and point.index(4) == 1\nprint(\"tuple OK\")",
        "خروجی نمونه:\ntuple OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2086,
        "Set Exercises",
        "در این درس موضوع «Set Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Set Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Set Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "first = {1, 2, 3, 4}\nsecond = {3, 4, 5}\nassert first & second == {3, 4}\nassert first - second == {1, 2}\nassert first | second == {1, 2, 3, 4, 5}\nprint(\"sets OK\")",
        "خروجی نمونه:\nsets OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2087,
        "Dictionary Exercises",
        "در این درس موضوع «Dictionary Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dictionary Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Dictionary Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "counts = {}\nfor char in \"banana\":\n    counts[char] = counts.get(char, 0) + 1\nassert counts == {\"b\": 1, \"a\": 3, \"n\": 2}\ninverted = {value: key for key, value in {\"a\": 1, \"b\": 2}.items()}\nassert inverted == {1: \"a\", 2: \"b\"}\nprint(\"dict OK\")",
        "خروجی نمونه:\ndict OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2088,
        "Comprehension Exercises",
        "در این درس موضوع «Comprehension Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Comprehension Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Comprehension Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "squares = [number ** 2 for number in range(10) if number % 2 == 0]\nassert squares == [0, 4, 16, 36, 64]\nlookup = {number: number ** 2 for number in range(4)}\nassert lookup[3] == 9\nprint(squares)",
        "خروجی نمونه:\n[0, 4, 16, 36, 64]",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2089,
        "Function Exercises",
        "در این درس موضوع «Function Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Function Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Function Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def total(*numbers, start=0):\n    return start + sum(numbers)\n\ndef describe(name, **info):\n    return name, info\n\nassert total(1, 2, 3, start=10) == 16\nassert describe(\"Sara\", age=25) == (\"Sara\", {\"age\": 25})\nprint(\"functions OK\")",
        "خروجی نمونه:\nfunctions OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2090,
        "Lambda Exercises",
        "در این درس موضوع «Lambda Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Lambda Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Lambda Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "people = [(\"Sara\", 25), (\"Ali\", 30), (\"Mina\", 22)]\nby_age = sorted(people, key=lambda item: item[1])\nassert by_age[0][0] == \"Mina\"\nadd = lambda a, b: a + b\nassert add(2, 3) == 5\nprint(by_age)",
        "خروجی نمونه:\n[('Mina', 22), ('Sara', 25), ('Ali', 30)]",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2091,
        "Recursion Exercises",
        "در این درس موضوع «Recursion Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Recursion Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Recursion Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def digit_sum(number):\n    if number < 10:\n        return number\n    return number % 10 + digit_sum(number // 10)\n\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nassert digit_sum(1234) == 10\nassert [fib(n) for n in range(7)] == [0, 1, 1, 2, 3, 5, 8]\nprint(\"recursion OK\")",
        "خروجی نمونه:\nrecursion OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2092,
        "Scope Exercises",
        "در این درس موضوع «Scope Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Scope Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Scope Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def make_counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\ncounter = make_counter()\nassert counter() == 1 and counter() == 2\nprint(\"scope OK\")",
        "خروجی نمونه:\nscope OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2093,
        "Iterator Exercises",
        "در این درس موضوع «Iterator Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Iterator Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Iterator Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "class Countdown:\n    def __init__(self, start):\n        self.current = start\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value\n\nassert list(Countdown(3)) == [3, 2, 1]\nprint(\"iterator OK\")",
        "خروجی نمونه:\niterator OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2094,
        "Generator Exercises",
        "در این درس موضوع «Generator Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Generator Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Generator Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def evens(limit):\n    for number in range(limit):\n        if number % 2 == 0:\n            yield number\n\nassert list(evens(8)) == [0, 2, 4, 6]\nprint(sum(evens(10)))",
        "خروجی نمونه:\n20",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2095,
        "Module Exercises",
        "در این درس موضوع «Module Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Module Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Module Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import math\nimport random\nfrom datetime import date\n\nassert math.gcd(12, 18) == 6\nrandom.seed(1)\nassert 1 <= random.randint(1, 6) <= 6\nassert date(2026, 1, 1).year == 2026\nprint(\"modules OK\")",
        "خروجی نمونه:\nmodules OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2096,
        "Exception Handling Exercises",
        "در این درس موضوع «Exception Handling Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Exception Handling Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Exception Handling Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "class InvalidAge(ValueError):\n    pass\n\ndef validate_age(age):\n    if age < 0:\n        raise InvalidAge(\"age cannot be negative\")\n    return age\n\ntry:\n    validate_age(-5)\nexcept InvalidAge as exc:\n    print(exc)\nassert validate_age(20) == 20",
        "خروجی نمونه:\nage cannot be negative",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2097,
        "File Handling Exercises",
        "در این درس موضوع «File Handling Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["File Handling Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "File Handling Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.txt\"\n    path.write_text(\"line one\\nline two\\n\", encoding=\"utf-8\")\n    lines = path.read_text(encoding=\"utf-8\").splitlines()\n    assert lines == [\"line one\", \"line two\"]\nprint(\"file handling OK\")",
        "خروجی نمونه:\nfile handling OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2098,
        "OOP Exercises",
        "در این درس موضوع «OOP Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["OOP Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "OOP Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "class BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"insufficient funds\")\n        self.balance -= amount\n\naccount = BankAccount(100)\naccount.deposit(50)\naccount.withdraw(30)\nassert account.balance == 120\nprint(account.balance)",
        "خروجی نمونه:\n120",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2099,
        "Inheritance Exercises",
        "در این درس موضوع «Inheritance Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Inheritance Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Inheritance Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "class Animal:\n    def speak(self):\n        return \"sound\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"bark\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"meow\"\n\nassert [pet.speak() for pet in (Dog(), Cat())] == [\"bark\", \"meow\"]\nassert isinstance(Dog(), Animal)\nprint(\"inheritance OK\")",
        "خروجی نمونه:\ninheritance OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2100,
        "Magic Method Exercises",
        "در این درس موضوع «Magic Method Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Magic Method Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Magic Method Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    def __eq__(self, other):\n        return (self.x, self.y) == (other.x, other.y)\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"\n\nresult = Vector(1, 2) + Vector(3, 4)\nassert result == Vector(4, 6)\nprint(result)",
        "خروجی نمونه:\n(4, 6)",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2101,
        "Decorator Exercises",
        "در این درس موضوع «Decorator Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decorator Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Decorator Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "from functools import wraps\n\ndef repeat(times):\n    def decorator(func):\n        @wraps(func)\n        def wrapper(*args, **kwargs):\n            results = [func(*args, **kwargs) for _ in range(times)]\n            return results\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef greet(name):\n    return \"Hello \" + name\n\nassert greet(\"Sara\") == [\"Hello Sara\"] * 3\nprint(\"decorator OK\")",
        "خروجی نمونه:\ndecorator OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2102,
        "Type Hint Exercises",
        "در این درس موضوع «Type Hint Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Type Hint Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Type Hint Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def average(values: list[float]) -> float:\n    if not values:\n        raise ValueError(\"empty list\")\n    return sum(values) / len(values)\n\nassert average([2.0, 4.0]) == 3.0\nprint(average.__annotations__)",
        "خروجی نمونه:\n{'values': list[float], 'return': <class 'float'>}",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2103,
        "Regular Expression Exercises",
        "در این درس موضوع «Regular Expression Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Regular Expression Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Regular Expression Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import re\n\ntext = \"Contact sara@example.com or ali@test.org for info.\"\nemails = re.findall(r\"[\\w.+-]+@[\\w-]+\\.[\\w.]+\", text)\nassert emails == [\"sara@example.com\", \"ali@test.org\"]\ndigits = re.findall(r\"\\d+\", \"a1 b22 c333\")\nassert digits == [\"1\", \"22\", \"333\"]\nprint(emails)",
        "خروجی نمونه:\n['sara@example.com', 'ali@test.org']",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2104,
        "Date and Time Exercises",
        "در این درس موضوع «Date and Time Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Date and Time Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Date and Time Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "from datetime import date, datetime, timedelta\n\nstart = date(2026, 1, 1)\nend = start + timedelta(days=45)\nassert (end - start).days == 45\nassert datetime(2026, 1, 1, 8, 30).strftime(\"%Y-%m-%d %H:%M\") == \"2026-01-01 08:30\"\nprint(end.isoformat())",
        "خروجی نمونه:\n2026-02-15",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2105,
        "JSON Exercises",
        "در این درس موضوع «JSON Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "JSON Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20], \"active\": True}\ntext = json.dumps(data)\nloaded = json.loads(text)\nassert loaded == data\nassert '\"active\": true' in text\nprint(\"json OK\")",
        "خروجی نمونه:\njson OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2106,
        "Database Exercises",
        "در این درس موضوع «Database Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Database Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    connection.execute(\"UPDATE users SET name = ? WHERE id = ?\", (\"Sara Ahmadi\", 1))\n    name = connection.execute(\"SELECT name FROM users WHERE id = 1\").fetchone()[0]\nassert name == \"Sara Ahmadi\"\nprint(name)",
        "خروجی نمونه:\nSara Ahmadi",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2107,
        "Networking Exercises",
        "در این درس موضوع «Networking Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Networking Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Networking Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import socket\n\nserver = socket.socket()\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(1)\nclient = socket.create_connection(server.getsockname())\nconnection, _ = server.accept()\nclient.sendall(b\"ping\")\ndata = connection.recv(4)\nassert data == b\"ping\"\nprint(data.decode())\nclient.close()\nconnection.close()\nserver.close()",
        "خروجی نمونه:\nping",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2108,
        "Async Programming Exercises",
        "در این درس موضوع «Async Programming Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Programming Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Async Programming Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import asyncio\n\nasync def double(value):\n    await asyncio.sleep(0)\n    return value * 2\n\nasync def main():\n    results = await asyncio.gather(double(1), double(2), double(3))\n    assert results == [2, 4, 6]\n    print(results)\n\nasyncio.run(main())",
        "خروجی نمونه:\n[2, 4, 6]",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2109,
        "NumPy Exercises",
        "در این درس موضوع «NumPy Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["NumPy Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "NumPy Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import numpy as np\n\narray = np.array([[1, 2, 3], [4, 5, 6]])\nassert array.shape == (2, 3)\nassert array.mean() == 3.5\nassert array[array % 2 == 0].tolist() == [2, 4, 6]\nassert array.reshape(3, 2).shape == (3, 2)\nprint(array.sum(axis=1))",
        "خروجی نمونه:\n[ 6 15]",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2110,
        "Pandas Exercises",
        "در این درس موضوع «Pandas Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pandas Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Pandas Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\n    \"city\": [\"Tehran\", \"Tehran\", \"Shiraz\"],\n    \"sales\": [100, 150, 80],\n})\ntotals = df.groupby(\"city\")[\"sales\"].sum().to_dict()\nassert totals == {\"Shiraz\": 80, \"Tehran\": 250}\nassert df[df[\"sales\"] > 100].shape[0] == 1\nprint(totals)",
        "خروجی نمونه:\n{'Shiraz': 80, 'Tehran': 250}",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2111,
        "Matplotlib Exercises",
        "در این درس موضوع «Matplotlib Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Matplotlib Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Matplotlib Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3], [2, 4, 6], marker=\"o\")\nplt.title(\"Exercise Chart\")\nplt.xlabel(\"x\")\nplt.ylabel(\"y\")\nplt.savefig(\"exercise.png\")\nassert True\nprint(\"chart saved\")",
        "خروجی نمونه:\nchart saved",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2112,
        "Machine Learning Exercises",
        "در این درس موضوع «Machine Learning Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Machine Learning Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Machine Learning Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "from sklearn.datasets import load_iris\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = LogisticRegression(max_iter=200).fit(X_train, y_train)\naccuracy = model.score(X_test, y_test)\nassert accuracy > 0.9\nprint(round(accuracy, 2))",
        "خروجی نمونه:\n0.97",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2113,
        "GUI Development Exercises",
        "در این درس موضوع «GUI Development Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["GUI Development Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "GUI Development Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import tkinter as tk\n\nroot = tk.Tk()\nroot.title(\"Exercise Window\")\nlabel = tk.Label(root, text=\"Hello\")\nlabel.pack()\nroot.update_idletasks()\nassert label.cget(\"text\") == \"Hello\"\nroot.destroy()\nprint(\"GUI OK\")",
        "خروجی نمونه:\nGUI OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2114,
        "Testing Exercises",
        "در این درس موضوع «Testing Exercises» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Testing Exercises: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Testing Exercises: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import unittest\n\ndef is_palindrome(text):\n    cleaned = text.lower().replace(\" \", \"\")\n    return cleaned == cleaned[::-1]\n\nclass TestPalindrome(unittest.TestCase):\n    def test_true(self):\n        self.assertTrue(is_palindrome(\"Never odd or even\"))\n    def test_false(self):\n        self.assertFalse(is_palindrome(\"python\"))\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestPalindrome)\n)\nassert result.wasSuccessful()\nprint(\"tests passed\")",
        "خروجی نمونه:\ntests passed",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2115,
        "Debugging Challenges",
        "در این درس موضوع «Debugging Challenges» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Debugging Challenges: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Debugging Challenges: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def average(numbers):\n    if not numbers:\n        return 0\n    return sum(numbers) / len(numbers)\n\n# Bug was division by zero on an empty list; the guard fixes it.\nassert average([]) == 0\nassert average([2, 4]) == 3\nprint(\"debugging OK\")",
        "خروجی نمونه:\ndebugging OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2116,
        "Security Challenges",
        "در این درس موضوع «Security Challenges» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Security Challenges: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Security Challenges: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import hashlib\nimport os\nimport sqlite3\n\npassword = b\"secret123\"\nsalt = os.urandom(16)\ndigest = hashlib.pbkdf2_hmac(\"sha256\", password, salt, 200_000)\nassert len(digest) == 32\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (name TEXT)\")\n    connection.execute(\"INSERT INTO users VALUES (?)\", (\"Sara\",))\n    rows = connection.execute(\"SELECT * FROM users WHERE name = ?\", (\"Sara' OR '1'='1\",)).fetchall()\n    assert rows == []\nprint(\"security checks passed\")",
        "خروجی نمونه:\nsecurity checks passed",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2117,
        "Algorithm Challenges",
        "در این درس موضوع «Algorithm Challenges» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Algorithm Challenges: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Algorithm Challenges: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def two_sum(numbers, target):\n    seen = {}\n    for index, value in enumerate(numbers):\n        if target - value in seen:\n            return seen[target - value], index\n        seen[value] = index\n    return None\n\nassert two_sum([2, 7, 11, 15], 9) == (0, 1)\nassert two_sum([3, 2, 4], 6) == (1, 2)\nprint(\"algorithm OK\")",
        "خروجی نمونه:\nalgorithm OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2118,
        "Data Structure Challenges",
        "در این درس موضوع «Data Structure Challenges» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Structure Challenges: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Data Structure Challenges: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "from collections import deque\n\nstack = []\nfor value in (1, 2, 3):\n    stack.append(value)\nassert stack.pop() == 3\n\nqueue = deque([1, 2, 3])\nqueue.append(4)\nassert queue.popleft() == 1\nassert list(queue) == [2, 3, 4]\nprint(\"data structures OK\")",
        "خروجی نمونه:\ndata structures OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2119,
        "Python Coding Challenges",
        "در این درس موضوع «Python Coding Challenges» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Coding Challenges: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Python Coding Challenges: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "def fizzbuzz(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    if n % 3 == 0:\n        return \"Fizz\"\n    if n % 5 == 0:\n        return \"Buzz\"\n    return str(n)\n\ndef is_anagram(first, second):\n    return sorted(first.lower()) == sorted(second.lower())\n\nassert [fizzbuzz(n) for n in (3, 5, 15)] == [\"Fizz\", \"Buzz\", \"FizzBuzz\"]\nassert is_anagram(\"listen\", \"silent\")\nprint(\"coding challenges OK\")",
        "خروجی نمونه:\ncoding challenges OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

    add(2120,
        "Final Python Projects",
        "در این درس موضوع «Final Python Projects» را در بخش «تمرین‌ها و چالش‌های جامع پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Final Python Projects: ابتدا مسئله را با مثال کوچک تحلیل و سپس راه‌حل را پیاده‌سازی کنید.", "Final Python Projects: یک نمونه ورودی، خروجی مورد انتظار و چند حالت مرزی مشخص کنید.", "راه‌حل را با assert یا مقایسهٔ خروجی بررسی کنید و نام‌گذاری را خوانا نگه دارید.", "پس از حل، پیچیدگی زمانی/فضایی و امکان ساده‌سازی راه‌حل را بازبینی کنید."],
        "import json\nimport tempfile\nfrom pathlib import Path\n\nclass TaskManager:\n    def __init__(self, path):\n        self.path = path\n        self.tasks = []\n    def add(self, title):\n        self.tasks.append({\"title\": title, \"done\": False})\n    def complete(self, index):\n        self.tasks[index][\"done\"] = True\n    def save(self):\n        self.path.write_text(json.dumps(self.tasks), encoding=\"utf-8\")\n\nwith tempfile.TemporaryDirectory() as folder:\n    manager = TaskManager(Path(folder) / \"tasks.json\")\n    manager.add(\"study\")\n    manager.add(\"build project\")\n    manager.complete(1)\n    manager.save()\n    loaded = json.loads(manager.path.read_text(encoding=\"utf-8\"))\nassert loaded[1][\"done\"] is True\nprint(\"final project OK\")",
        "خروجی نمونه:\nfinal project OK",
        "پس از هر تمرین، راه‌حل را بازبینی کنید و آن را با حالت‌های مرزی و تست‌های کوچک بسنجید.",
        "python");

})();
