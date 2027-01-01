(function () {
    const add = pythonGroup("48. Python Asynchronous Programming");

    add(1411,
        "Introduction to Asynchronous Programming",
        "در این درس موضوع «Introduction to Asynchronous Programming» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Asynchronous Programming: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Introduction to Asynchronous Programming: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1412,
        "Synchronous vs Asynchronous Code",
        "در این درس موضوع «Synchronous vs Asynchronous Code» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Synchronous vs Asynchronous Code: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Synchronous vs Asynchronous Code: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1413,
        "async and await",
        "در این درس موضوع «async and await» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["async and await: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "async and await: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1414,
        "Coroutines",
        "در این درس موضوع «Coroutines» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Coroutines: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Coroutines: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1415,
        "Coroutine Functions",
        "در این درس موضوع «Coroutine Functions» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Coroutine Functions: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Coroutine Functions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1416,
        "Coroutine Objects",
        "در این درس موضوع «Coroutine Objects» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Coroutine Objects: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Coroutine Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1417,
        "asyncio Module",
        "در این درس موضوع «asyncio Module» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio Module: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1418,
        "Event Loop",
        "در این درس موضوع «Event Loop» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Event Loop: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Event Loop: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1419,
        "asyncio.run()",
        "در این درس موضوع «asyncio.run()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.run(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.run(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1420,
        "asyncio.create_task()",
        "در این درس موضوع «asyncio.create_task()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.create_task(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.create_task(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def work(value):\n    await asyncio.sleep(0)\n    return value * 2\n\nasync def main():\n    task = asyncio.create_task(work(21))\n    print(type(task).__name__)\n    print(await task)\n\nasyncio.run(main())",
        "خروجی نمونه:\nTask\n42",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1421,
        "asyncio.Task",
        "در این درس موضوع «asyncio.Task» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.Task: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.Task: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def work(value):\n    await asyncio.sleep(0)\n    return value * 2\n\nasync def main():\n    task = asyncio.create_task(work(21))\n    print(type(task).__name__)\n    print(await task)\n\nasyncio.run(main())",
        "خروجی نمونه:\nTask\n42",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1422,
        "asyncio.Future",
        "در این درس موضوع «asyncio.Future» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.Future: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.Future: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def work(value):\n    await asyncio.sleep(0)\n    return value * 2\n\nasync def main():\n    task = asyncio.create_task(work(21))\n    print(type(task).__name__)\n    print(await task)\n\nasyncio.run(main())",
        "خروجی نمونه:\nTask\n42",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1423,
        "await Expression",
        "در این درس موضوع «await Expression» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["await Expression: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "await Expression: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def greet(name):\n    await asyncio.sleep(0)\n    return f\"Hello, {name}\"\n\nasync def main():\n    result = await greet(\"Sara\")\n    print(result)\n\nasyncio.run(main())",
        "خروجی نمونه:\nHello, Sara",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1424,
        "asyncio.sleep()",
        "در این درس موضوع «asyncio.sleep()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.sleep(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.sleep(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return name\n\nasync def main():\n    results = await asyncio.gather(fetch(\"a\", 0.01), fetch(\"b\", 0.02))\n    print(results)\n\nasyncio.run(main())",
        "خروجی نمونه:\n['a', 'b']",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1425,
        "asyncio.gather()",
        "در این درس موضوع «asyncio.gather()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.gather(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.gather(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return name\n\nasync def main():\n    results = await asyncio.gather(fetch(\"a\", 0.01), fetch(\"b\", 0.02))\n    print(results)\n\nasyncio.run(main())",
        "خروجی نمونه:\n['a', 'b']",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1426,
        "asyncio.wait()",
        "در این درس موضوع «asyncio.wait()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.wait(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.wait(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def work(value):\n    await asyncio.sleep(0.01)\n    return value\n\nasync def main():\n    tasks = [asyncio.create_task(work(n)) for n in (1, 2)]\n    done, pending = await asyncio.wait(tasks)\n    print(len(done), len(pending))\n\nasyncio.run(main())",
        "خروجی نمونه:\n2 0",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1427,
        "asyncio.wait_for()",
        "در این درس موضوع «asyncio.wait_for()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.wait_for(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.wait_for(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def slow():\n    await asyncio.sleep(1)\n\nasync def main():\n    try:\n        await asyncio.wait_for(slow(), timeout=0.01)\n    except asyncio.TimeoutError:\n        print(\"timed out\")\n\nasyncio.run(main())",
        "خروجی نمونه:\ntimed out",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1428,
        "asyncio.as_completed()",
        "در این درس موضوع «asyncio.as_completed()» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["asyncio.as_completed(): جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "asyncio.as_completed(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def work(value):\n    await asyncio.sleep(0.01)\n    return value\n\nasync def main():\n    tasks = [asyncio.create_task(work(n)) for n in (2, 1)]\n    print(sorted([await task for task in asyncio.as_completed(tasks)]))\n\nasyncio.run(main())",
        "خروجی نمونه:\n[1, 2]",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1429,
        "TaskGroup",
        "در این درس موضوع «TaskGroup» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TaskGroup: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "TaskGroup: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def work(value):\n    await asyncio.sleep(0)\n    return value * 2\n\nasync def main():\n    async with asyncio.TaskGroup() as group:\n        first = group.create_task(work(2))\n        second = group.create_task(work(3))\n    print(first.result(), second.result())\n\nasyncio.run(main())",
        "خروجی نمونه:\n4 6",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1430,
        "Async Context Managers",
        "در این درس موضوع «Async Context Managers» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Context Managers: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Context Managers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\nfrom contextlib import asynccontextmanager\n\n@asynccontextmanager\nasync def resource():\n    print(\"open\")\n    yield \"value\"\n    print(\"close\")\n\nasync def main():\n    async with resource() as value:\n        print(value)\n\nasyncio.run(main())",
        "خروجی نمونه:\nopen\nvalue\nclose",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1431,
        "Async Iterators",
        "در این درس موضوع «Async Iterators» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Iterators: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Iterators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def numbers():\n    for n in range(4):\n        await asyncio.sleep(0)\n        yield n\n\nasync def main():\n    print([n * 2 async for n in numbers() if n % 2 == 0])\n\nasyncio.run(main())",
        "خروجی نمونه:\n[0, 4]",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1432,
        "Async Generators",
        "در این درس موضوع «Async Generators» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Generators: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Generators: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def numbers():\n    for n in range(4):\n        await asyncio.sleep(0)\n        yield n\n\nasync def main():\n    print([n * 2 async for n in numbers() if n % 2 == 0])\n\nasyncio.run(main())",
        "خروجی نمونه:\n[0, 4]",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1433,
        "Async Comprehensions",
        "در این درس موضوع «Async Comprehensions» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Comprehensions: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Comprehensions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def numbers():\n    for n in range(4):\n        await asyncio.sleep(0)\n        yield n\n\nasync def main():\n    print([n * 2 async for n in numbers() if n % 2 == 0])\n\nasyncio.run(main())",
        "خروجی نمونه:\n[0, 4]",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1434,
        "Async Queues",
        "در این درس موضوع «Async Queues» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Queues: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Queues: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def main():\n    queue = asyncio.Queue()\n    await queue.put(\"item\")\n    print(await queue.get())\n    print(queue.empty())\n\nasyncio.run(main())",
        "خروجی نمونه:\nitem\nTrue",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1435,
        "Async Locks",
        "در این درس موضوع «Async Locks» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Locks: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Locks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def main():\n    lock = asyncio.Lock()\n    async with lock:\n        print(\"locked safely\")\n\nasyncio.run(main())",
        "خروجی نمونه:\nlocked safely",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1436,
        "Async Semaphores",
        "در این درس موضوع «Async Semaphores» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Semaphores: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Semaphores: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def main():\n    semaphore = asyncio.Semaphore(1)\n    async with semaphore:\n        print(\"permit acquired\")\n\nasyncio.run(main())",
        "خروجی نمونه:\npermit acquired",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1437,
        "Async Events",
        "در این درس موضوع «Async Events» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Events: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Events: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def main():\n    event = asyncio.Event()\n    event.set()\n    await event.wait()\n    print(\"event set\")\n\nasyncio.run(main())",
        "خروجی نمونه:\nevent set",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1438,
        "Task Cancellation",
        "در این درس موضوع «Task Cancellation» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Task Cancellation: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Task Cancellation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def long_task():\n    try:\n        await asyncio.sleep(10)\n    except asyncio.CancelledError:\n        print(\"cancelled\")\n        raise\n\nasync def main():\n    task = asyncio.create_task(long_task())\n    await asyncio.sleep(0.01)\n    task.cancel()\n    try:\n        await task\n    except asyncio.CancelledError:\n        print(\"handled\")\n\nasyncio.run(main())",
        "خروجی نمونه:\ncancelled\nhandled",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1439,
        "Async Exception Handling",
        "در این درس موضوع «Async Exception Handling» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Exception Handling: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Exception Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def fail():\n    await asyncio.sleep(0)\n    raise ValueError(\"bad value\")\n\nasync def main():\n    try:\n        await fail()\n    except ValueError as exc:\n        print(\"error:\", exc)\n\nasyncio.run(main())",
        "خروجی نمونه:\nerror: bad value",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

    add(1440,
        "Async Best Practices",
        "در این درس موضوع «Async Best Practices» را در بخش «asyncio، کوروتین، Task و TaskGroup» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Best Practices: جایگاه و کاربرد این موضوع را در «asyncio، کوروتین، Task و TaskGroup» تشخیص دهید.", "Async Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: asyncio، کوروتین، Task و TaskGroup را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import asyncio\n\nasync def main():\n    await asyncio.sleep(0.01)\n    print(\"async completed\")\n\nasyncio.run(main())",
        "خروجی نمونه:\nasync completed",
        "در کد async عملیات مسدودکننده را با to_thread یا کتابخانهٔ async جایگزین کنید و Taskها را مدیریت نمایید.",
        "python");

})();
