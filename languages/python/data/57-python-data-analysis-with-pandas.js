(function () {
    const add = pythonGroup("57. Python Data Analysis with Pandas");

    add(1681,
        "Introduction to Data Analysis",
        "در این درس موضوع «Introduction to Data Analysis» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Data Analysis: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Introduction to Data Analysis: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install pandas\npython -c \"import pandas as pd; print(pd.__version__)\"",
        "خروجی نمونه:\n2.x.x",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "bash");

    add(1682,
        "Pandas",
        "در این درس موضوع «Pandas» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pandas: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Pandas: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install pandas\npython -c \"import pandas as pd; print(pd.__version__)\"",
        "خروجی نمونه:\n2.x.x",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "bash");

    add(1683,
        "Installing Pandas",
        "در این درس موضوع «Installing Pandas» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Installing Pandas: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Installing Pandas: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install pandas\npython -c \"import pandas as pd; print(pd.__version__)\"",
        "خروجی نمونه:\n2.x.x",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "bash");

    add(1684,
        "Series",
        "در این درس موضوع «Series» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Series: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Series: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ns = pd.Series([10, 20, 30], index=[\"a\", \"b\", \"c\"])\nprint(s[\"b\"])\nprint(s.sum(), s.mean())",
        "خروجی نمونه:\n20\n60 20.0",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1685,
        "DataFrame",
        "در این درس موضوع «DataFrame» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["DataFrame: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "DataFrame: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\nprint(df.shape)\nprint(df.columns.tolist())\nprint(df.to_dict(\"records\"))",
        "خروجی نمونه:\n(2, 2)\n['name', 'age']\n[{'name': 'Sara', 'age': 25}, {'name': 'Ali', 'age': 30}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1686,
        "Creating Series",
        "در این درس موضوع «Creating Series» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Series: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Creating Series: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ns = pd.Series([10, 20, 30], index=[\"a\", \"b\", \"c\"])\nprint(s[\"b\"])\nprint(s.sum(), s.mean())",
        "خروجی نمونه:\n20\n60 20.0",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1687,
        "Creating DataFrames",
        "در این درس موضوع «Creating DataFrames» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating DataFrames: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Creating DataFrames: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\nprint(df.shape)\nprint(df.columns.tolist())\nprint(df.to_dict(\"records\"))",
        "خروجی نمونه:\n(2, 2)\n['name', 'age']\n[{'name': 'Sara', 'age': 25}, {'name': 'Ali', 'age': 30}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1688,
        "Reading CSV Files",
        "در این درس موضوع «Reading CSV Files» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reading CSV Files: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Reading CSV Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"users.csv\"\n    df = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\n    df.to_csv(path, index=False)\n    loaded = pd.read_csv(path)\n    print(loaded.shape, loaded[\"name\"].tolist())",
        "خروجی نمونه:\n(2, 2) ['Sara', 'Ali']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1689,
        "Writing CSV Files",
        "در این درس موضوع «Writing CSV Files» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Writing CSV Files: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Writing CSV Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"users.csv\"\n    df = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\n    df.to_csv(path, index=False)\n    loaded = pd.read_csv(path)\n    print(loaded.shape, loaded[\"name\"].tolist())",
        "خروجی نمونه:\n(2, 2) ['Sara', 'Ali']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1690,
        "Reading Excel Files",
        "در این درس موضوع «Reading Excel Files» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reading Excel Files: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Reading Excel Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"score\": [18, 20]})\n# Requires openpyxl: pip install openpyxl\ndf.to_excel(\"scores.xlsx\", index=False)\nloaded = pd.read_excel(\"scores.xlsx\")\nprint(loaded.to_dict(\"records\"))",
        "خروجی نمونه:\n[{'name': 'Sara', 'score': 18}, {'name': 'Ali', 'score': 20}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1691,
        "Writing Excel Files",
        "در این درس موضوع «Writing Excel Files» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Writing Excel Files: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Writing Excel Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"score\": [18, 20]})\n# Requires openpyxl: pip install openpyxl\ndf.to_excel(\"scores.xlsx\", index=False)\nloaded = pd.read_excel(\"scores.xlsx\")\nprint(loaded.to_dict(\"records\"))",
        "خروجی نمونه:\n[{'name': 'Sara', 'score': 18}, {'name': 'Ali', 'score': 20}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1692,
        "Reading JSON Data",
        "در این درس موضوع «Reading JSON Data» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reading JSON Data: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Reading JSON Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\ntext = df.to_json(orient=\"records\")\nloaded = pd.read_json(text)\nprint(text)\nprint(loaded.shape)",
        "خروجی نمونه:\n[{\"name\":\"Sara\",\"age\":25},{\"name\":\"Ali\",\"age\":30}]\n(2, 2)",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1693,
        "Writing JSON Data",
        "در این درس موضوع «Writing JSON Data» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Writing JSON Data: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Writing JSON Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\ntext = df.to_json(orient=\"records\")\nloaded = pd.read_json(text)\nprint(text)\nprint(loaded.shape)",
        "خروجی نمونه:\n[{\"name\":\"Sara\",\"age\":25},{\"name\":\"Ali\",\"age\":30}]\n(2, 2)",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1694,
        "Reading SQL Data",
        "در این درس موضوع «Reading SQL Data» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reading SQL Data: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Reading SQL Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\nimport sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (name TEXT, age INTEGER)\")\n    connection.execute(\"INSERT INTO users VALUES ('Sara', 25)\")\n    df = pd.read_sql_query(\"SELECT * FROM users\", connection)\n    print(df.to_dict(\"records\"))",
        "خروجی نمونه:\n[{'name': 'Sara', 'age': 25}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1695,
        "DataFrame Indexing",
        "در این درس موضوع «DataFrame Indexing» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["DataFrame Indexing: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "DataFrame Indexing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"score\": [18, 20]}, index=[\"Sara\", \"Ali\"])\nprint(df.loc[\"Ali\", \"score\"])\nprint(df.iloc[0].tolist())",
        "خروجی نمونه:\n20\n[18]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1696,
        "Selecting Columns",
        "در این درس موضوع «Selecting Columns» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Selecting Columns: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Selecting Columns: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30], \"city\": [\"Tehran\", \"Shiraz\"]})\nprint(df[\"name\"].tolist())\nprint(df[[\"name\", \"age\"]].shape)",
        "خروجی نمونه:\n['Sara', 'Ali']\n(2, 2)",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1697,
        "Selecting Rows",
        "در این درس موضوع «Selecting Rows» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Selecting Rows: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Selecting Rows: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\", \"Mina\"], \"age\": [25, 30, 22]})\nprint(df.loc[1, \"name\"])\nprint(df.iloc[:2][\"name\"].tolist())",
        "خروجی نمونه:\nAli\n['Sara', 'Ali']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1698,
        "Filtering Data",
        "در این درس موضوع «Filtering Data» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Filtering Data: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Filtering Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\", \"Mina\"], \"age\": [25, 17, 22]})\nprint(df[df[\"age\"] >= 18].to_dict(\"records\"))\nprint(df.query(\"age > 20\")[\"name\"].tolist())",
        "خروجی نمونه:\n[{'name': 'Sara', 'age': 25}, {'name': 'Mina', 'age': 22}]\n['Sara', 'Mina']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1699,
        "Sorting Data",
        "در این درس موضوع «Sorting Data» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sorting Data: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Sorting Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\", \"Mina\"], \"age\": [25, 30, 22]})\nprint(df.sort_values(\"age\", ascending=False)[\"name\"].tolist())",
        "خروجی نمونه:\n['Ali', 'Sara', 'Mina']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1700,
        "Adding Columns",
        "در این درس موضوع «Adding Columns» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Adding Columns: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Adding Columns: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, 30]})\ndf[\"age_next_year\"] = df[\"age\"] + 1\nprint(df[\"age_next_year\"].tolist())",
        "خروجی نمونه:\n[26, 31]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1701,
        "Removing Columns",
        "در این درس موضوع «Removing Columns» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Removing Columns: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Removing Columns: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\"], \"age\": [25], \"temp\": [1]})\nprint(df.drop(columns=[\"temp\"]).columns.tolist())",
        "خروجی نمونه:\n['name', 'age']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1702,
        "Handling Missing Data",
        "در این درس موضوع «Handling Missing Data» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Handling Missing Data: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Handling Missing Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"a\": [1, None], \"b\": [None, 4]})\nprint(df.isna().sum().to_dict())\nprint(df.fillna(0).to_dict(\"list\"))",
        "خروجی نمونه:\n{'a': 1, 'b': 1}\n{'a': [1.0, 0.0], 'b': [0.0, 4.0]}",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1703,
        "dropna()",
        "در این درس موضوع «dropna()» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["dropna(): جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "dropna(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\", \"Mina\"], \"age\": [25, None, 22]})\nprint(df.dropna().shape)\nprint(df.dropna(subset=[\"age\"])[\"name\"].tolist())",
        "خروجی نمونه:\n(2, 2)\n['Sara', 'Mina']",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1704,
        "fillna()",
        "در این درس موضوع «fillna()» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["fillna(): جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "fillna(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Sara\", \"Ali\"], \"age\": [25, None]})\nfilled = df.fillna({\"age\": df[\"age\"].mean()})\nprint(filled[\"age\"].tolist())",
        "خروجی نمونه:\n[25.0, 25.0]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1705,
        "Data Cleaning",
        "در این درس موضوع «Data Cleaning» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Cleaning: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Data Cleaning: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\" Sara \", \"ali\", None], \"age\": [25, 30, 22]})\ndf[\"name\"] = df[\"name\"].str.strip().str.title()\ndf = df.drop_duplicates()\nprint(df.to_dict(\"records\"))",
        "خروجی نمونه:\n[{'name': 'Sara', 'age': 25}, {'name': 'Ali', 'age': 30}, {'name': None, 'age': 22}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1706,
        "Data Transformation",
        "در این درس موضوع «Data Transformation» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Transformation: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Data Transformation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"name\": [\" sara \", \"ALI\"], \"age\": [25, 30]})\ndf[\"name\"] = df[\"name\"].str.strip().str.title()\ndf[\"age_group\"] = df[\"age\"].apply(lambda age: \"adult\" if age >= 18 else \"minor\")\nprint(df.to_dict(\"records\"))",
        "خروجی نمونه:\n[{'name': 'Sara', 'age': 25, 'age_group': 'adult'}, {'name': 'Ali', 'age': 30, 'age_group': 'adult'}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1707,
        "Data Aggregation",
        "در این درس موضوع «Data Aggregation» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Aggregation: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Data Aggregation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"city\": [\"Tehran\", \"Tehran\", \"Shiraz\"], \"sales\": [100, 150, 80]})\ngrouped = df.groupby(\"city\")[\"sales\"].sum()\nprint(grouped.to_dict())\nprint(grouped.reset_index().sort_values(\"sales\", ascending=False).to_dict(\"records\"))",
        "خروجی نمونه:\n{'Shiraz': 80, 'Tehran': 250}\n[{'city': 'Tehran', 'sales': 250}, {'city': 'Shiraz', 'sales': 80}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1708,
        "groupby()",
        "در این درس موضوع «groupby()» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["groupby(): جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "groupby(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\ndf = pd.DataFrame({\"city\": [\"Tehran\", \"Tehran\", \"Shiraz\"], \"sales\": [100, 150, 80]})\ngrouped = df.groupby(\"city\")[\"sales\"].sum()\nprint(grouped.to_dict())\nprint(grouped.reset_index().sort_values(\"sales\", ascending=False).to_dict(\"records\"))",
        "خروجی نمونه:\n{'Shiraz': 80, 'Tehran': 250}\n[{'city': 'Tehran', 'sales': 250}, {'city': 'Shiraz', 'sales': 80}]",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1709,
        "Merging DataFrames",
        "در این درس موضوع «Merging DataFrames» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Merging DataFrames: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Merging DataFrames: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\nusers = pd.DataFrame({\"id\": [1, 2], \"name\": [\"Sara\", \"Ali\"]})\norders = pd.DataFrame({\"user_id\": [1, 1, 2], \"total\": [50, 70, 30]})\nmerged = users.merge(orders, left_on=\"id\", right_on=\"user_id\")\nprint(merged.groupby(\"name\")[\"total\"].sum().to_dict())",
        "خروجی نمونه:\n{'Ali': 30, 'Sara': 120}",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

    add(1710,
        "Joining DataFrames",
        "در این درس موضوع «Joining DataFrames» را در بخش «Pandas، DataFrame، پاک‌سازی و تحلیل داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Joining DataFrames: جایگاه و کاربرد این موضوع را در «Pandas، DataFrame، پاک‌سازی و تحلیل داده» تشخیص دهید.", "Joining DataFrames: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Pandas، DataFrame، پاک‌سازی و تحلیل داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import pandas as pd\n\nusers = pd.DataFrame({\"id\": [1, 2], \"name\": [\"Sara\", \"Ali\"]})\norders = pd.DataFrame({\"user_id\": [1, 1, 2], \"total\": [50, 70, 30]})\nmerged = users.merge(orders, left_on=\"id\", right_on=\"user_id\")\nprint(merged.groupby(\"name\")[\"total\"].sum().to_dict())",
        "خروجی نمونه:\n{'Ali': 30, 'Sara': 120}",
        "داده را قبل از تحلیل پاک‌سازی کنید و از copy یا assignment صریح برای جلوگیری از SettingWithCopyWarning استفاده نمایید.",
        "python");

})();
