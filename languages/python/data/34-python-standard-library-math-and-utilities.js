(function () {
    const add = pythonGroup("34. Python Standard Library: Math and Utilities");

    add(991,
        "Python Standard Library Overview",
        "در این درس موضوع «Python Standard Library Overview» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Standard Library Overview: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "Python Standard Library Overview: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.pi)\nprint(math.e)\nprint(math.sqrt(16), math.factorial(5), math.gcd(12, 18))",
        "خروجی نمونه:\n3.141592653589793\n2.718281828459045\n4.0 120 6",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(992,
        "math Module",
        "در این درس موضوع «math Module» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math Module: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.pi)\nprint(math.e)\nprint(math.sqrt(16), math.factorial(5), math.gcd(12, 18))",
        "خروجی نمونه:\n3.141592653589793\n2.718281828459045\n4.0 120 6",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(993,
        "math.ceil()",
        "در این درس موضوع «math.ceil()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.ceil(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.ceil(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nvalues = [2.1, -2.1, 2.9]\nfor value in values:\n    print(value, math.ceil(value), math.floor(value), math.trunc(value))",
        "خروجی نمونه:\n2.1 3 2 2\n-2.1 -2 -3 -2\n2.9 3 2 2",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(994,
        "math.floor()",
        "در این درس موضوع «math.floor()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.floor(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.floor(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nvalues = [2.1, -2.1, 2.9]\nfor value in values:\n    print(value, math.ceil(value), math.floor(value), math.trunc(value))",
        "خروجی نمونه:\n2.1 3 2 2\n-2.1 -2 -3 -2\n2.9 3 2 2",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(995,
        "math.trunc()",
        "در این درس موضوع «math.trunc()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.trunc(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.trunc(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nvalues = [2.1, -2.1, 2.9]\nfor value in values:\n    print(value, math.ceil(value), math.floor(value), math.trunc(value))",
        "خروجی نمونه:\n2.1 3 2 2\n-2.1 -2 -3 -2\n2.9 3 2 2",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(996,
        "math.sqrt()",
        "در این درس موضوع «math.sqrt()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.sqrt(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.sqrt(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.sqrt(25))\nprint(math.pow(2, 8))\nprint(math.sqrt(2) ** 2)",
        "خروجی نمونه:\n5.0\n256.0\n2.0000000000000004",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(997,
        "math.pow()",
        "در این درس موضوع «math.pow()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.pow(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.pow(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.sqrt(25))\nprint(math.pow(2, 8))\nprint(math.sqrt(2) ** 2)",
        "خروجی نمونه:\n5.0\n256.0\n2.0000000000000004",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(998,
        "math.factorial()",
        "در این درس موضوع «math.factorial()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.factorial(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.factorial(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.factorial(5), math.factorial(0))",
        "خروجی نمونه:\n120 1",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(999,
        "math.gcd()",
        "در این درس موضوع «math.gcd()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.gcd(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.gcd(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.gcd(12, 18), math.lcm(4, 6))",
        "خروجی نمونه:\n6 12",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1000,
        "math.lcm()",
        "در این درس موضوع «math.lcm()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.lcm(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.lcm(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(math.gcd(12, 18), math.lcm(4, 6))",
        "خروجی نمونه:\n6 12",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1001,
        "math.log()",
        "در این درس موضوع «math.log()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.log(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.log(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(round(math.log(math.e), 6))\nprint(math.log10(1000))\nprint(round(math.log2(32), 6))",
        "خروجی نمونه:\n1.0\n3.0\n5.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1002,
        "math.log10()",
        "در این درس موضوع «math.log10()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.log10(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.log10(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nprint(round(math.log(math.e), 6))\nprint(math.log10(1000))\nprint(round(math.log2(32), 6))",
        "خروجی نمونه:\n1.0\n3.0\n5.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1003,
        "math.sin()",
        "در این درس موضوع «math.sin()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.sin(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.sin(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nangle = math.radians(30)\nprint(round(math.sin(angle), 4))\nprint(round(math.cos(angle), 4))\nprint(round(math.tan(angle), 4))\nprint(round(math.degrees(angle), 1))",
        "خروجی نمونه:\n0.5\n0.866\n0.5774\n30.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1004,
        "math.cos()",
        "در این درس موضوع «math.cos()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.cos(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.cos(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nangle = math.radians(30)\nprint(round(math.sin(angle), 4))\nprint(round(math.cos(angle), 4))\nprint(round(math.tan(angle), 4))\nprint(round(math.degrees(angle), 1))",
        "خروجی نمونه:\n0.5\n0.866\n0.5774\n30.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1005,
        "math.tan()",
        "در این درس موضوع «math.tan()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.tan(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.tan(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nangle = math.radians(30)\nprint(round(math.sin(angle), 4))\nprint(round(math.cos(angle), 4))\nprint(round(math.tan(angle), 4))\nprint(round(math.degrees(angle), 1))",
        "خروجی نمونه:\n0.5\n0.866\n0.5774\n30.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1006,
        "math.radians()",
        "در این درس موضوع «math.radians()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.radians(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.radians(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nangle = math.radians(30)\nprint(round(math.sin(angle), 4))\nprint(round(math.cos(angle), 4))\nprint(round(math.tan(angle), 4))\nprint(round(math.degrees(angle), 1))",
        "خروجی نمونه:\n0.5\n0.866\n0.5774\n30.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1007,
        "math.degrees()",
        "در این درس موضوع «math.degrees()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["math.degrees(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "math.degrees(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import math\nangle = math.radians(30)\nprint(round(math.sin(angle), 4))\nprint(round(math.cos(angle), 4))\nprint(round(math.tan(angle), 4))\nprint(round(math.degrees(angle), 1))",
        "خروجی نمونه:\n0.5\n0.866\n0.5774\n30.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1008,
        "cmath Module",
        "در این درس موضوع «cmath Module» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["cmath Module: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "cmath Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import cmath\nz = complex(3, 4)\nprint(cmath.sqrt(-1))\nprint(cmath.polar(z))\nprint(abs(z))",
        "خروجی نمونه:\n1j\n(5.0, 0.9272952180016122)\n5.0",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1009,
        "decimal Module",
        "در این درس موضوع «decimal Module» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["decimal Module: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "decimal Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from decimal import Decimal, ROUND_HALF_UP\n\nprice = Decimal(\"19.99\")\ntax = Decimal(\"0.09\")\ntotal = (price * (1 + tax)).quantize(Decimal(\"0.01\"), rounding=ROUND_HALF_UP)\nprint(total)\nprint(Decimal(\"0.1\") + Decimal(\"0.2\"))",
        "خروجی نمونه:\n21.79\n0.3",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1010,
        "Decimal Arithmetic",
        "در این درس موضوع «Decimal Arithmetic» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Decimal Arithmetic: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "Decimal Arithmetic: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from decimal import Decimal, ROUND_HALF_UP\n\nprice = Decimal(\"19.99\")\ntax = Decimal(\"0.09\")\ntotal = (price * (1 + tax)).quantize(Decimal(\"0.01\"), rounding=ROUND_HALF_UP)\nprint(total)\nprint(Decimal(\"0.1\") + Decimal(\"0.2\"))",
        "خروجی نمونه:\n21.79\n0.3",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1011,
        "fractions Module",
        "در این درس موضوع «fractions Module» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["fractions Module: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "fractions Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fractions import Fraction\n\nhalf = Fraction(1, 2)\nthird = Fraction(1, 3)\nprint(half + third)\nprint(Fraction(\"0.25\"), float(Fraction(3, 4)))",
        "خروجی نمونه:\n5/6\n1/4 0.75",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1012,
        "Fraction Objects",
        "در این درس موضوع «Fraction Objects» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Fraction Objects: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "Fraction Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fractions import Fraction\n\nhalf = Fraction(1, 2)\nthird = Fraction(1, 3)\nprint(half + third)\nprint(Fraction(\"0.25\"), float(Fraction(3, 4)))",
        "خروجی نمونه:\n5/6\n1/4 0.75",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1013,
        "random Module",
        "در این درس موضوع «random Module» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["random Module: جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "random Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nprint(random.randint(1, 6) >= 1)",
        "خروجی نمونه:\nTrue",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1014,
        "random()",
        "در این درس موضوع «random()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["random(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "random(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nvalue = random.random()\nprint(0 <= value < 1)",
        "خروجی نمونه:\nTrue",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1015,
        "randint()",
        "در این درس موضوع «randint()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["randint(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "randint(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nprint(1 <= random.randint(1, 6) <= 6)",
        "خروجی نمونه:\nTrue",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1016,
        "randrange()",
        "در این درس موضوع «randrange()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["randrange(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "randrange(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nprint(random.randrange(0, 10, 2) % 2 == 0)",
        "خروجی نمونه:\nTrue",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1017,
        "choice()",
        "در این درس موضوع «choice()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["choice(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "choice(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nprint(random.choice([\"a\", \"b\", \"c\"]) in [\"a\", \"b\", \"c\"])",
        "خروجی نمونه:\nTrue",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1018,
        "choices()",
        "در این درس موضوع «choices()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["choices(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "choices(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nprint(len(random.choices([\"a\", \"b\"], k=3)))",
        "خروجی نمونه:\n3",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1019,
        "shuffle()",
        "در این درس موضوع «shuffle()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["shuffle(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "shuffle(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nitems = [1, 2, 3]\nrandom.seed(1)\nrandom.shuffle(items)\nprint(sorted(items))",
        "خروجی نمونه:\n[1, 2, 3]",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

    add(1020,
        "sample()",
        "در این درس موضوع «sample()» را در بخش «ماژول‌های math، cmath، decimal، fractions و random» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["sample(): جایگاه و کاربرد این موضوع را در «ماژول‌های math، cmath، decimal، fractions و random» تشخیص دهید.", "sample(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ماژول‌های math، cmath، decimal، fractions و random را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import random\nrandom.seed(1)\nprint(len(random.sample(range(10), 3)))",
        "خروجی نمونه:\n3",
        "برای محاسبات دقیق اعشاری Decimal و برای کسر گویا Fraction را در نظر بگیرید.",
        "python");

})();
