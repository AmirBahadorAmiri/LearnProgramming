(function () {
    const add = pythonGroup("30. Python Text, CSV and Binary Processing");

    add(871,
        "Text File Processing",
        "در این درس موضوع «Text File Processing» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Text File Processing: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Text File Processing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import codecs\nimport tempfile\nfrom pathlib import Path\n\ntext = \"سلام Python\"\nencoded = text.encode(\"utf-8\")\nprint(encoded)\nprint(encoded.decode(\"utf-8\") == text)\nprint(codecs.encode(text, \"utf-8\").decode(\"utf-8\") == text)\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"utf8.txt\"\n    file.write_text(text, encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nb'\\\\xd8\\\\xb3...'\nTrue\nTrue\nسلام Python",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(872,
        "Text Encoding",
        "در این درس موضوع «Text Encoding» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Text Encoding: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Text Encoding: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import codecs\nimport tempfile\nfrom pathlib import Path\n\ntext = \"سلام Python\"\nencoded = text.encode(\"utf-8\")\nprint(encoded)\nprint(encoded.decode(\"utf-8\") == text)\nprint(codecs.encode(text, \"utf-8\").decode(\"utf-8\") == text)\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"utf8.txt\"\n    file.write_text(text, encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nb'\\\\xd8\\\\xb3...'\nTrue\nTrue\nسلام Python",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(873,
        "UTF-8 File Handling",
        "در این درس موضوع «UTF-8 File Handling» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["UTF-8 File Handling: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "UTF-8 File Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import codecs\nimport tempfile\nfrom pathlib import Path\n\ntext = \"سلام Python\"\nencoded = text.encode(\"utf-8\")\nprint(encoded)\nprint(encoded.decode(\"utf-8\") == text)\nprint(codecs.encode(text, \"utf-8\").decode(\"utf-8\") == text)\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"utf8.txt\"\n    file.write_text(text, encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nb'\\\\xd8\\\\xb3...'\nTrue\nTrue\nسلام Python",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(874,
        "Character Encodings",
        "در این درس موضوع «Character Encodings» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Character Encodings: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Character Encodings: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import codecs\nimport tempfile\nfrom pathlib import Path\n\ntext = \"سلام Python\"\nencoded = text.encode(\"utf-8\")\nprint(encoded)\nprint(encoded.decode(\"utf-8\") == text)\nprint(codecs.encode(text, \"utf-8\").decode(\"utf-8\") == text)\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"utf8.txt\"\n    file.write_text(text, encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nb'\\\\xd8\\\\xb3...'\nTrue\nTrue\nسلام Python",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(875,
        "Encoding and Decoding",
        "در این درس موضوع «Encoding and Decoding» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Encoding and Decoding: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Encoding and Decoding: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import codecs\nimport tempfile\nfrom pathlib import Path\n\ntext = \"سلام Python\"\nencoded = text.encode(\"utf-8\")\nprint(encoded)\nprint(encoded.decode(\"utf-8\") == text)\nprint(codecs.encode(text, \"utf-8\").decode(\"utf-8\") == text)\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"utf8.txt\"\n    file.write_text(text, encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nb'\\\\xd8\\\\xb3...'\nTrue\nTrue\nسلام Python",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(876,
        "codecs Module",
        "در این درس موضوع «codecs Module» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["codecs Module: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "codecs Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import codecs\nimport tempfile\nfrom pathlib import Path\n\ntext = \"سلام Python\"\nencoded = text.encode(\"utf-8\")\nprint(encoded)\nprint(encoded.decode(\"utf-8\") == text)\nprint(codecs.encode(text, \"utf-8\").decode(\"utf-8\") == text)\n\nwith tempfile.TemporaryDirectory() as folder:\n    file = Path(folder) / \"utf8.txt\"\n    file.write_text(text, encoding=\"utf-8\")\n    print(file.read_text(encoding=\"utf-8\"))",
        "خروجی نمونه:\nb'\\\\xd8\\\\xb3...'\nTrue\nTrue\nسلام Python",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(877,
        "Binary File Processing",
        "در این درس موضوع «Binary File Processing» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Binary File Processing: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Binary File Processing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "raw = bytes([65, 66, 67])\nbuffer = bytearray(raw)\nview = memoryview(buffer)\nview[0] = ord(\"Z\")\nprint(raw, buffer, bytes(view))\nprint(len(raw), raw[0], buffer.decode())",
        "خروجی نمونه:\nb'ABC' bytearray(b'ZBC') b'ZBC'\n3 65 ZBC",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(878,
        "bytes Objects",
        "در این درس موضوع «bytes Objects» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["bytes Objects: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "bytes Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "raw = bytes([65, 66, 67])\nbuffer = bytearray(raw)\nview = memoryview(buffer)\nview[0] = ord(\"Z\")\nprint(raw, buffer, bytes(view))\nprint(len(raw), raw[0], buffer.decode())",
        "خروجی نمونه:\nb'ABC' bytearray(b'ZBC') b'ZBC'\n3 65 ZBC",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(879,
        "bytearray Objects",
        "در این درس موضوع «bytearray Objects» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["bytearray Objects: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "bytearray Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "raw = bytes([65, 66, 67])\nbuffer = bytearray(raw)\nview = memoryview(buffer)\nview[0] = ord(\"Z\")\nprint(raw, buffer, bytes(view))\nprint(len(raw), raw[0], buffer.decode())",
        "خروجی نمونه:\nb'ABC' bytearray(b'ZBC') b'ZBC'\n3 65 ZBC",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(880,
        "memoryview Objects",
        "در این درس موضوع «memoryview Objects» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["memoryview Objects: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "memoryview Objects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "raw = bytes([65, 66, 67])\nbuffer = bytearray(raw)\nview = memoryview(buffer)\nview[0] = ord(\"Z\")\nprint(raw, buffer, bytes(view))\nprint(len(raw), raw[0], buffer.decode())",
        "خروجی نمونه:\nb'ABC' bytearray(b'ZBC') b'ZBC'\n3 65 ZBC",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(881,
        "Reading Binary Data",
        "در این درس موضوع «Reading Binary Data» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reading Binary Data: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Reading Binary Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.bin\"\n    with path.open(\"wb\") as file:\n        file.write(b\"\\x01\\x02\\x03\")\n    with path.open(\"rb\") as file:\n        data = file.read()\n    print(data)\n    print(isinstance(io.BytesIO(data), io.BufferedIOBase))",
        "خروجی نمونه:\nb'\\\\x01\\\\x02\\\\x03'\nFalse",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(882,
        "Writing Binary Data",
        "در این درس موضوع «Writing Binary Data» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Writing Binary Data: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Writing Binary Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.bin\"\n    with path.open(\"wb\") as file:\n        file.write(b\"\\x01\\x02\\x03\")\n    with path.open(\"rb\") as file:\n        data = file.read()\n    print(data)\n    print(isinstance(io.BytesIO(data), io.BufferedIOBase))",
        "خروجی نمونه:\nb'\\\\x01\\\\x02\\\\x03'\nFalse",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(883,
        "Buffer Protocol",
        "در این درس موضوع «Buffer Protocol» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Buffer Protocol: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Buffer Protocol: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "raw = bytes([65, 66, 67])\nbuffer = bytearray(raw)\nview = memoryview(buffer)\nview[0] = ord(\"Z\")\nprint(raw, buffer, bytes(view))\nprint(len(raw), raw[0], buffer.decode())",
        "خروجی نمونه:\nb'ABC' bytearray(b'ZBC') b'ZBC'\n3 65 ZBC",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(884,
        "Buffered I/O",
        "در این درس موضوع «Buffered I/O» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Buffered I/O: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Buffered I/O: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.bin\"\n    with path.open(\"wb\") as file:\n        file.write(b\"\\x01\\x02\\x03\")\n    with path.open(\"rb\") as file:\n        data = file.read()\n    print(data)\n    print(isinstance(io.BytesIO(data), io.BufferedIOBase))",
        "خروجی نمونه:\nb'\\\\x01\\\\x02\\\\x03'\nFalse",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(885,
        "Raw I/O",
        "در این درس موضوع «Raw I/O» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Raw I/O: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Raw I/O: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.bin\"\n    with path.open(\"wb\") as file:\n        file.write(b\"\\x01\\x02\\x03\")\n    with path.open(\"rb\") as file:\n        data = file.read()\n    print(data)\n    print(isinstance(io.BytesIO(data), io.BufferedIOBase))",
        "خروجی نمونه:\nb'\\\\x01\\\\x02\\\\x03'\nFalse",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(886,
        "io Module",
        "در این درس موضوع «io Module» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["io Module: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "io Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"data.bin\"\n    with path.open(\"wb\") as file:\n        file.write(b\"\\x01\\x02\\x03\")\n    with path.open(\"rb\") as file:\n        data = file.read()\n    print(data)\n    print(isinstance(io.BytesIO(data), io.BufferedIOBase))",
        "خروجی نمونه:\nb'\\\\x01\\\\x02\\\\x03'\nFalse",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(887,
        "StringIO",
        "در این درس موضوع «StringIO» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["StringIO: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "StringIO: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nstream = io.StringIO()\nstream.write(\"line one\\nline two\\n\")\nstream.seek(0)\nprint(stream.readline().strip())\nprint(stream.read().strip())",
        "خروجی نمونه:\nline one\nline two",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(888,
        "BytesIO",
        "در این درس موضوع «BytesIO» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["BytesIO: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "BytesIO: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import io\nstream = io.BytesIO()\nstream.write(b\"binary data\")\nprint(stream.getvalue())",
        "خروجی نمونه:\nb'binary data'",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(889,
        "Temporary Files",
        "در این درس موضوع «Temporary Files» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Temporary Files: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "Temporary Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"temp.txt\"\n    path.write_text(\"temporary content\", encoding=\"utf-8\")\n    print(path.exists())\n    print(path.read_text(encoding=\"utf-8\"))\nprint(\"folder removed\")",
        "خروجی نمونه:\nTrue\ntemporary content\nfolder removed",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(890,
        "tempfile Module",
        "در این درس موضوع «tempfile Module» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["tempfile Module: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "tempfile Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"temp.txt\"\n    path.write_text(\"temporary content\", encoding=\"utf-8\")\n    print(path.exists())\n    print(path.read_text(encoding=\"utf-8\"))\nprint(\"folder removed\")",
        "خروجی نمونه:\nTrue\ntemporary content\nfolder removed",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(891,
        "CSV File Format",
        "در این درس موضوع «CSV File Format» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CSV File Format: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "CSV File Format: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream)\nwriter.writerow([\"name\", \"score\"])\nwriter.writerow([\"Sara\", 18])\nprint(stream.getvalue().strip())",
        "خروجی نمونه:\nname,score\nSara,18",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(892,
        "csv Module",
        "در این درس موضوع «csv Module» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["csv Module: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "csv Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream)\nwriter.writerow([\"name\", \"score\"])\nwriter.writerow([\"Sara\", 18])\nprint(stream.getvalue().strip())",
        "خروجی نمونه:\nname,score\nSara,18",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(893,
        "csv.reader()",
        "در این درس موضوع «csv.reader()» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["csv.reader(): جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "csv.reader(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO(\"name,score\\nSara,18\\nAli,20\\n\")\nreader = csv.reader(stream)\nfor row in reader:\n    print(row)",
        "خروجی نمونه:\n['name', 'score']\n['Sara', '18']\n['Ali', '20']",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(894,
        "csv.writer()",
        "در این درس موضوع «csv.writer()» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["csv.writer(): جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "csv.writer(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream, delimiter=\";\")\nwriter.writerow([\"name\", \"city\"])\nwriter.writerow([\"Sara\", \"Tehran\"])\nprint(stream.getvalue().strip())",
        "خروجی نمونه:\nname;city\nSara;Tehran",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(895,
        "DictReader",
        "در این درس موضوع «DictReader» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["DictReader: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "DictReader: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO(\"name,score\\nSara,18\\nAli,20\\n\")\nfor row in csv.DictReader(stream):\n    print(row[\"name\"], row[\"score\"])",
        "خروجی نمونه:\nSara 18\nAli 20",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(896,
        "DictWriter",
        "در این درس موضوع «DictWriter» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["DictWriter: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "DictWriter: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nfields = [\"name\", \"score\"]\nwriter = csv.DictWriter(stream, fieldnames=fields)\nwriter.writeheader()\nwriter.writerow({\"name\": \"Sara\", \"score\": 18})\nprint(stream.getvalue().strip())",
        "خروجی نمونه:\nname,score\nSara,18",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(897,
        "CSV Delimiters",
        "در این درس موضوع «CSV Delimiters» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CSV Delimiters: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "CSV Delimiters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream, delimiter=\"|\", quoting=csv.QUOTE_ALL)\nwriter.writerow([\"name\", \"note\"])\nwriter.writerow([\"Sara\", \"hello, world\"])\nprint(stream.getvalue().strip())\n\nrows = list(csv.reader(io.StringIO(stream.getvalue()), delimiter=\"|\"))\nprint(rows[1][1])\nprint(all(len(row) == 2 for row in rows))",
        "خروجی نمونه:\n|\"name\"|\"note\"|\n|\"Sara\"|\"hello, world\"|\nhello, world\nTrue",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(898,
        "CSV Quoting",
        "در این درس موضوع «CSV Quoting» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CSV Quoting: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "CSV Quoting: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream, delimiter=\"|\", quoting=csv.QUOTE_ALL)\nwriter.writerow([\"name\", \"note\"])\nwriter.writerow([\"Sara\", \"hello, world\"])\nprint(stream.getvalue().strip())\n\nrows = list(csv.reader(io.StringIO(stream.getvalue()), delimiter=\"|\"))\nprint(rows[1][1])\nprint(all(len(row) == 2 for row in rows))",
        "خروجی نمونه:\n|\"name\"|\"note\"|\n|\"Sara\"|\"hello, world\"|\nhello, world\nTrue",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(899,
        "CSV Dialects",
        "در این درس موضوع «CSV Dialects» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CSV Dialects: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "CSV Dialects: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream, delimiter=\"|\", quoting=csv.QUOTE_ALL)\nwriter.writerow([\"name\", \"note\"])\nwriter.writerow([\"Sara\", \"hello, world\"])\nprint(stream.getvalue().strip())\n\nrows = list(csv.reader(io.StringIO(stream.getvalue()), delimiter=\"|\"))\nprint(rows[1][1])\nprint(all(len(row) == 2 for row in rows))",
        "خروجی نمونه:\n|\"name\"|\"note\"|\n|\"Sara\"|\"hello, world\"|\nhello, world\nTrue",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

    add(900,
        "CSV Data Validation",
        "در این درس موضوع «CSV Data Validation» را در بخش «متن، باینری، رمزگذاری و CSV» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CSV Data Validation: جایگاه و کاربرد این موضوع را در «متن، باینری، رمزگذاری و CSV» تشخیص دهید.", "CSV Data Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: متن، باینری، رمزگذاری و CSV را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import csv\nimport io\n\nstream = io.StringIO()\nwriter = csv.writer(stream, delimiter=\"|\", quoting=csv.QUOTE_ALL)\nwriter.writerow([\"name\", \"note\"])\nwriter.writerow([\"Sara\", \"hello, world\"])\nprint(stream.getvalue().strip())\n\nrows = list(csv.reader(io.StringIO(stream.getvalue()), delimiter=\"|\"))\nprint(rows[1][1])\nprint(all(len(row) == 2 for row in rows))",
        "خروجی نمونه:\n|\"name\"|\"note\"|\n|\"Sara\"|\"hello, world\"|\nhello, world\nTrue",
        "هنگام خواندن/نوشتن متن، encoding را صریح تعیین کنید و دادهٔ باینری را از متن جدا نگه دارید.",
        "python");

})();
