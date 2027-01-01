(function () {
    const add = pythonGroup("29. Python File System and Path Handling");

    add(841,
        "File System Fundamentals",
        "در این درس موضوع «File System Fundamentals» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["File System Fundamentals: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "File System Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(842,
        "File Paths",
        "در این درس موضوع «File Paths» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["File Paths: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "File Paths: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(843,
        "Absolute Paths",
        "در این درس موضوع «Absolute Paths» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Absolute Paths: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Absolute Paths: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(844,
        "Relative Paths",
        "در این درس موضوع «Relative Paths» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Relative Paths: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Relative Paths: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(845,
        "Current Working Directory",
        "در این درس موضوع «Current Working Directory» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Current Working Directory: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Current Working Directory: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    old = os.getcwd()\n    os.chdir(folder)\n    with open(\"note.txt\", \"w\", encoding=\"utf-8\") as file:\n        file.write(\"hello\")\n    print(os.getcwd() == os.path.abspath(folder))\n    print(os.listdir(\".\"))\n    os.chdir(old)",
        "خروجی نمونه:\nTrue\n['note.txt']",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(846,
        "os.getcwd()",
        "در این درس موضوع «os.getcwd()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.getcwd(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.getcwd(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    old = os.getcwd()\n    os.chdir(folder)\n    with open(\"note.txt\", \"w\", encoding=\"utf-8\") as file:\n        file.write(\"hello\")\n    print(os.getcwd() == os.path.abspath(folder))\n    print(os.listdir(\".\"))\n    os.chdir(old)",
        "خروجی نمونه:\nTrue\n['note.txt']",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(847,
        "os.chdir()",
        "در این درس موضوع «os.chdir()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.chdir(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.chdir(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    old = os.getcwd()\n    os.chdir(folder)\n    with open(\"note.txt\", \"w\", encoding=\"utf-8\") as file:\n        file.write(\"hello\")\n    print(os.getcwd() == os.path.abspath(folder))\n    print(os.listdir(\".\"))\n    os.chdir(old)",
        "خروجی نمونه:\nTrue\n['note.txt']",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(848,
        "os.listdir()",
        "در این درس موضوع «os.listdir()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.listdir(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.listdir(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    old = os.getcwd()\n    os.chdir(folder)\n    with open(\"note.txt\", \"w\", encoding=\"utf-8\") as file:\n        file.write(\"hello\")\n    print(os.getcwd() == os.path.abspath(folder))\n    print(os.listdir(\".\"))\n    os.chdir(old)",
        "خروجی نمونه:\nTrue\n['note.txt']",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(849,
        "os.mkdir()",
        "در این درس موضوع «os.mkdir()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.mkdir(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.mkdir(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    os.makedirs(os.path.join(folder, \"a\", \"b\"))\n    file1 = os.path.join(folder, \"a\", \"old.txt\")\n    file2 = os.path.join(folder, \"a\", \"new.txt\")\n    open(file1, \"w\").close()\n    os.rename(file1, file2)\n    os.replace(file2, os.path.join(folder, \"a\", \"final.txt\"))\n    print(os.path.exists(os.path.join(folder, \"a\", \"final.txt\")))\n    os.remove(os.path.join(folder, \"a\", \"final.txt\"))\n    os.rmdir(os.path.join(folder, \"a\", \"b\"))\n    print(\"operations completed\")",
        "خروجی نمونه:\nTrue\noperations completed",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(850,
        "os.makedirs()",
        "در این درس موضوع «os.makedirs()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.makedirs(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.makedirs(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    os.makedirs(os.path.join(folder, \"a\", \"b\"))\n    file1 = os.path.join(folder, \"a\", \"old.txt\")\n    file2 = os.path.join(folder, \"a\", \"new.txt\")\n    open(file1, \"w\").close()\n    os.rename(file1, file2)\n    os.replace(file2, os.path.join(folder, \"a\", \"final.txt\"))\n    print(os.path.exists(os.path.join(folder, \"a\", \"final.txt\")))\n    os.remove(os.path.join(folder, \"a\", \"final.txt\"))\n    os.rmdir(os.path.join(folder, \"a\", \"b\"))\n    print(\"operations completed\")",
        "خروجی نمونه:\nTrue\noperations completed",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(851,
        "os.remove()",
        "در این درس موضوع «os.remove()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.remove(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.remove(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    os.makedirs(os.path.join(folder, \"a\", \"b\"))\n    file1 = os.path.join(folder, \"a\", \"old.txt\")\n    file2 = os.path.join(folder, \"a\", \"new.txt\")\n    open(file1, \"w\").close()\n    os.rename(file1, file2)\n    os.replace(file2, os.path.join(folder, \"a\", \"final.txt\"))\n    print(os.path.exists(os.path.join(folder, \"a\", \"final.txt\")))\n    os.remove(os.path.join(folder, \"a\", \"final.txt\"))\n    os.rmdir(os.path.join(folder, \"a\", \"b\"))\n    print(\"operations completed\")",
        "خروجی نمونه:\nTrue\noperations completed",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(852,
        "os.rmdir()",
        "در این درس موضوع «os.rmdir()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.rmdir(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.rmdir(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    os.makedirs(os.path.join(folder, \"a\", \"b\"))\n    file1 = os.path.join(folder, \"a\", \"old.txt\")\n    file2 = os.path.join(folder, \"a\", \"new.txt\")\n    open(file1, \"w\").close()\n    os.rename(file1, file2)\n    os.replace(file2, os.path.join(folder, \"a\", \"final.txt\"))\n    print(os.path.exists(os.path.join(folder, \"a\", \"final.txt\")))\n    os.remove(os.path.join(folder, \"a\", \"final.txt\"))\n    os.rmdir(os.path.join(folder, \"a\", \"b\"))\n    print(\"operations completed\")",
        "خروجی نمونه:\nTrue\noperations completed",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(853,
        "os.rename()",
        "در این درس موضوع «os.rename()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.rename(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.rename(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    os.makedirs(os.path.join(folder, \"a\", \"b\"))\n    file1 = os.path.join(folder, \"a\", \"old.txt\")\n    file2 = os.path.join(folder, \"a\", \"new.txt\")\n    open(file1, \"w\").close()\n    os.rename(file1, file2)\n    os.replace(file2, os.path.join(folder, \"a\", \"final.txt\"))\n    print(os.path.exists(os.path.join(folder, \"a\", \"final.txt\")))\n    os.remove(os.path.join(folder, \"a\", \"final.txt\"))\n    os.rmdir(os.path.join(folder, \"a\", \"b\"))\n    print(\"operations completed\")",
        "خروجی نمونه:\nTrue\noperations completed",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(854,
        "os.replace()",
        "در این درس موضوع «os.replace()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.replace(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.replace(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    os.makedirs(os.path.join(folder, \"a\", \"b\"))\n    file1 = os.path.join(folder, \"a\", \"old.txt\")\n    file2 = os.path.join(folder, \"a\", \"new.txt\")\n    open(file1, \"w\").close()\n    os.rename(file1, file2)\n    os.replace(file2, os.path.join(folder, \"a\", \"final.txt\"))\n    print(os.path.exists(os.path.join(folder, \"a\", \"final.txt\")))\n    os.remove(os.path.join(folder, \"a\", \"final.txt\"))\n    os.rmdir(os.path.join(folder, \"a\", \"b\"))\n    print(\"operations completed\")",
        "خروجی نمونه:\nTrue\noperations completed",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(855,
        "os.path Module",
        "در این درس موضوع «os.path Module» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path Module: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file_path = os.path.join(folder, \"file.txt\")\n    open(file_path, \"w\").close()\n    print(os.path.exists(file_path))\n    print(os.path.isfile(file_path))\n    print(os.path.isdir(folder))\n    print(os.path.isdir(file_path))",
        "خروجی نمونه:\nTrue\nTrue\nTrue\nFalse",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(856,
        "os.path.join()",
        "در این درس موضوع «os.path.join()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.join(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.join(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(857,
        "os.path.exists()",
        "در این درس موضوع «os.path.exists()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.exists(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.exists(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file_path = os.path.join(folder, \"file.txt\")\n    open(file_path, \"w\").close()\n    print(os.path.exists(file_path))\n    print(os.path.isfile(file_path))\n    print(os.path.isdir(folder))\n    print(os.path.isdir(file_path))",
        "خروجی نمونه:\nTrue\nTrue\nTrue\nFalse",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(858,
        "os.path.isfile()",
        "در این درس موضوع «os.path.isfile()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.isfile(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.isfile(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file_path = os.path.join(folder, \"file.txt\")\n    open(file_path, \"w\").close()\n    print(os.path.exists(file_path))\n    print(os.path.isfile(file_path))\n    print(os.path.isdir(folder))\n    print(os.path.isdir(file_path))",
        "خروجی نمونه:\nTrue\nTrue\nTrue\nFalse",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(859,
        "os.path.isdir()",
        "در این درس موضوع «os.path.isdir()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.isdir(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.isdir(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file_path = os.path.join(folder, \"file.txt\")\n    open(file_path, \"w\").close()\n    print(os.path.exists(file_path))\n    print(os.path.isfile(file_path))\n    print(os.path.isdir(folder))\n    print(os.path.isdir(file_path))",
        "خروجی نمونه:\nTrue\nTrue\nTrue\nFalse",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(860,
        "os.path.basename()",
        "در این درس موضوع «os.path.basename()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.basename(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.basename(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(861,
        "os.path.dirname()",
        "در این درس موضوع «os.path.dirname()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.dirname(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.dirname(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(862,
        "os.path.abspath()",
        "در این درس موضوع «os.path.abspath()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os.path.abspath(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "os.path.abspath(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nfrom pathlib import Path\n\njoined = os.path.join(\"data\", \"reports\", \"sales.csv\")\npath = Path(\"data\") / \"reports\" / \"sales.csv\"\nprint(joined)\nprint(os.path.basename(joined))\nprint(os.path.dirname(joined))\nprint(os.path.isabs(joined), path.is_absolute())\nprint(os.path.abspath(\"sales.csv\").endswith(\"sales.csv\"))",
        "خروجی نمونه:\ndata\\\\reports\\\\sales.csv\nsales.csv\ndata\\\\reports\nFalse False\nTrue",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(863,
        "pathlib Module",
        "در این درس موضوع «pathlib Module» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["pathlib Module: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "pathlib Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\n\npath = Path(\"reports\") / \"2026\" / \"summary.txt\"\nprint(path)\nprint(path.name, path.stem, path.suffix)\nprint(path.parent)\nprint(path.parts)",
        "خروجی نمونه:\nreports\\\\2026\\\\summary.txt\nsummary.txt summary .txt\nreports\\\\2026\n('reports', '2026', 'summary.txt')",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(864,
        "Path Objects",
        "در این درس موضوع «Path Objects» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path Objects: جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\n\npath = Path(\"reports\") / \"2026\" / \"summary.txt\"\nprint(path)\nprint(path.name, path.stem, path.suffix)\nprint(path.parent)\nprint(path.parts)",
        "خروجی نمونه:\nreports\\\\2026\\\\summary.txt\nsummary.txt summary .txt\nreports\\\\2026\n('reports', '2026', 'summary.txt')",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(865,
        "Path.read_text()",
        "در این درس موضوع «Path.read_text()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path.read_text(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path.read_text(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"message.txt\"\n    file.write_text(\"Hello, Path!\", encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nHello, Path!",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(866,
        "Path.write_text()",
        "در این درس موضوع «Path.write_text()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path.write_text(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path.write_text(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"message.txt\"\n    file.write_text(\"Hello, Path!\", encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nHello, Path!",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(867,
        "Path.read_bytes()",
        "در این درس موضوع «Path.read_bytes()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path.read_bytes(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path.read_bytes(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"data.bin\"\n    file.write_bytes(b\"\\x00\\x01\\x02\")\n    print(file.read_bytes())",
        "خروجی نمونه:\nb'\\\\x00\\\\x01\\\\x02'",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(868,
        "Path.write_bytes()",
        "در این درس موضوع «Path.write_bytes()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path.write_bytes(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path.write_bytes(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"data.bin\"\n    file.write_bytes(b\"\\x00\\x01\\x02\")\n    print(file.read_bytes())",
        "خروجی نمونه:\nb'\\\\x00\\\\x01\\\\x02'",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(869,
        "Path.glob()",
        "در این درس موضوع «Path.glob()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path.glob(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path.glob(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    (root / \"a.txt\").write_text(\"a\")\n    (root / \"sub\").mkdir()\n    (root / \"sub\" / \"b.txt\").write_text(\"b\")\n    print(sorted(p.name for p in root.glob(\"*.txt\")))\n    print(sorted(p.name for p in root.rglob(\"*.txt\")))",
        "خروجی نمونه:\n['a.txt']\n['a.txt', 'b.txt']",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

    add(870,
        "Path.rglob()",
        "در این درس موضوع «Path.rglob()» را در بخش «مسیرها، پیمایش و مدیریت فایل‌سیستم» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path.rglob(): جایگاه و کاربرد این موضوع را در «مسیرها، پیمایش و مدیریت فایل‌سیستم» تشخیص دهید.", "Path.rglob(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: مسیرها، پیمایش و مدیریت فایل‌سیستم را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    (root / \"a.txt\").write_text(\"a\")\n    (root / \"sub\").mkdir()\n    (root / \"sub\" / \"b.txt\").write_text(\"b\")\n    print(sorted(p.name for p in root.glob(\"*.txt\")))\n    print(sorted(p.name for p in root.rglob(\"*.txt\")))",
        "خروجی نمونه:\n['a.txt']\n['a.txt', 'b.txt']",
        "برای کارهای جدید pathlib را ترجیح دهید، اما با APIهای موجود os.path سازگار بمانید.",
        "python");

})();
