(function () {
    const add = pythonGroup("46. Python Concurrency with Threads");

    add(1351,
        "Introduction to Concurrency",
        "در این درس موضوع «Introduction to Concurrency» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Concurrency: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Introduction to Concurrency: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1352,
        "Concurrency vs Parallelism",
        "در این درس موضوع «Concurrency vs Parallelism» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Concurrency vs Parallelism: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Concurrency vs Parallelism: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1353,
        "Threading",
        "در این درس موضوع «Threading» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Threading: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Threading: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1354,
        "Processes vs Threads",
        "در این درس موضوع «Processes vs Threads» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Processes vs Threads: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Processes vs Threads: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1355,
        "threading Module",
        "در این درس موضوع «threading Module» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["threading Module: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "threading Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1356,
        "Creating Threads",
        "در این درس موضوع «Creating Threads» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Threads: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Creating Threads: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1357,
        "Starting Threads",
        "در این درس موضوع «Starting Threads» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Starting Threads: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Starting Threads: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1358,
        "Joining Threads",
        "در این درس موضوع «Joining Threads» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Joining Threads: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Joining Threads: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1359,
        "Thread Names",
        "در این درس موضوع «Thread Names» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread Names: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread Names: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef worker(name):\n    time.sleep(0.01)\n    print(\"working:\", name)\n\nthread = threading.Thread(target=worker, args=(\"job-1\",), name=\"WorkerThread\")\nthread.start()\nthread.join()\nprint(\"finished:\", thread.name)",
        "خروجی نمونه:\nworking: job-1\nfinished: WorkerThread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1360,
        "Thread Daemon",
        "در این درس موضوع «Thread Daemon» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread Daemon: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread Daemon: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef background():\n    time.sleep(5)\n\nthread = threading.Thread(target=background, daemon=True)\nthread.start()\nprint(thread.daemon, thread.is_alive())",
        "خروجی نمونه:\nTrue True",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1361,
        "Thread Lifecycle",
        "در این درس موضوع «Thread Lifecycle» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread Lifecycle: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread Lifecycle: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\nimport time\n\ndef background():\n    time.sleep(5)\n\nthread = threading.Thread(target=background, daemon=True)\nthread.start()\nprint(thread.daemon, thread.is_alive())",
        "خروجی نمونه:\nTrue True",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1362,
        "Thread Synchronization",
        "در این درس موضوع «Thread Synchronization» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread Synchronization: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread Synchronization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nbalance = 0\nlock = threading.Lock()\n\ndef deposit(amount):\n    global balance\n    for _ in range(1000):\n        with lock:\n            balance += amount\n\nthreads = [threading.Thread(target=deposit, args=(1,)) for _ in range(4)]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()\nprint(balance)",
        "خروجی نمونه:\n4000",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1363,
        "Race Conditions",
        "در این درس موضوع «Race Conditions» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Race Conditions: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Race Conditions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nbalance = 0\nlock = threading.Lock()\n\ndef deposit(amount):\n    global balance\n    for _ in range(1000):\n        with lock:\n            balance += amount\n\nthreads = [threading.Thread(target=deposit, args=(1,)) for _ in range(4)]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()\nprint(balance)",
        "خروجی نمونه:\n4000",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1364,
        "Thread Safety",
        "در این درس موضوع «Thread Safety» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread Safety: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread Safety: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nbalance = 0\nlock = threading.Lock()\n\ndef deposit(amount):\n    global balance\n    for _ in range(1000):\n        with lock:\n            balance += amount\n\nthreads = [threading.Thread(target=deposit, args=(1,)) for _ in range(4)]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()\nprint(balance)",
        "خروجی نمونه:\n4000",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1365,
        "Locks",
        "در این درس موضوع «Locks» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Locks: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Locks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nbalance = 0\nlock = threading.Lock()\n\ndef deposit(amount):\n    global balance\n    for _ in range(1000):\n        with lock:\n            balance += amount\n\nthreads = [threading.Thread(target=deposit, args=(1,)) for _ in range(4)]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()\nprint(balance)",
        "خروجی نمونه:\n4000",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1366,
        "RLock",
        "در این درس موضوع «RLock» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["RLock: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "RLock: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nlock = threading.RLock()\nwith lock:\n    with lock:\n        print(\"re-entered lock\")",
        "خروجی نمونه:\nre-entered lock",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1367,
        "Semaphore",
        "در این درس موضوع «Semaphore» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Semaphore: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Semaphore: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nsemaphore = threading.BoundedSemaphore(2)\nwith semaphore:\n    print(\"slot acquired\")\nprint(\"released\")",
        "خروجی نمونه:\nslot acquired\nreleased",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1368,
        "BoundedSemaphore",
        "در این درس موضوع «BoundedSemaphore» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["BoundedSemaphore: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "BoundedSemaphore: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nsemaphore = threading.BoundedSemaphore(2)\nwith semaphore:\n    print(\"slot acquired\")\nprint(\"released\")",
        "خروجی نمونه:\nslot acquired\nreleased",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1369,
        "Event",
        "در این درس موضوع «Event» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Event: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Event: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nevent = threading.Event()\nevent.set()\nprint(event.is_set())\nevent.clear()\nprint(event.wait(timeout=0.01))",
        "خروجی نمونه:\nTrue\nFalse",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1370,
        "Condition",
        "در این درس موضوع «Condition» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Condition: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Condition: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\ncondition = threading.Condition()\nwith condition:\n    condition.notify_all()\nprint(\"condition notified\")",
        "خروجی نمونه:\ncondition notified",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1371,
        "Barrier",
        "در این درس موضوع «Barrier» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Barrier: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Barrier: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nbarrier = threading.Barrier(2)\ndef task():\n    print(\"reached\", barrier.wait())\n\nthreads = [threading.Thread(target=task) for _ in range(2)]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()",
        "خروجی نمونه:\nreached 0\nreached 1",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1372,
        "Thread-Local Data",
        "در این درس موضوع «Thread-Local Data» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread-Local Data: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread-Local Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\nlocal = threading.local()\ndef worker(value):\n    local.value = value\n    print(local.value)\n\nworker(\"main\")\nthread = threading.Thread(target=worker, args=(\"thread\",))\nthread.start()\nthread.join()",
        "خروجی نمونه:\nmain\nthread",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1373,
        "Queue",
        "در این درس موضوع «Queue» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Queue: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Queue: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import queue\nimport threading\n\nwork = queue.Queue()\nfor number in range(3):\n    work.put(number)\n\nresults = []\ndef worker():\n    while not work.empty():\n        results.append(work.get() * 2)\n        work.task_done()\n\nthread = threading.Thread(target=worker)\nthread.start()\nthread.join()\nprint(sorted(results))",
        "خروجی نمونه:\n[0, 2, 4]",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1374,
        "queue Module",
        "در این درس موضوع «queue Module» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["queue Module: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "queue Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import queue\nimport threading\n\nwork = queue.Queue()\nfor number in range(3):\n    work.put(number)\n\nresults = []\ndef worker():\n    while not work.empty():\n        results.append(work.get() * 2)\n        work.task_done()\n\nthread = threading.Thread(target=worker)\nthread.start()\nthread.join()\nprint(sorted(results))",
        "خروجی نمونه:\n[0, 2, 4]",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1375,
        "Producer-Consumer Pattern",
        "در این درس موضوع «Producer-Consumer Pattern» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Producer-Consumer Pattern: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Producer-Consumer Pattern: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import queue\nimport threading\n\nwork = queue.Queue()\nfor number in range(3):\n    work.put(number)\n\nresults = []\ndef worker():\n    while not work.empty():\n        results.append(work.get() * 2)\n        work.task_done()\n\nthread = threading.Thread(target=worker)\nthread.start()\nthread.join()\nprint(sorted(results))",
        "خروجی نمونه:\n[0, 2, 4]",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1376,
        "Thread Pools",
        "در این درس موضوع «Thread Pools» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Thread Pools: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Thread Pools: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ThreadPoolExecutor\n\ndef square(n):\n    return n * n\n\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(square, range(5)))\nprint(results)",
        "خروجی نمونه:\n[0, 1, 4, 9, 16]",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1377,
        "ThreadPoolExecutor",
        "در این درس موضوع «ThreadPoolExecutor» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ThreadPoolExecutor: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "ThreadPoolExecutor: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ThreadPoolExecutor\n\ndef square(n):\n    return n * n\n\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(square, range(5)))\nprint(results)",
        "خروجی نمونه:\n[0, 1, 4, 9, 16]",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1378,
        "Deadlocks",
        "در این درس موضوع «Deadlocks» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Deadlocks: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Deadlocks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\n# Always acquire multiple locks in the same order.\nfirst = threading.Lock()\nsecond = threading.Lock()\nwith first:\n    with second:\n        print(\"safe lock ordering\")\nprint(\"GIL protects Python objects, not multi-step business logic.\")",
        "خروجی نمونه:\nsafe lock ordering\nGIL protects Python objects, not multi-step business logic.",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1379,
        "Global Interpreter Lock",
        "در این درس موضوع «Global Interpreter Lock» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Global Interpreter Lock: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Global Interpreter Lock: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\n# Always acquire multiple locks in the same order.\nfirst = threading.Lock()\nsecond = threading.Lock()\nwith first:\n    with second:\n        print(\"safe lock ordering\")\nprint(\"GIL protects Python objects, not multi-step business logic.\")",
        "خروجی نمونه:\nsafe lock ordering\nGIL protects Python objects, not multi-step business logic.",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

    add(1380,
        "Threading Best Practices",
        "در این درس موضوع «Threading Best Practices» را در بخش «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Threading Best Practices: جایگاه و کاربرد این موضوع را در «تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor» تشخیص دهید.", "Threading Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: تردها، قفل‌ها، صف‌ها و ThreadPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import threading\n\n# Always acquire multiple locks in the same order.\nfirst = threading.Lock()\nsecond = threading.Lock()\nwith first:\n    with second:\n        print(\"safe lock ordering\")\nprint(\"GIL protects Python objects, not multi-step business logic.\")",
        "خروجی نمونه:\nsafe lock ordering\nGIL protects Python objects, not multi-step business logic.",
        "برای کارهای I/O-bound از ترد استفاده کنید، دسترسی به دادهٔ مشترک را قفل نمایید و از deadlock پرهیز کنید.",
        "python");

})();
