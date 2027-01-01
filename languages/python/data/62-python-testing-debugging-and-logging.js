(function () {
    const add = pythonGroup("62. Python Testing, Debugging and Logging");

    add(1831,
        "Introduction to Software Testing",
        "در این درس موضوع «Introduction to Software Testing» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Software Testing: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Introduction to Software Testing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse_price(text):\n    value = float(text)\n    if value < 0:\n        raise ValueError(\"price cannot be negative\")\n    return value\n\nassert parse_price(\"12.5\") == 12.5\ntry:\n    parse_price(\"-1\")\nexcept ValueError:\n    print(\"invalid price rejected\")\nprint(\"all checks passed\")",
        "خروجی نمونه:\ninvalid price rejected\nall checks passed",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1832,
        "Unit Testing",
        "در این درس موضوع «Unit Testing» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Unit Testing: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Unit Testing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse_price(text):\n    value = float(text)\n    if value < 0:\n        raise ValueError(\"price cannot be negative\")\n    return value\n\nassert parse_price(\"12.5\") == 12.5\ntry:\n    parse_price(\"-1\")\nexcept ValueError:\n    print(\"invalid price rejected\")\nprint(\"all checks passed\")",
        "خروجی نمونه:\ninvalid price rejected\nall checks passed",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1833,
        "Integration Testing",
        "در این درس موضوع «Integration Testing» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Integration Testing: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Integration Testing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse_price(text):\n    value = float(text)\n    if value < 0:\n        raise ValueError(\"price cannot be negative\")\n    return value\n\nassert parse_price(\"12.5\") == 12.5\ntry:\n    parse_price(\"-1\")\nexcept ValueError:\n    print(\"invalid price rejected\")\nprint(\"all checks passed\")",
        "خروجی نمونه:\ninvalid price rejected\nall checks passed",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1834,
        "Functional Testing",
        "در این درس موضوع «Functional Testing» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Functional Testing: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Functional Testing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse_price(text):\n    value = float(text)\n    if value < 0:\n        raise ValueError(\"price cannot be negative\")\n    return value\n\nassert parse_price(\"12.5\") == 12.5\ntry:\n    parse_price(\"-1\")\nexcept ValueError:\n    print(\"invalid price rejected\")\nprint(\"all checks passed\")",
        "خروجی نمونه:\ninvalid price rejected\nall checks passed",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1835,
        "End-to-End Testing",
        "در این درس موضوع «End-to-End Testing» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["End-to-End Testing: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "End-to-End Testing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse_price(text):\n    value = float(text)\n    if value < 0:\n        raise ValueError(\"price cannot be negative\")\n    return value\n\nassert parse_price(\"12.5\") == 12.5\ntry:\n    parse_price(\"-1\")\nexcept ValueError:\n    print(\"invalid price rejected\")\nprint(\"all checks passed\")",
        "خروجی نمونه:\ninvalid price rejected\nall checks passed",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1836,
        "Test-Driven Development",
        "در این درس موضوع «Test-Driven Development» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Test-Driven Development: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Test-Driven Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse_price(text):\n    value = float(text)\n    if value < 0:\n        raise ValueError(\"price cannot be negative\")\n    return value\n\nassert parse_price(\"12.5\") == 12.5\ntry:\n    parse_price(\"-1\")\nexcept ValueError:\n    print(\"invalid price rejected\")\nprint(\"all checks passed\")",
        "خروجی نمونه:\ninvalid price rejected\nall checks passed",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1837,
        "unittest Module",
        "در این درس موضوع «unittest Module» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["unittest Module: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "unittest Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_adds_numbers(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_negative(self):\n        self.assertEqual(add(-1, 1), 0)\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestAdd)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 2",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1838,
        "TestCase Class",
        "در این درس موضوع «TestCase Class» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TestCase Class: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "TestCase Class: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_adds_numbers(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_negative(self):\n        self.assertEqual(add(-1, 1), 0)\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestAdd)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 2",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1839,
        "Test Methods",
        "در این درس موضوع «Test Methods» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Test Methods: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Test Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_adds_numbers(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_negative(self):\n        self.assertEqual(add(-1, 1), 0)\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestAdd)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 2",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1840,
        "Assertions",
        "در این درس موضوع «Assertions» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Assertions: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Assertions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_adds_numbers(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_negative(self):\n        self.assertEqual(add(-1, 1), 0)\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestAdd)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 2",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1841,
        "Test Fixtures",
        "در این درس موضوع «Test Fixtures» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Test Fixtures: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Test Fixtures: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\nclass TestList(unittest.TestCase):\n    def setUp(self):\n        self.items = [1, 2]\n    def tearDown(self):\n        self.items.clear()\n    def test_append(self):\n        self.items.append(3)\n        self.assertEqual(self.items, [1, 2, 3])\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestList)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 1",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1842,
        "setUp()",
        "در این درس موضوع «setUp()» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["setUp(): جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "setUp(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\nclass TestList(unittest.TestCase):\n    def setUp(self):\n        self.items = [1, 2]\n    def tearDown(self):\n        self.items.clear()\n    def test_append(self):\n        self.items.append(3)\n        self.assertEqual(self.items, [1, 2, 3])\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestList)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 1",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1843,
        "tearDown()",
        "در این درس موضوع «tearDown()» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["tearDown(): جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "tearDown(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\nclass TestList(unittest.TestCase):\n    def setUp(self):\n        self.items = [1, 2]\n    def tearDown(self):\n        self.items.clear()\n    def test_append(self):\n        self.items.append(3)\n        self.assertEqual(self.items, [1, 2, 3])\n\nresult = unittest.TextTestRunner(verbosity=0).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(TestList)\n)\nprint(result.wasSuccessful(), result.testsRun)",
        "خروجی نمونه:\nTrue 1",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1844,
        "Test Suites",
        "در این درس موضوع «Test Suites» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Test Suites: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Test Suites: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\nsuite = unittest.TestSuite()\nprint(isinstance(suite, unittest.TestSuite))\nprint(\"Discover with: unittest discover -s tests -p 'test_*.py'\")",
        "خروجی نمونه:\nTrue\nDiscover with: unittest discover -s tests -p 'test_*.py'",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1845,
        "Test Discovery",
        "در این درس موضوع «Test Discovery» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Test Discovery: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Test Discovery: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import unittest\n\nsuite = unittest.TestSuite()\nprint(isinstance(suite, unittest.TestSuite))\nprint(\"Discover with: unittest discover -s tests -p 'test_*.py'\")",
        "خروجی نمونه:\nTrue\nDiscover with: unittest discover -s tests -p 'test_*.py'",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1846,
        "pytest",
        "در این درس موضوع «pytest» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["pytest: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "pytest: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pytest\n\ndef test_add():\n    assert 2 + 3 == 5\n\n@pytest.mark.parametrize(\"a,b,expected\", [(1, 1, 2), (2, 3, 5)])\ndef test_many(a, b, expected):\n    assert a + b == expected\n\nprint(\"2 tests defined\")",
        "خروجی نمونه:\n2 tests defined",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1847,
        "pytest Fixtures",
        "در این درس موضوع «pytest Fixtures» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["pytest Fixtures: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "pytest Fixtures: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pytest\n\n@pytest.fixture\ndef numbers():\n    return [1, 2, 3]\n\ndef test_sum(numbers):\n    assert sum(numbers) == 6\n\nprint(\"fixture ready\")",
        "خروجی نمونه:\nfixture ready",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1848,
        "Parametrized Tests",
        "در این درس موضوع «Parametrized Tests» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Parametrized Tests: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Parametrized Tests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pytest\n\n@pytest.mark.parametrize(\"text,expected\", [(\"abc\", 3), (\"\", 0), (\"python\", 6)])\ndef test_length(text, expected):\n    assert len(text) == expected\n\nprint(\"parameter sets: 3\")",
        "خروجی نمونه:\nparameter sets: 3",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1849,
        "Mocking",
        "در این درس موضوع «Mocking» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Mocking: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Mocking: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from unittest.mock import Mock, patch\n\nservice = Mock()\nservice.get_user.return_value = {\"name\": \"Sara\"}\nprint(service.get_user(1)[\"name\"])\n\nwith patch(\"builtins.open\") as mocked_open:\n    mocked_open.return_value.read.return_value = \"data\"\n    with open(\"fake.txt\", encoding=\"utf-8\") as file:\n        print(file.read())",
        "خروجی نمونه:\nSara\ndata",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1850,
        "unittest.mock",
        "در این درس موضوع «unittest.mock» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["unittest.mock: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "unittest.mock: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from unittest.mock import Mock, patch\n\nservice = Mock()\nservice.get_user.return_value = {\"name\": \"Sara\"}\nprint(service.get_user(1)[\"name\"])\n\nwith patch(\"builtins.open\") as mocked_open:\n    mocked_open.return_value.read.return_value = \"data\"\n    with open(\"fake.txt\", encoding=\"utf-8\") as file:\n        print(file.read())",
        "خروجی نمونه:\nSara\ndata",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1851,
        "Test Coverage",
        "در این درس موضوع «Test Coverage» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Test Coverage: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Test Coverage: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install pytest-cov\\npytest --cov=app --cov-report=term-missing tests/",
        "خروجی نمونه:\nTOTAL coverage report generated",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "bash");

    add(1852,
        "doctest",
        "در این درس موضوع «doctest» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["doctest: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "doctest: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import doctest\n\ndef square(x):\n    \"\"\"\n    >>> square(3)\n    9\n    >>> square(0)\n    0\n    \"\"\"\n    return x * x\n\nresult = doctest.testmod(verbose=False)\nprint(result.failed)",
        "خروجی نمونه:\n0",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1853,
        "Debugging Python",
        "در این درس موضوع «Debugging Python» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Debugging Python: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Debugging Python: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pdb\n\ndef divide(a, b):\n    # Call breakpoint() or pdb.set_trace() here to inspect values.\n    return a / b\n\npdb.set_trace = lambda *args, **kwargs: None\nprint(divide(10, 2))\nprint(\"pdb commands: n, s, c, p variable, q\")",
        "خروجی نمونه:\n5.0\npdb commands: n, s, c, p variable, q",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1854,
        "pdb Debugger",
        "در این درس موضوع «pdb Debugger» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["pdb Debugger: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "pdb Debugger: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pdb\n\ndef divide(a, b):\n    # Call breakpoint() or pdb.set_trace() here to inspect values.\n    return a / b\n\npdb.set_trace = lambda *args, **kwargs: None\nprint(divide(10, 2))\nprint(\"pdb commands: n, s, c, p variable, q\")",
        "خروجی نمونه:\n5.0\npdb commands: n, s, c, p variable, q",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1855,
        "Breakpoints",
        "در این درس موضوع «Breakpoints» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Breakpoints: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Breakpoints: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pdb\n\ndef divide(a, b):\n    # Call breakpoint() or pdb.set_trace() here to inspect values.\n    return a / b\n\npdb.set_trace = lambda *args, **kwargs: None\nprint(divide(10, 2))\nprint(\"pdb commands: n, s, c, p variable, q\")",
        "خروجی نمونه:\n5.0\npdb commands: n, s, c, p variable, q",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1856,
        "Stack Trace Analysis",
        "در این درس موضوع «Stack Trace Analysis» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Stack Trace Analysis: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Stack Trace Analysis: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import traceback\n\ntry:\n    1 / 0\nexcept ZeroDivisionError:\n    summary = traceback.format_exc().strip().splitlines()[-1]\n    print(summary)",
        "خروجی نمونه:\nZeroDivisionError: division by zero",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1857,
        "Logging",
        "در این درس موضوع «Logging» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Logging: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Logging: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import logging\n\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s:%(message)s\")\nlogger = logging.getLogger(\"lesson\")\nlogger.debug(\"hidden\")\nlogger.info(\"started\")\nlogger.warning(\"careful\")",
        "خروجی نمونه:\nINFO:started\nWARNING:careful",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1858,
        "logging Module",
        "در این درس موضوع «logging Module» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["logging Module: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "logging Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import logging\n\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s:%(message)s\")\nlogger = logging.getLogger(\"lesson\")\nlogger.debug(\"hidden\")\nlogger.info(\"started\")\nlogger.warning(\"careful\")",
        "خروجی نمونه:\nINFO:started\nWARNING:careful",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1859,
        "Log Levels",
        "در این درس موضوع «Log Levels» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Log Levels: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Log Levels: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import logging\n\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s:%(message)s\")\nlogger = logging.getLogger(\"lesson\")\nlogger.debug(\"hidden\")\nlogger.info(\"started\")\nlogger.warning(\"careful\")",
        "خروجی نمونه:\nINFO:started\nWARNING:careful",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

    add(1860,
        "Logging Configuration",
        "در این درس موضوع «Logging Configuration» را در بخش «تست، pytest، mock، pdb و logging» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Logging Configuration: جایگاه و کاربرد این موضوع را در «تست، pytest، mock، pdb و logging» تشخیص دهید.", "Logging Configuration: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تست، pytest، mock، pdb و logging را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import logging\n\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s:%(message)s\")\nlogger = logging.getLogger(\"lesson\")\nlogger.debug(\"hidden\")\nlogger.info(\"started\")\nlogger.warning(\"careful\")",
        "خروجی نمونه:\nINFO:started\nWARNING:careful",
        "برای هر باگ ابتدا تست بازتولید بنویسید، سپس لاگ و دیباگر را برای ریشه‌یابی به‌کار بگیرید.",
        "python");

})();
