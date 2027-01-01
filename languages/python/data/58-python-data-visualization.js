(function () {
    const add = pythonGroup("58. Python Data Visualization");

    add(1711,
        "Introduction to Data Visualization",
        "در این درس موضوع «Introduction to Data Visualization» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Data Visualization: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Introduction to Data Visualization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install matplotlib\npython -c \"import matplotlib; print(matplotlib.__version__)\"",
        "خروجی نمونه:\n3.x.x",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "bash");

    add(1712,
        "Matplotlib",
        "در این درس موضوع «Matplotlib» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Matplotlib: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Matplotlib: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install matplotlib\npython -c \"import matplotlib; print(matplotlib.__version__)\"",
        "خروجی نمونه:\n3.x.x",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "bash");

    add(1713,
        "Installing Matplotlib",
        "در این درس موضوع «Installing Matplotlib» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Installing Matplotlib: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Installing Matplotlib: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install matplotlib\npython -c \"import matplotlib; print(matplotlib.__version__)\"",
        "خروجی نمونه:\n3.x.x",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "bash");

    add(1714,
        "Pyplot",
        "در این درس موضوع «Pyplot» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pyplot: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Pyplot: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3, 4], [2, 4, 3, 5])\nax.set_title(\"Line Chart\")\nplt.show()",
        "خروجی نمونه:\nA line chart window shows the four data points.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1715,
        "Figure and Axes",
        "در این درس موضوع «Figure and Axes» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Figure and Axes: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Figure and Axes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3, 4], [2, 4, 3, 5])\nax.set_title(\"Line Chart\")\nplt.show()",
        "خروجی نمونه:\nA line chart window shows the four data points.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1716,
        "Creating a Plot",
        "در این درس موضوع «Creating a Plot» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating a Plot: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Creating a Plot: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3, 4], [2, 4, 3, 5])\nax.set_title(\"Line Chart\")\nplt.show()",
        "خروجی نمونه:\nA line chart window shows the four data points.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1717,
        "Line Charts",
        "در این درس موضوع «Line Charts» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Line Charts: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Line Charts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3, 4], [2, 4, 3, 5])\nax.set_title(\"Line Chart\")\nplt.show()",
        "خروجی نمونه:\nA line chart window shows the four data points.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1718,
        "Bar Charts",
        "در این درس موضوع «Bar Charts» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Bar Charts: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Bar Charts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.bar([\"A\", \"B\", \"C\"], [10, 15, 7])\nplt.title(\"Bar Chart\")\nplt.show()",
        "خروجی نمونه:\nA vertical bar chart is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1719,
        "Horizontal Bar Charts",
        "در این درس موضوع «Horizontal Bar Charts» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Horizontal Bar Charts: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Horizontal Bar Charts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.barh([\"A\", \"B\", \"C\"], [10, 15, 7])\nplt.title(\"Horizontal Bars\")\nplt.show()",
        "خروجی نمونه:\nA horizontal bar chart is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1720,
        "Scatter Plots",
        "در این درس موضوع «Scatter Plots» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Scatter Plots: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Scatter Plots: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [2, 3, 5, 4]\nplt.scatter(x, y)\nplt.title(\"Scatter Plot\")\nplt.show()",
        "خروجی نمونه:\nA scatter plot is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1721,
        "Histograms",
        "در این درس موضوع «Histograms» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Histograms: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Histograms: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nvalues = [1, 2, 2, 3, 3, 3, 4, 4, 5]\nplt.hist(values, bins=5)\nplt.title(\"Histogram\")\nplt.show()",
        "خروجی نمونه:\nA histogram is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1722,
        "Pie Charts",
        "در این درس موضوع «Pie Charts» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pie Charts: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Pie Charts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.pie([40, 35, 25], labels=[\"A\", \"B\", \"C\"], autopct=\"%1.0f%%\")\nplt.title(\"Pie Chart\")\nplt.show()",
        "خروجی نمونه:\nA pie chart with three slices is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1723,
        "Area Charts",
        "در این درس موضوع «Area Charts» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Area Charts: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Area Charts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\nplt.fill_between(x, [2, 4, 3, 5], alpha=0.3)\nplt.plot(x, [2, 4, 3, 5])\nplt.title(\"Area Chart\")\nplt.show()",
        "خروجی نمونه:\nAn area chart is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1724,
        "Box Plots",
        "در این درس موضوع «Box Plots» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Box Plots: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Box Plots: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.boxplot([[1, 2, 3, 4, 5], [2, 3, 3, 4, 8]])\nplt.title(\"Box Plot\")\nplt.show()",
        "خروجی نمونه:\nA box plot for two groups is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1725,
        "Subplots",
        "در این درس موضوع «Subplots» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Subplots: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Subplots: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2)\naxes[0].plot([1, 2, 3])\naxes[1].bar([\"A\", \"B\"], [2, 3])\nfig.tight_layout()\nplt.show()",
        "خروجی نمونه:\nTwo subplots appear side by side.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1726,
        "Plot Markers",
        "در این درس موضوع «Plot Markers» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Plot Markers: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Plot Markers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [2, 3, 4], marker=\"o\", linestyle=\"--\", color=\"green\")\nplt.title(\"Styled Line\")\nplt.show()",
        "خروجی نمونه:\nA dashed green line with circular markers is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1727,
        "Line Styles",
        "در این درس موضوع «Line Styles» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Line Styles: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Line Styles: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [2, 3, 4], marker=\"o\", linestyle=\"--\", color=\"green\")\nplt.title(\"Styled Line\")\nplt.show()",
        "خروجی نمونه:\nA dashed green line with circular markers is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1728,
        "Colors and Palettes",
        "در این درس موضوع «Colors and Palettes» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Colors and Palettes: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Colors and Palettes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.bar([\"A\", \"B\", \"C\"], [3, 5, 2], color=[\"#2563eb\", \"#16a34a\", \"#dc2626\"])\nplt.title(\"Custom Colors\")\nplt.show()",
        "خروجی نمونه:\nBars use blue, green and red colors.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1729,
        "Axis Labels",
        "در این درس موضوع «Axis Labels» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Axis Labels: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Axis Labels: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [10, 20, 15])\nplt.xlabel(\"Time (s)\")\nplt.ylabel(\"Value\")\nplt.title(\"Labeled Plot\")\nplt.show()",
        "خروجی نمونه:\nA plot with x/y labels and a title is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1730,
        "Plot Titles",
        "در این درس موضوع «Plot Titles» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Plot Titles: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Plot Titles: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [10, 20, 15])\nplt.xlabel(\"Time (s)\")\nplt.ylabel(\"Value\")\nplt.title(\"Labeled Plot\")\nplt.show()",
        "خروجی نمونه:\nA plot with x/y labels and a title is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1731,
        "Legends",
        "در این درس موضوع «Legends» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Legends: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Legends: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [1, 4, 9], label=\"Squares\")\nplt.plot([1, 2, 3], [1, 2, 3], label=\"Linear\")\nplt.legend()\nplt.show()",
        "خروجی نمونه:\nA chart with a legend for both lines is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1732,
        "Grid Lines",
        "در این درس موضوع «Grid Lines» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Grid Lines: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Grid Lines: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [2, 4, 6])\nplt.grid(True)\nplt.show()",
        "خروجی نمونه:\nThe plot shows grid lines.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1733,
        "Axis Limits",
        "در این درس موضوع «Axis Limits» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Axis Limits: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Axis Limits: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [2, 4, 6])\nplt.xlim(0, 4)\nplt.ylim(0, 8)\nplt.show()",
        "خروجی نمونه:\nThe axes show x from 0 to 4 and y from 0 to 8.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1734,
        "Saving Figures",
        "در این درس موضوع «Saving Figures» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Saving Figures: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Saving Figures: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [2, 4, 6])\nplt.savefig(\"chart.png\", dpi=150)\nprint(\"saved chart.png\")",
        "خروجی نمونه:\nsaved chart.png",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1735,
        "Seaborn",
        "در این درس موضوع «Seaborn» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Seaborn: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Seaborn: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\"group\": [\"A\", \"B\"], \"value\": [10, 15]})\nsns.barplot(data=df, x=\"group\", y=\"value\")\nplt.title(\"Seaborn Bar Plot\")\nplt.show()",
        "خروجی نمونه:\nA statistical bar plot is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1736,
        "Statistical Visualization",
        "در این درس موضوع «Statistical Visualization» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Statistical Visualization: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Statistical Visualization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\"group\": [\"A\", \"B\"], \"value\": [10, 15]})\nsns.barplot(data=df, x=\"group\", y=\"value\")\nplt.title(\"Seaborn Bar Plot\")\nplt.show()",
        "خروجی نمونه:\nA statistical bar plot is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1737,
        "Heatmaps",
        "در این درس موضوع «Heatmaps» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Heatmaps: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Heatmaps: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import seaborn as sns\nimport matplotlib.pyplot as plt\ndata = [[1, 2, 3], [2, 4, 1], [3, 1, 5]]\nsns.heatmap(data, annot=True)\nplt.title(\"Heatmap\")\nplt.show()",
        "خروجی نمونه:\nA heatmap with annotated values is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1738,
        "Pair Plots",
        "در این درس موضوع «Pair Plots» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pair Plots: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Pair Plots: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\"a\": [1, 2, 3], \"b\": [2, 3, 5], \"c\": [5, 4, 1]})\nsns.pairplot(df)\nplt.show()",
        "خروجی نمونه:\nA grid of pairwise scatter plots is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1739,
        "Distribution Plots",
        "در این درس موضوع «Distribution Plots» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Distribution Plots: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Distribution Plots: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import seaborn as sns\nimport matplotlib.pyplot as plt\nsns.histplot([1, 2, 2, 3, 3, 3, 4], kde=True)\nplt.show()",
        "خروجی نمونه:\nA distribution plot with KDE is displayed.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

    add(1740,
        "Interactive Visualization Concepts",
        "در این درس موضوع «Interactive Visualization Concepts» را در بخش «Matplotlib، Seaborn و نمودارها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Interactive Visualization Concepts: جایگاه و کاربرد این موضوع را در «Matplotlib، Seaborn و نمودارها» تشخیص دهید.", "Interactive Visualization Concepts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Matplotlib، Seaborn و نمودارها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "print(\"Interactive charts support hover, zoom and filtering.\")\nprint(\"Use Plotly, Bokeh or Altair for interactive dashboards.\")",
        "خروجی نمونه:\nInteractive charts support hover, zoom and filtering.\nUse Plotly, Bokeh or Altair for interactive dashboards.",
        "نمودار را برای انتقال پیام روشن انتخاب کنید، محورها را برچسب بزنید و از شلوغی پرهیز نمایید.",
        "python");

})();
