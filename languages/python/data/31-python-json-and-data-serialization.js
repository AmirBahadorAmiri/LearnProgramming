(function () {
    const add = pythonGroup("31. Python JSON and Data Serialization");

    add(901,
        "Introduction to JSON",
        "در این درس موضوع «Introduction to JSON» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to JSON: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "Introduction to JSON: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"age\": 25, \"active\": True, \"skills\": [\"Python\", \"SQL\"], \"meta\": None}\ntext = json.dumps(data)\nprint(text)\nprint(json.loads(text) == data)",
        "خروجی نمونه:\n{\"name\": \"Sara\", \"age\": 25, \"active\": true, \"skills\": [\"Python\", \"SQL\"], \"meta\": null}\nTrue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(902,
        "JSON Syntax",
        "در این درس موضوع «JSON Syntax» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Syntax: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Syntax: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"age\": 25, \"active\": True, \"skills\": [\"Python\", \"SQL\"], \"meta\": None}\ntext = json.dumps(data)\nprint(text)\nprint(json.loads(text) == data)",
        "خروجی نمونه:\n{\"name\": \"Sara\", \"age\": 25, \"active\": true, \"skills\": [\"Python\", \"SQL\"], \"meta\": null}\nTrue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(903,
        "JSON Objects",
        "در این درس موضوع «JSON Objects» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Objects: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"age\": 25, \"active\": True, \"skills\": [\"Python\", \"SQL\"], \"meta\": None}\ntext = json.dumps(data)\nprint(text)\nprint(json.loads(text) == data)",
        "خروجی نمونه:\n{\"name\": \"Sara\", \"age\": 25, \"active\": true, \"skills\": [\"Python\", \"SQL\"], \"meta\": null}\nTrue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(904,
        "JSON Arrays",
        "در این درس موضوع «JSON Arrays» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Arrays: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Arrays: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"age\": 25, \"active\": True, \"skills\": [\"Python\", \"SQL\"], \"meta\": None}\ntext = json.dumps(data)\nprint(text)\nprint(json.loads(text) == data)",
        "خروجی نمونه:\n{\"name\": \"Sara\", \"age\": 25, \"active\": true, \"skills\": [\"Python\", \"SQL\"], \"meta\": null}\nTrue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(905,
        "JSON Data Types",
        "در این درس موضوع «JSON Data Types» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Data Types: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Data Types: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"age\": 25, \"active\": True, \"skills\": [\"Python\", \"SQL\"], \"meta\": None}\ntext = json.dumps(data)\nprint(text)\nprint(json.loads(text) == data)",
        "خروجی نمونه:\n{\"name\": \"Sara\", \"age\": 25, \"active\": true, \"skills\": [\"Python\", \"SQL\"], \"meta\": null}\nTrue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(906,
        "json Module",
        "در این درس موضوع «json Module» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["json Module: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "json Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20], \"active\": True}\ntext = json.dumps(data, indent=2, sort_keys=True, ensure_ascii=False)\nprint(text)",
        "خروجی نمونه:\n{\n  \"active\": true,\n  \"name\": \"Sara\",\n  \"scores\": [\n    18,\n    20\n  ]\n}",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(907,
        "json.dumps()",
        "در این درس موضوع «json.dumps()» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["json.dumps(): جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "json.dumps(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20], \"active\": True}\ntext = json.dumps(data, indent=2, sort_keys=True, ensure_ascii=False)\nprint(text)",
        "خروجی نمونه:\n{\n  \"active\": true,\n  \"name\": \"Sara\",\n  \"scores\": [\n    18,\n    20\n  ]\n}",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(908,
        "json.dump()",
        "در این درس موضوع «json.dump()» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["json.dump(): جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "json.dump(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.json\"\n    with path.open(\"w\", encoding=\"utf-8\") as file:\n        json.dump({\"name\": \"Sara\", \"age\": 25}, file)\n    with path.open(encoding=\"utf-8\") as file:\n        data = json.load(file)\n    print(data[\"name\"], data[\"age\"])",
        "خروجی نمونه:\nSara 25",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(909,
        "json.loads()",
        "در این درس موضوع «json.loads()» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["json.loads(): جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "json.loads(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\nraw = '{\"name\": \"Sara\", \"age\": 25}'\ndata = json.loads(raw)\nprint(data[\"name\"], data[\"age\"])\nprint(type(data).__name__)",
        "خروجی نمونه:\nSara 25\ndict",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(910,
        "json.load()",
        "در این درس موضوع «json.load()» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["json.load(): جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "json.load(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.json\"\n    with path.open(\"w\", encoding=\"utf-8\") as file:\n        json.dump({\"name\": \"Sara\", \"age\": 25}, file)\n    with path.open(encoding=\"utf-8\") as file:\n        data = json.load(file)\n    print(data[\"name\"], data[\"age\"])",
        "خروجی نمونه:\nSara 25",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(911,
        "JSON Serialization",
        "در این درس موضوع «JSON Serialization» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Serialization: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Serialization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20], \"active\": True}\ntext = json.dumps(data, indent=2, sort_keys=True, ensure_ascii=False)\nprint(text)",
        "خروجی نمونه:\n{\n  \"active\": true,\n  \"name\": \"Sara\",\n  \"scores\": [\n    18,\n    20\n  ]\n}",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(912,
        "JSON Deserialization",
        "در این درس موضوع «JSON Deserialization» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Deserialization: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Deserialization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\nraw = '{\"name\": \"Sara\", \"age\": 25}'\ndata = json.loads(raw)\nprint(data[\"name\"], data[\"age\"])\nprint(type(data).__name__)",
        "خروجی نمونه:\nSara 25\ndict",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(913,
        "JSON Indentation",
        "در این درس موضوع «JSON Indentation» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Indentation: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Indentation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20], \"active\": True}\ntext = json.dumps(data, indent=2, sort_keys=True, ensure_ascii=False)\nprint(text)",
        "خروجی نمونه:\n{\n  \"active\": true,\n  \"name\": \"Sara\",\n  \"scores\": [\n    18,\n    20\n  ]\n}",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(914,
        "JSON Encoding Options",
        "در این درس موضوع «JSON Encoding Options» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Encoding Options: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Encoding Options: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20], \"active\": True}\ntext = json.dumps(data, indent=2, sort_keys=True, ensure_ascii=False)\nprint(text)",
        "خروجی نمونه:\n{\n  \"active\": true,\n  \"name\": \"Sara\",\n  \"scores\": [\n    18,\n    20\n  ]\n}",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(915,
        "JSON Decoding Options",
        "در این درس موضوع «JSON Decoding Options» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Decoding Options: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Decoding Options: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\nraw = '{\"name\": \"Sara\", \"age\": 25}'\ndata = json.loads(raw)\nprint(data[\"name\"], data[\"age\"])\nprint(type(data).__name__)",
        "خروجی نمونه:\nSara 25\ndict",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(916,
        "Custom JSON Encoders",
        "در این درس موضوع «Custom JSON Encoders» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Custom JSON Encoders: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "Custom JSON Encoders: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\nfrom datetime import date\n\ndef encode_date(value):\n    if isinstance(value, date):\n        return {\"iso\": value.isoformat()}\n    raise TypeError(\"not serializable\")\n\nprint(json.dumps({\"today\": date(2026, 1, 1)}, default=encode_date))",
        "خروجی نمونه:\n{\"today\": {\"iso\": \"2026-01-01\"}}",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(917,
        "Custom JSON Decoders",
        "در این درس موضوع «Custom JSON Decoders» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Custom JSON Decoders: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "Custom JSON Decoders: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\nfrom datetime import date\n\ndef parse_date(value):\n    return date.fromisoformat(value)\n\ndata = json.loads('{\"created\": \"2026-01-01\"}', object_hook=lambda obj: {k: parse_date(v) if k == \"created\" else v for k, v in obj.items()})\nprint(data[\"created\"], type(data[\"created\"]).__name__)",
        "خروجی نمونه:\n2026-01-01 date",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(918,
        "JSON Error Handling",
        "در این درس موضوع «JSON Error Handling» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Error Handling: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Error Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndef parse_json(text):\n    try:\n        value = json.loads(text)\n        return value if isinstance(value, dict) else None\n    except json.JSONDecodeError as exc:\n        print(\"invalid json:\", exc.msg)\n        return None\n\nprint(parse_json('{\"a\": 1}'))\nprint(parse_json('{bad}'))\nprint(parse_json(\"[1, 2]\"))",
        "خروجی نمونه:\n{'a': 1}\ninvalid json: Expecting property name enclosed in double quotes\nNone",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(919,
        "JSON Validation",
        "در این درس موضوع «JSON Validation» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Validation: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndef parse_json(text):\n    try:\n        value = json.loads(text)\n        return value if isinstance(value, dict) else None\n    except json.JSONDecodeError as exc:\n        print(\"invalid json:\", exc.msg)\n        return None\n\nprint(parse_json('{\"a\": 1}'))\nprint(parse_json('{bad}'))\nprint(parse_json(\"[1, 2]\"))",
        "خروجی نمونه:\n{'a': 1}\ninvalid json: Expecting property name enclosed in double quotes\nNone",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(920,
        "JSON and Python Dictionaries",
        "در این درس موضوع «JSON and Python Dictionaries» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON and Python Dictionaries: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "JSON and Python Dictionaries: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = {\"name\": \"Sara\", \"age\": 25, \"active\": True, \"skills\": [\"Python\", \"SQL\"], \"meta\": None}\ntext = json.dumps(data)\nprint(text)\nprint(json.loads(text) == data)",
        "خروجی نمونه:\n{\"name\": \"Sara\", \"age\": 25, \"active\": true, \"skills\": [\"Python\", \"SQL\"], \"meta\": null}\nTrue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(921,
        "XML Fundamentals",
        "در این درس موضوع «XML Fundamentals» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["XML Fundamentals: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "XML Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nxml = \"\"\"<users><user id=\"1\"><name>Sara</name></user></users>\"\"\"\nroot = ET.fromstring(xml)\nuser = root.find(\"user\")\nprint(root.tag, user.attrib[\"id\"], user.findtext(\"name\"))",
        "خروجی نمونه:\nusers 1 Sara",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(922,
        "XML Parsing",
        "در این درس موضوع «XML Parsing» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["XML Parsing: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "XML Parsing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nxml = \"\"\"<users><user id=\"1\"><name>Sara</name></user></users>\"\"\"\nroot = ET.fromstring(xml)\nuser = root.find(\"user\")\nprint(root.tag, user.attrib[\"id\"], user.findtext(\"name\"))",
        "خروجی نمونه:\nusers 1 Sara",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(923,
        "xml.etree.ElementTree",
        "در این درس موضوع «xml.etree.ElementTree» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["xml.etree.ElementTree: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "xml.etree.ElementTree: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nxml = \"\"\"<users><user id=\"1\"><name>Sara</name></user></users>\"\"\"\nroot = ET.fromstring(xml)\nuser = root.find(\"user\")\nprint(root.tag, user.attrib[\"id\"], user.findtext(\"name\"))",
        "خروجی نمونه:\nusers 1 Sara",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(924,
        "XML Elements",
        "در این درس موضوع «XML Elements» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["XML Elements: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "XML Elements: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nxml = \"\"\"<users><user id=\"1\"><name>Sara</name></user></users>\"\"\"\nroot = ET.fromstring(xml)\nuser = root.find(\"user\")\nprint(root.tag, user.attrib[\"id\"], user.findtext(\"name\"))",
        "خروجی نمونه:\nusers 1 Sara",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(925,
        "XML Attributes",
        "در این درس موضوع «XML Attributes» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["XML Attributes: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "XML Attributes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nxml = \"\"\"<users><user id=\"1\"><name>Sara</name></user></users>\"\"\"\nroot = ET.fromstring(xml)\nuser = root.find(\"user\")\nprint(root.tag, user.attrib[\"id\"], user.findtext(\"name\"))",
        "خروجی نمونه:\nusers 1 Sara",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(926,
        "XML Namespaces",
        "در این درس موضوع «XML Namespaces» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["XML Namespaces: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "XML Namespaces: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nxml = '<root xmlns:h=\"http://example.com/ns\"><h:item>value</h:item></root>'\nroot = ET.fromstring(xml)\nprint(root.tag)\nprint(root.find(\"{http://example.com/ns}item\").text)",
        "خروجی نمونه:\nroot\nvalue",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(927,
        "XML Generation",
        "در این درس موضوع «XML Generation» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["XML Generation: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "XML Generation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import xml.etree.ElementTree as ET\n\nroot = ET.Element(\"users\")\nET.SubElement(root, \"user\", {\"id\": \"1\"}).text = \"Sara\"\nprint(ET.tostring(root, encoding=\"unicode\"))",
        "خروجی نمونه:\n<users><user id=\"1\">Sara</user></users>",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(928,
        "Pickle Serialization",
        "در این درس موضوع «Pickle Serialization» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pickle Serialization: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "Pickle Serialization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pickle\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20]}\npayload = pickle.dumps(data)\nprint(pickle.loads(payload) == data)\n# Only unpickle data from trusted sources.\nprint(\"Never load untrusted pickle input.\")",
        "خروجی نمونه:\nTrue\nNever load untrusted pickle input.",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(929,
        "pickle Module",
        "در این درس موضوع «pickle Module» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["pickle Module: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "pickle Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pickle\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20]}\npayload = pickle.dumps(data)\nprint(pickle.loads(payload) == data)\n# Only unpickle data from trusted sources.\nprint(\"Never load untrusted pickle input.\")",
        "خروجی نمونه:\nTrue\nNever load untrusted pickle input.",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

    add(930,
        "Serialization Security",
        "در این درس موضوع «Serialization Security» را در بخش «JSON، XML و سریال‌سازی داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Serialization Security: جایگاه و کاربرد این موضوع را در «JSON، XML و سریال‌سازی داده» تشخیص دهید.", "Serialization Security: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: JSON، XML و سریال‌سازی داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pickle\n\ndata = {\"name\": \"Sara\", \"scores\": [18, 20]}\npayload = pickle.dumps(data)\nprint(pickle.loads(payload) == data)\n# Only unpickle data from trusted sources.\nprint(\"Never load untrusted pickle input.\")",
        "خروجی نمونه:\nTrue\nNever load untrusted pickle input.",
        "هرگز دادهٔ نامعتمد را با pickle بارگذاری نکنید؛ برای تبادل داده از JSON استفاده کنید.",
        "python");

})();
