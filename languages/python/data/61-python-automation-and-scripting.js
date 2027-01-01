(function () {
    const add = pythonGroup("61. Python Automation and Scripting");

    add(1801,
        "Introduction to Automation",
        "در این درس موضوع «Introduction to Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Introduction to Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\n\ndef list_reports(folder):\n    return sorted(path.name for path in Path(folder).glob(\"*.csv\"))\n\nprint(\"Automation reduces repeated manual steps and human error.\")\nprint(\"Keep scripts small, idempotent and logged.\")",
        "خروجی نمونه:\nAutomation reduces repeated manual steps and human error.\nKeep scripts small, idempotent and logged.",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1802,
        "Python Automation Scripts",
        "در این درس موضوع «Python Automation Scripts» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Automation Scripts: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Python Automation Scripts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\n\ndef list_reports(folder):\n    return sorted(path.name for path in Path(folder).glob(\"*.csv\"))\n\nprint(\"Automation reduces repeated manual steps and human error.\")\nprint(\"Keep scripts small, idempotent and logged.\")",
        "خروجی نمونه:\nAutomation reduces repeated manual steps and human error.\nKeep scripts small, idempotent and logged.",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1803,
        "Operating System Automation",
        "در این درس موضوع «Operating System Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Operating System Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Operating System Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\nprint(os.name)\nprint(os.getcwd() != \"\")\nprint(\"PATH exists:\", \"PATH\" in os.environ)",
        "خروجی نمونه:\nnt\nTrue\nPATH exists: True",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1804,
        "os Module",
        "در این درس موضوع «os Module» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["os Module: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "os Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\nprint(os.name)\nprint(os.getcwd() != \"\")\nprint(\"PATH exists:\", \"PATH\" in os.environ)",
        "خروجی نمونه:\nnt\nTrue\nPATH exists: True",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1805,
        "sys Module",
        "در این درس موضوع «sys Module» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["sys Module: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "sys Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\n\nprint(sys.version_info.major)\nprint(len(sys.argv) >= 1)\nprint(sys.platform)",
        "خروجی نمونه:\n3\nTrue\nwin32",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1806,
        "subprocess Module",
        "در این درس موضوع «subprocess Module» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["subprocess Module: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "subprocess Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import subprocess\nimport sys\n\nresult = subprocess.run([sys.executable, \"-c\", \"print('hello from child')\"], capture_output=True, text=True, check=True)\nprint(result.stdout.strip())",
        "خروجی نمونه:\nhello from child",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1807,
        "Running External Commands",
        "در این درس موضوع «Running External Commands» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Running External Commands: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Running External Commands: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import subprocess\nimport sys\n\nresult = subprocess.run([sys.executable, \"-c\", \"print('hello from child')\"], capture_output=True, text=True, check=True)\nprint(result.stdout.strip())",
        "خروجی نمونه:\nhello from child",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1808,
        "Environment Variables",
        "در این درس موضوع «Environment Variables» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Environment Variables: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Environment Variables: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\nos.environ[\"APP_MODE\"] = \"production\"\nprint(os.environ[\"APP_MODE\"])\nprint(os.getenv(\"MISSING_KEY\", \"default\"))\ndel os.environ[\"APP_MODE\"]",
        "خروجی نمونه:\nproduction\ndefault",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1809,
        "Process Management",
        "در این درس موضوع «Process Management» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Management: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Process Management: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import subprocess\nimport sys\n\nprocess = subprocess.Popen([sys.executable, \"-c\", \"import time; time.sleep(5)\"])\nprint(\"running:\", process.poll() is None)\nprocess.terminate()\nprocess.wait()\nprint(\"stopped:\", process.returncode is not None)",
        "خروجی نمونه:\nrunning: True\nstopped: True",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1810,
        "File Automation",
        "در این درس موضوع «File Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["File Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "File Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    for name in (\"a.txt\", \"b.txt\"):\n        (root / name).write_text(\"data\", encoding=\"utf-8\")\n    for path in root.glob(\"*.txt\"):\n        path.rename(path.with_suffix(\".md\"))\n    print(sorted(path.name for path in root.iterdir()))",
        "خروجی نمونه:\n['a.md', 'b.md']",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1811,
        "Batch File Processing",
        "در این درس موضوع «Batch File Processing» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Batch File Processing: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Batch File Processing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    for name in (\"a.txt\", \"b.txt\"):\n        (root / name).write_text(\"data\", encoding=\"utf-8\")\n    for path in root.glob(\"*.txt\"):\n        path.rename(path.with_suffix(\".md\"))\n    print(sorted(path.name for path in root.iterdir()))",
        "خروجی نمونه:\n['a.md', 'b.md']",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1812,
        "Directory Automation",
        "در این درس موضوع «Directory Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Directory Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Directory Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import shutil\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    root = Path(folder)\n    source = root / \"source\"\n    source.mkdir()\n    (source / \"note.txt\").write_text(\"hello\", encoding=\"utf-8\")\n    target = root / \"backup\"\n    shutil.copytree(source, target)\n    print((target / \"note.txt\").read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nhello",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1813,
        "Scheduled Tasks",
        "در این درس موضوع «Scheduled Tasks» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Scheduled Tasks: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Scheduled Tasks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import schedule\n\ndef backup():\n    print(\"running backup\")\n\nschedule.every().day.at(\"02:00\").do(backup)\nschedule.every(10).minutes.do(backup)\nprint(len(schedule.jobs), \"jobs scheduled\")",
        "خروجی نمونه:\n2 jobs scheduled",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1814,
        "Task Scheduling",
        "در این درس موضوع «Task Scheduling» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Task Scheduling: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Task Scheduling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import schedule\n\ndef backup():\n    print(\"running backup\")\n\nschedule.every().day.at(\"02:00\").do(backup)\nschedule.every(10).minutes.do(backup)\nprint(len(schedule.jobs), \"jobs scheduled\")",
        "خروجی نمونه:\n2 jobs scheduled",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1815,
        "schedule Library",
        "در این درس موضوع «schedule Library» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["schedule Library: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "schedule Library: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import schedule\n\ndef backup():\n    print(\"running backup\")\n\nschedule.every().day.at(\"02:00\").do(backup)\nschedule.every(10).minutes.do(backup)\nprint(len(schedule.jobs), \"jobs scheduled\")",
        "خروجی نمونه:\n2 jobs scheduled",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1816,
        "Task Automation with Cron",
        "در این درس موضوع «Task Automation with Cron» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Task Automation with Cron: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Task Automation with Cron: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# m h dom mon dow command\\n0 2 * * * /usr/bin/python3 /home/app/backup.py >> /var/log/backup.log 2>&1",
        "خروجی نمونه:\nThe backup script runs every day at 02:00.",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "bash");

    add(1817,
        "Windows Task Scheduler",
        "در این درس موضوع «Windows Task Scheduler» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Windows Task Scheduler: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Windows Task Scheduler: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "schtasks /Create /SC DAILY /TN \"PythonBackup\" /TR \"python C:\\\\scripts\\\\backup.py\" /ST 02:00",
        "خروجی نمونه:\nSUCCESS: The scheduled task \"PythonBackup\" has successfully been created.",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "bash");

    add(1818,
        "Web Scraping Fundamentals",
        "در این درس موضوع «Web Scraping Fundamentals» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Web Scraping Fundamentals: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Web Scraping Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from html.parser import HTMLParser\n\nclass LinkParser(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.links = []\n    def handle_starttag(self, tag, attrs):\n        if tag == \"a\":\n            self.links.append(dict(attrs).get(\"href\"))\n\nparser = LinkParser()\nparser.feed('<a href=\"/home\">Home</a><a href=\"/docs\">Docs</a>')\nprint(parser.links)",
        "خروجی نمونه:\n['/home', '/docs']",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1819,
        "HTML Parsing",
        "در این درس موضوع «HTML Parsing» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTML Parsing: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "HTML Parsing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from html.parser import HTMLParser\n\nclass LinkParser(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.links = []\n    def handle_starttag(self, tag, attrs):\n        if tag == \"a\":\n            self.links.append(dict(attrs).get(\"href\"))\n\nparser = LinkParser()\nparser.feed('<a href=\"/home\">Home</a><a href=\"/docs\">Docs</a>')\nprint(parser.links)",
        "خروجی نمونه:\n['/home', '/docs']",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1820,
        "BeautifulSoup",
        "در این درس موضوع «BeautifulSoup» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["BeautifulSoup: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "BeautifulSoup: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from bs4 import BeautifulSoup\n\nhtml = \"<html><body><h1>Title</h1><p>Text</p></body></html>\"\nsoup = BeautifulSoup(html, \"html.parser\")\nprint(soup.h1.text, soup.find(\"p\").text)",
        "خروجی نمونه:\nTitle Text",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1821,
        "Scrapy",
        "در این درس موضوع «Scrapy» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Scrapy: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Scrapy: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import scrapy\n\nclass QuotesSpider(scrapy.Spider):\n    name = \"quotes\"\n    start_urls = [\"https://quotes.toscrape.com\"]\n    def parse(self, response):\n        for quote in response.css(\"div.quote\"):\n            yield {\"text\": quote.css(\"span.text::text\").get()}\n\nprint(\"Spider defined\")",
        "خروجی نمونه:\nSpider defined",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1822,
        "Playwright",
        "در این درس موضوع «Playwright» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Playwright: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Playwright: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto(\"https://example.com\")\n    print(page.title())\n    browser.close()",
        "خروجی نمونه:\nExample Domain",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1823,
        "Selenium",
        "در این درس موضوع «Selenium» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Selenium: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Selenium: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from selenium import webdriver\nfrom selenium.webdriver.common.by import By\n\ndriver = webdriver.Chrome()\ndriver.get(\"https://example.com\")\nelement = driver.find_element(By.TAG_NAME, \"h1\")\nprint(element.text)\nelement.send_keys(\"text\")\ndriver.quit()",
        "خروجی نمونه:\nExample Domain",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1824,
        "Browser Automation",
        "در این درس موضوع «Browser Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Browser Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Browser Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from selenium import webdriver\nfrom selenium.webdriver.common.by import By\n\ndriver = webdriver.Chrome()\ndriver.get(\"https://example.com\")\nelement = driver.find_element(By.TAG_NAME, \"h1\")\nprint(element.text)\nelement.send_keys(\"text\")\ndriver.quit()",
        "خروجی نمونه:\nExample Domain",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1825,
        "Form Automation",
        "در این درس موضوع «Form Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Form Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Form Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from selenium import webdriver\nfrom selenium.webdriver.common.by import By\n\ndriver = webdriver.Chrome()\ndriver.get(\"https://example.com\")\nelement = driver.find_element(By.TAG_NAME, \"h1\")\nprint(element.text)\nelement.send_keys(\"text\")\ndriver.quit()",
        "خروجی نمونه:\nExample Domain",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1826,
        "Web Data Extraction",
        "در این درس موضوع «Web Data Extraction» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Web Data Extraction: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Web Data Extraction: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from bs4 import BeautifulSoup\n\nhtml = \"<table><tr><td>Sara</td><td>18</td></tr><tr><td>Ali</td><td>20</td></tr></table>\"\nsoup = BeautifulSoup(html, \"html.parser\")\nrows = [[cell.text for cell in row.find_all(\"td\")] for row in soup.find_all(\"tr\")]\nprint(rows)",
        "خروجی نمونه:\n[['Sara', '18'], ['Ali', '20']]",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1827,
        "Excel Automation",
        "در این درس موضوع «Excel Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Excel Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Excel Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\nfrom openpyxl import Workbook, load_workbook\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"report.xlsx\"\n    workbook = Workbook()\n    sheet = workbook.active\n    sheet.append([\"name\", \"score\"])\n    sheet.append([\"Sara\", 18])\n    workbook.save(path)\n    loaded = load_workbook(path)\n    print(loaded.active[\"B2\"].value)",
        "خروجی نمونه:\n18",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1828,
        "openpyxl",
        "در این درس موضوع «openpyxl» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["openpyxl: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "openpyxl: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\nfrom openpyxl import Workbook, load_workbook\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"report.xlsx\"\n    workbook = Workbook()\n    sheet = workbook.active\n    sheet.append([\"name\", \"score\"])\n    sheet.append([\"Sara\", 18])\n    workbook.save(path)\n    loaded = load_workbook(path)\n    print(loaded.active[\"B2\"].value)",
        "خروجی نمونه:\n18",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1829,
        "PDF Processing",
        "در این درس موضوع «PDF Processing» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PDF Processing: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "PDF Processing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pypdf import PdfReader, PdfWriter\n\nreader = PdfReader(\"input.pdf\")\nprint(len(reader.pages))\nwriter = PdfWriter()\nwriter.add_page(reader.pages[0])\nwith open(\"first-page.pdf\", \"wb\") as file:\n    writer.write(file)",
        "خروجی نمونه:\n1",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

    add(1830,
        "Email Automation",
        "در این درس موضوع «Email Automation» را در بخش «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Email Automation: جایگاه و کاربرد این موضوع را در «اسکریپت‌نویسی، subprocess، scraping و اتوماسیون» تشخیص دهید.", "Email Automation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: اسکریپت‌نویسی، subprocess، scraping و اتوماسیون را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import smtplib\nfrom email.message import EmailMessage\n\nmessage = EmailMessage()\nmessage[\"Subject\"] = \"Report\"\nmessage[\"From\"] = \"sender@example.com\"\nmessage[\"To\"] = \"user@example.com\"\nmessage.set_content(\"The report is ready.\")\nwith smtplib.SMTP(\"smtp.example.com\", 587) as server:\n    server.starttls()\n    server.login(\"user\", \"password\")\n    server.send_message(message)\nprint(\"email sent\")",
        "خروجی نمونه:\nemail sent",
        "اسکریپت‌های خودکار را با لاگ، مدیریت خطا و محدودیت دسترسی بنویسید و ورودی‌ها را اعتبارسنجی کنید.",
        "python");

})();
