(function () {
    const add = pythonGroup("47. Python Multiprocessing and Parallel Execution");

    add(1381,
        "Introduction to Multiprocessing",
        "در این درس موضوع «Introduction to Multiprocessing» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Multiprocessing: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Introduction to Multiprocessing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1382,
        "multiprocessing Module",
        "در این درس موضوع «multiprocessing Module» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["multiprocessing Module: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "multiprocessing Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1383,
        "Creating Processes",
        "در این درس موضوع «Creating Processes» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Processes: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Creating Processes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1384,
        "Process Objects",
        "در این درس موضوع «Process Objects» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Objects: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Process Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1385,
        "Process Lifecycle",
        "در این درس موضوع «Process Lifecycle» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Lifecycle: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Process Lifecycle: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1386,
        "Starting Processes",
        "در این درس موضوع «Starting Processes» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Starting Processes: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Starting Processes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1387,
        "Joining Processes",
        "در این درس موضوع «Joining Processes» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Joining Processes: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Joining Processes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1388,
        "Process Termination",
        "در این درس موضوع «Process Termination» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Termination: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Process Termination: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nimport os\n\ndef worker(name):\n    print(\"child:\", name, os.getpid() != os.getppid())\n\nif __name__ == \"__main__\":\n    process = multiprocessing.Process(target=worker, args=(\"job-1\",))\n    process.start()\n    process.join()\n    print(\"exit code:\", process.exitcode)",
        "خروجی نمونه:\nchild: job-1 True\nexit code: 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1389,
        "Process Communication",
        "در این درس موضوع «Process Communication» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Communication: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Process Communication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef producer(queue):\n    queue.put(\"message\")\n\nif __name__ == \"__main__\":\n    queue = multiprocessing.Queue()\n    process = multiprocessing.Process(target=producer, args=(queue,))\n    process.start()\n    print(queue.get())\n    process.join()",
        "خروجی نمونه:\nmessage",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1390,
        "Queues",
        "در این درس موضوع «Queues» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Queues: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Queues: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef producer(queue):\n    queue.put(\"message\")\n\nif __name__ == \"__main__\":\n    queue = multiprocessing.Queue()\n    process = multiprocessing.Process(target=producer, args=(queue,))\n    process.start()\n    print(queue.get())\n    process.join()",
        "خروجی نمونه:\nmessage",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1391,
        "Pipes",
        "در این درس موضوع «Pipes» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pipes: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Pipes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef sender(connection):\n    connection.send(\"hello\")\n    connection.close()\n\nif __name__ == \"__main__\":\n    parent, child = multiprocessing.Pipe()\n    process = multiprocessing.Process(target=sender, args=(child,))\n    process.start()\n    print(parent.recv())\n    process.join()",
        "خروجی نمونه:\nhello",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1392,
        "Shared Memory",
        "در این درس موضوع «Shared Memory» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Shared Memory: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Shared Memory: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef increment(value):\n    with value.get_lock():\n        value.value += 1\n\nif __name__ == \"__main__\":\n    counter = multiprocessing.Value(\"i\", 0)\n    process = multiprocessing.Process(target=increment, args=(counter,))\n    process.start()\n    process.join()\n    print(counter.value)",
        "خروجی نمونه:\n1",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1393,
        "Shared Values",
        "در این درس موضوع «Shared Values» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Shared Values: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Shared Values: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef increment(value):\n    with value.get_lock():\n        value.value += 1\n\nif __name__ == \"__main__\":\n    counter = multiprocessing.Value(\"i\", 0)\n    process = multiprocessing.Process(target=increment, args=(counter,))\n    process.start()\n    process.join()\n    print(counter.value)",
        "خروجی نمونه:\n1",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1394,
        "Shared Arrays",
        "در این درس موضوع «Shared Arrays» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Shared Arrays: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Shared Arrays: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef update(array):\n    array[0] = 99\n\nif __name__ == \"__main__\":\n    array = multiprocessing.Array(\"i\", [1, 2, 3])\n    process = multiprocessing.Process(target=update, args=(array,))\n    process.start()\n    process.join()\n    print(list(array))",
        "خروجی نمونه:\n[99, 2, 3]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1395,
        "Managers",
        "در این درس موضوع «Managers» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Managers: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Managers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\ndef add_item(shared, value):\n    shared.append(value)\n\nif __name__ == \"__main__\":\n    with multiprocessing.Manager() as manager:\n        shared = manager.list()\n        process = multiprocessing.Process(target=add_item, args=(shared, \"item\"))\n        process.start()\n        process.join()\n        print(list(shared))",
        "خروجی نمونه:\n['item']",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1396,
        "Process Pools",
        "در این درس موضوع «Process Pools» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Pools: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Process Pools: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from multiprocessing import Pool\n\ndef square(n):\n    return n * n\n\nif __name__ == \"__main__\":\n    with Pool(2) as pool:\n        print(pool.map(square, [1, 2, 3, 4]))",
        "خروجی نمونه:\n[1, 4, 9, 16]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1397,
        "Pool Class",
        "در این درس موضوع «Pool Class» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pool Class: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Pool Class: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from multiprocessing import Pool\n\ndef square(n):\n    return n * n\n\nif __name__ == \"__main__\":\n    with Pool(2) as pool:\n        print(pool.map(square, [1, 2, 3, 4]))",
        "خروجی نمونه:\n[1, 4, 9, 16]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1398,
        "ProcessPoolExecutor",
        "در این درس موضوع «ProcessPoolExecutor» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ProcessPoolExecutor: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "ProcessPoolExecutor: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ProcessPoolExecutor\n\ndef double(n):\n    return n * 2\n\nif __name__ == \"__main__\":\n    with ProcessPoolExecutor(max_workers=2) as executor:\n        print(list(executor.map(double, [1, 2, 3])))",
        "خروجی نمونه:\n[2, 4, 6]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1399,
        "Concurrent Futures",
        "در این درس موضوع «Concurrent Futures» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Concurrent Futures: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Concurrent Futures: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ProcessPoolExecutor\n\ndef double(n):\n    return n * 2\n\nif __name__ == \"__main__\":\n    with ProcessPoolExecutor(max_workers=2) as executor:\n        print(list(executor.map(double, [1, 2, 3])))",
        "خروجی نمونه:\n[2, 4, 6]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1400,
        "Future Objects",
        "در این درس موضوع «Future Objects» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Future Objects: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Future Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ProcessPoolExecutor\n\ndef double(n):\n    return n * 2\n\nif __name__ == \"__main__\":\n    with ProcessPoolExecutor(max_workers=2) as executor:\n        print(list(executor.map(double, [1, 2, 3])))",
        "خروجی نمونه:\n[2, 4, 6]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1401,
        "Executor Objects",
        "در این درس موضوع «Executor Objects» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Executor Objects: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Executor Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ProcessPoolExecutor\n\ndef double(n):\n    return n * 2\n\nif __name__ == \"__main__\":\n    with ProcessPoolExecutor(max_workers=2) as executor:\n        print(list(executor.map(double, [1, 2, 3])))",
        "خروجی نمونه:\n[2, 4, 6]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1402,
        "as_completed()",
        "در این درس موضوع «as_completed()» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["as_completed(): جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "as_completed(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ThreadPoolExecutor, as_completed\n\ndef square(n):\n    return n * n\n\nwith ThreadPoolExecutor() as executor:\n    futures = [executor.submit(square, n) for n in range(4)]\n    print(sorted(future.result() for future in as_completed(futures)))",
        "خروجی نمونه:\n[0, 1, 4, 9]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1403,
        "wait()",
        "در این درس موضوع «wait()» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["wait(): جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "wait(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ThreadPoolExecutor, wait\n\nwith ThreadPoolExecutor() as executor:\n    futures = [executor.submit(lambda x: x * 2, n) for n in range(3)]\n    done, pending = wait(futures)\n    print(len(done), len(pending))",
        "خروجی نمونه:\n3 0",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1404,
        "map()",
        "در این درس موضوع «map()» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["map(): جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "map(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ProcessPoolExecutor\n\ndef double(n):\n    return n * 2\n\nif __name__ == \"__main__\":\n    with ProcessPoolExecutor(max_workers=2) as executor:\n        print(list(executor.map(double, [1, 2, 3])))",
        "خروجی نمونه:\n[2, 4, 6]",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1405,
        "submit()",
        "در این درس موضوع «submit()» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["submit(): جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "submit(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from concurrent.futures import ThreadPoolExecutor\n\nwith ThreadPoolExecutor() as executor:\n    future = executor.submit(pow, 2, 10)\n    print(future.result())",
        "خروجی نمونه:\n1024",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1406,
        "Process Start Methods",
        "در این درس موضوع «Process Start Methods» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Process Start Methods: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Process Start Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\nprint(multiprocessing.get_all_start_methods())",
        "خروجی نمونه:\n['spawn', 'fork', 'forkserver']",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1407,
        "Spawn",
        "در این درس موضوع «Spawn» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Spawn: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Spawn: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\nif __name__ == \"__main__\":\n    multiprocessing.set_start_method(\"spawn\", force=True)\n    print(multiprocessing.get_start_method())",
        "خروجی نمونه:\nspawn",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1408,
        "Fork",
        "در این درس موضوع «Fork» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Fork: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Fork: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\nif __name__ == \"__main__\":\n    multiprocessing.set_start_method(\"fork\", force=True)\n    print(multiprocessing.get_start_method())",
        "خروجی نمونه:\nfork",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1409,
        "Forkserver",
        "در این درس موضوع «Forkserver» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Forkserver: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Forkserver: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\nif __name__ == \"__main__\":\n    multiprocessing.set_start_method(\"forkserver\", force=True)\n    print(multiprocessing.get_start_method())",
        "خروجی نمونه:\nforkserver",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

    add(1410,
        "Parallel Programming Best Practices",
        "در این درس موضوع «Parallel Programming Best Practices» را در بخش «پردازش‌ها، Pool و ProcessPoolExecutor» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Parallel Programming Best Practices: جایگاه و کاربرد این موضوع را در «پردازش‌ها، Pool و ProcessPoolExecutor» تشخیص دهید.", "Parallel Programming Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: پردازش‌ها، Pool و ProcessPoolExecutor را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import multiprocessing\n\nif __name__ == \"__main__\":\n    print(multiprocessing.cpu_count() >= 1)",
        "خروجی نمونه:\nTrue",
        "کد multiprocessing را زیر if __name__ == '__main__' قرار دهید و از ارسال اشیای غیرقابل pickle خودداری کنید.",
        "python");

})();
