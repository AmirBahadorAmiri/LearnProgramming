(function () {
    const add = pythonGroup("01. Python Introduction");

    add(1,
        "What is Python?",
        "در این درس موضوع «What is Python?» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["What is Python?: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "What is Python?: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Python is a high-level, interpreted, general-purpose language.\")\nprint(\"Readable syntax, dynamic typing and a rich standard library.\")\nprint(\"Version:\", sys.version.split()[0])",
        "خروجی نمونه:\nPython is a high-level, interpreted, general-purpose language.\nVersion: 3.x",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(2,
        "History of Python",
        "در این درس موضوع «History of Python» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["History of Python: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "History of Python: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "timeline = {\n    1989: \"Guido van Rossum starts working on Python\",\n    1991: \"Python 0.9.0 is released\",\n    2000: \"Python 2.0\",\n    2008: \"Python 3.0\",\n    2020: \"Python 2 reaches end of life\",\n}\nfor year, event in timeline.items():\n    print(year, event)",
        "خروجی نمونه:\n1989 Guido van Rossum starts working on Python\n1991 Python 0.9.0 is released\n...",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(3,
        "Python Design Philosophy",
        "در این درس موضوع «Python Design Philosophy» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Design Philosophy: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Design Philosophy: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import this\nprinciples = [\"Readability counts\", \"Simple is better than complex\", \"Explicit is better than implicit\"]\nfor item in principles:\n    print(\"-\", item)",
        "خروجی نمونه:\nThe Zen of Python ...\n- Readability counts\n- Simple is better than complex",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(4,
        "Python Features",
        "در این درس موضوع «Python Features» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Features: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Features: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import this\nprinciples = [\"Readability counts\", \"Simple is better than complex\", \"Explicit is better than implicit\"]\nfor item in principles:\n    print(\"-\", item)",
        "خروجی نمونه:\nThe Zen of Python ...\n- Readability counts\n- Simple is better than complex",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(5,
        "Python Characteristics",
        "در این درس موضوع «Python Characteristics» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Characteristics: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Characteristics: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import this\nprinciples = [\"Readability counts\", \"Simple is better than complex\", \"Explicit is better than implicit\"]\nfor item in principles:\n    print(\"-\", item)",
        "خروجی نمونه:\nThe Zen of Python ...\n- Readability counts\n- Simple is better than complex",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(6,
        "Python Use Cases",
        "در این درس موضوع «Python Use Cases» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Use Cases: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Use Cases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "domains = {\n    \"web\": \"Django, Flask, FastAPI\",\n    \"data\": \"NumPy, Pandas, Matplotlib\",\n    \"ai\": \"scikit-learn, PyTorch, TensorFlow\",\n    \"automation\": \"requests, Playwright, subprocess\",\n}\nfor name, tools in domains.items():\n    print(f\"{name}: {tools}\")",
        "خروجی نمونه:\nweb: Django, Flask, FastAPI\ndata: NumPy, Pandas, Matplotlib\nai: scikit-learn, PyTorch, TensorFlow\nautomation: requests, Playwright, subprocess",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(7,
        "Python Applications",
        "در این درس موضوع «Python Applications» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Applications: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Applications: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "domains = {\n    \"web\": \"Django, Flask, FastAPI\",\n    \"data\": \"NumPy, Pandas, Matplotlib\",\n    \"ai\": \"scikit-learn, PyTorch, TensorFlow\",\n    \"automation\": \"requests, Playwright, subprocess\",\n}\nfor name, tools in domains.items():\n    print(f\"{name}: {tools}\")",
        "خروجی نمونه:\nweb: Django, Flask, FastAPI\ndata: NumPy, Pandas, Matplotlib\nai: scikit-learn, PyTorch, TensorFlow\nautomation: requests, Playwright, subprocess",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(8,
        "Python for Web Development",
        "در این درس موضوع «Python for Web Development» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Web Development: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Web Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Web Development\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nWeb Development -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(9,
        "Python for Backend Development",
        "در این درس موضوع «Python for Backend Development» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Backend Development: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Backend Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Backend Development\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nBackend Development -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(10,
        "Python for Desktop Applications",
        "در این درس موضوع «Python for Desktop Applications» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Desktop Applications: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Desktop Applications: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Desktop Applications\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nDesktop Applications -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(11,
        "Python for Data Science",
        "در این درس موضوع «Python for Data Science» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Data Science: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Data Science: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Data Science\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nData Science -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(12,
        "Python for Machine Learning",
        "در این درس موضوع «Python for Machine Learning» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Machine Learning: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Machine Learning: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Machine Learning\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nMachine Learning -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(13,
        "Python for Artificial Intelligence",
        "در این درس موضوع «Python for Artificial Intelligence» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Artificial Intelligence: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Artificial Intelligence: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Artificial Intelligence\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nArtificial Intelligence -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(14,
        "Python for Automation",
        "در این درس موضوع «Python for Automation» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Automation: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Automation\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nAutomation -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(15,
        "Python for Scripting",
        "در این درس موضوع «Python for Scripting» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Scripting: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Scripting: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Scripting\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nScripting -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(16,
        "Python for Scientific Computing",
        "در این درس موضوع «Python for Scientific Computing» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Scientific Computing: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Scientific Computing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Scientific Computing\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nScientific Computing -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(17,
        "Python for Game Development",
        "در این درس موضوع «Python for Game Development» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Game Development: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Game Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Game Development\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nGame Development -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(18,
        "Python for Cybersecurity",
        "در این درس موضوع «Python for Cybersecurity» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python for Cybersecurity: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python for Cybersecurity: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "area = \"Cybersecurity\"\nexamples = {\n    \"Web Development\": \"Flask / Django / FastAPI\",\n    \"Backend Development\": \"REST APIs with FastAPI or Flask\",\n    \"Desktop Applications\": \"Tkinter / PyQt\",\n    \"Data Science\": \"NumPy / Pandas / Matplotlib\",\n    \"Machine Learning\": \"scikit-learn\",\n    \"Artificial Intelligence\": \"PyTorch / TensorFlow\",\n    \"Automation\": \"subprocess / schedule / Playwright\",\n    \"Scripting\": \"small CLI scripts with argparse\",\n    \"Scientific Computing\": \"NumPy / SciPy\",\n    \"Game Development\": \"Pygame / Arcade\",\n    \"Cybersecurity\": \"scapy / cryptography / requests\",\n}\nprint(area, \"->\", examples.get(area, \"Python ecosystem tools\"))",
        "خروجی نمونه:\nCybersecurity -> Python ecosystem tools",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(19,
        "Python Implementations",
        "در این درس موضوع «Python Implementations» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Implementations: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Implementations: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Current implementation:\", sys.implementation.name)\nprint(\"Implementations: CPython, PyPy, Jython, IronPython, MicroPython, CircuitPython\")",
        "خروجی نمونه:\nCurrent implementation: cpython\nImplementations: CPython, PyPy, Jython, IronPython, MicroPython, CircuitPython",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(20,
        "CPython",
        "در این درس موضوع «CPython» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CPython: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "CPython: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Implementation: CPython\")\nprint(\"reference implementation written in C; supports the C API\")\nprint(\"Runtime name:\", sys.implementation.name)",
        "خروجی نمونه:\nImplementation: CPython\nreference implementation written in C; supports the C API",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(21,
        "PyPy",
        "در این درس موضوع «PyPy» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PyPy: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "PyPy: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Implementation: PyPy\")\nprint(\"JIT-compiled implementation aimed at faster pure-Python code\")\nprint(\"Runtime name:\", sys.implementation.name)",
        "خروجی نمونه:\nImplementation: PyPy\nJIT-compiled implementation aimed at faster pure-Python code",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(22,
        "Jython",
        "در این درس موضوع «Jython» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Jython: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Jython: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Implementation: Jython\")\nprint(\"implementation for the JVM\")\nprint(\"Runtime name:\", sys.implementation.name)",
        "خروجی نمونه:\nImplementation: Jython\nimplementation for the JVM",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(23,
        "IronPython",
        "در این درس موضوع «IronPython» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["IronPython: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "IronPython: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Implementation: IronPython\")\nprint(\"implementation for the .NET runtime\")\nprint(\"Runtime name:\", sys.implementation.name)",
        "خروجی نمونه:\nImplementation: IronPython\nimplementation for the .NET runtime",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(24,
        "MicroPython",
        "در این درس موضوع «MicroPython» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MicroPython: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "MicroPython: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Implementation: MicroPython\")\nprint(\"compact implementation for microcontrollers\")\nprint(\"Runtime name:\", sys.implementation.name)",
        "خروجی نمونه:\nImplementation: MicroPython\ncompact implementation for microcontrollers",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(25,
        "CircuitPython",
        "در این درس موضوع «CircuitPython» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CircuitPython: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "CircuitPython: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\nprint(\"Implementation: CircuitPython\")\nprint(\"MicroPython-based runtime for Adafruit boards\")\nprint(\"Runtime name:\", sys.implementation.name)",
        "خروجی نمونه:\nImplementation: CircuitPython\nMicroPython-based runtime for Adafruit boards",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(26,
        "Python vs Java",
        "در این درس موضوع «Python vs Java» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python vs Java: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python vs Java: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "comparison = {\"Python\": \"general-purpose\", \"ava\": \"different trade-offs\"}\nfor language, summary in comparison.items():\n    print(f\"{language}: {summary}\")",
        "خروجی نمونه:\nPython: general-purpose\nava: different trade-offs",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(27,
        "Python vs JavaScript",
        "در این درس موضوع «Python vs JavaScript» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python vs JavaScript: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python vs JavaScript: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "comparison = {\"Python\": \"general-purpose\", \"avaScript\": \"different trade-offs\"}\nfor language, summary in comparison.items():\n    print(f\"{language}: {summary}\")",
        "خروجی نمونه:\nPython: general-purpose\navaScript: different trade-offs",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(28,
        "Python vs C++",
        "در این درس موضوع «Python vs C++» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python vs C++: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python vs C++: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "comparison = {\"Python\": \"general-purpose\", \"++\": \"different trade-offs\"}\nfor language, summary in comparison.items():\n    print(f\"{language}: {summary}\")",
        "خروجی نمونه:\nPython: general-purpose\n++: different trade-offs",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(29,
        "Python vs C#",
        "در این درس موضوع «Python vs C#» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python vs C#: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python vs C#: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "comparison = {\"Python\": \"general-purpose\", \"#\": \"different trade-offs\"}\nfor language, summary in comparison.items():\n    print(f\"{language}: {summary}\")",
        "خروجی نمونه:\nPython: general-purpose\n#: different trade-offs",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

    add(30,
        "Python Ecosystem",
        "در این درس موضوع «Python Ecosystem» را در بخش «مفاهیم پایه و کاربردهای عمومی پایتون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Ecosystem: جایگاه و کاربرد این موضوع را در «مفاهیم پایه و کاربردهای عمومی پایتون» تشخیص دهید.", "Python Ecosystem: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مفاهیم پایه و کاربردهای عمومی پایتون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "domains = {\n    \"web\": \"Django, Flask, FastAPI\",\n    \"data\": \"NumPy, Pandas, Matplotlib\",\n    \"ai\": \"scikit-learn, PyTorch, TensorFlow\",\n    \"automation\": \"requests, Playwright, subprocess\",\n}\nfor name, tools in domains.items():\n    print(f\"{name}: {tools}\")",
        "خروجی نمونه:\nweb: Django, Flask, FastAPI\ndata: NumPy, Pandas, Matplotlib\nai: scikit-learn, PyTorch, TensorFlow\nautomation: requests, Playwright, subprocess",
        "برای یادگیری پایتون هر مثال را اجرا کنید و خروجی را با تغییر ورودی‌ها مقایسه نمایید.",
        "python");

})();
