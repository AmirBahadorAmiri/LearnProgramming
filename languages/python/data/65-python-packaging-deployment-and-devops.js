(function () {
    const add = pythonGroup("65. Python Packaging, Deployment and DevOps");

    add(1921,
        "Python Application Packaging",
        "در این درس موضوع «Python Application Packaging» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Application Packaging: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Python Application Packaging: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "myapp/\\n  pyproject.toml\\n  src/myapp/__init__.py\\n  src/myapp/main.py\\n  tests/test_main.py",
        "خروجی نمونه:\nsrc layout separates importable code from project metadata and tests.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1922,
        "Python Package Structure",
        "در این درس موضوع «Python Package Structure» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Package Structure: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Python Package Structure: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "myapp/\\n  pyproject.toml\\n  src/myapp/__init__.py\\n  src/myapp/main.py\\n  tests/test_main.py",
        "خروجی نمونه:\nsrc layout separates importable code from project metadata and tests.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1923,
        "src Layout",
        "در این درس موضوع «src Layout» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["src Layout: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "src Layout: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "myapp/\\n  pyproject.toml\\n  src/myapp/__init__.py\\n  src/myapp/main.py\\n  tests/test_main.py",
        "خروجی نمونه:\nsrc layout separates importable code from project metadata and tests.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1924,
        "pyproject.toml",
        "در این درس موضوع «pyproject.toml» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["pyproject.toml: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "pyproject.toml: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "config = \"\"\"[build-system]\nrequires = [\"setuptools>=68\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"myapp\"\nversion = \"0.1.0\"\nrequires-python = \">=3.11\"\ndependencies = [\"requests>=2.31\"]\n\"\"\"\nprint(config.splitlines()[0])\nprint(\"pyproject.toml declares build, metadata and dependencies.\")",
        "خروجی نمونه:\n[build-system]\npyproject.toml declares build, metadata and dependencies.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1925,
        "Build Backends",
        "در این درس موضوع «Build Backends» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Build Backends: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Build Backends: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "backends = [\"setuptools.build_meta\", \"hatchling.build\", \"flit_core.buildapi\", \"poetry.core.masonry.api\"]\nprint(\"\\n\".join(backends))",
        "خروجی نمونه:\nsetuptools.build_meta\nhatchling.build\nflit_core.buildapi\npoetry.core.masonry.api",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1926,
        "setuptools",
        "در این درس موضوع «setuptools» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["setuptools: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "setuptools: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# configure setuptools in pyproject.toml\\npython -m build",
        "خروجی نمونه:\nBuilt distribution packages in dist/",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1927,
        "Hatchling",
        "در این درس موضوع «Hatchling» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Hatchling: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Hatchling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# configure Hatchling in pyproject.toml\\nhatch build",
        "خروجی نمونه:\nBuilt distribution packages in dist/",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1928,
        "Flit",
        "در این درس موضوع «Flit» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flit: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Flit: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# configure Flit in pyproject.toml\\nflit build",
        "خروجی نمونه:\nBuilt distribution packages in dist/",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1929,
        "Poetry",
        "در این درس موضوع «Poetry» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Poetry: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Poetry: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# configure Poetry in pyproject.toml\\npoetry build",
        "خروجی نمونه:\nBuilt distribution packages in dist/",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1930,
        "uv",
        "در این درس موضوع «uv» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["uv: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "uv: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# configure uv in pyproject.toml\\nuv build",
        "خروجی نمونه:\nBuilt distribution packages in dist/",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1931,
        "Build Module",
        "در این درس موضوع «Build Module» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Build Module: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Build Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install build\\npython -m build",
        "خروجی نمونه:\nSuccessfully built myapp-0.1.0.tar.gz and myapp-0.1.0-py3-none-any.whl",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1932,
        "Wheel Packages",
        "در این درس موضوع «Wheel Packages» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Wheel Packages: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Wheel Packages: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import zipfile\n\narchive = \"myapp-0.1.0-py3-none-any.whl\"\nprint(archive.endswith(\".whl\"))\nprint(\"Wheels are ready-to-install archives; sdists contain source and build metadata.\")",
        "خروجی نمونه:\nTrue\nWheels are ready-to-install archives; sdists contain source and build metadata.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1933,
        "Source Distributions",
        "در این درس موضوع «Source Distributions» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Source Distributions: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Source Distributions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import zipfile\n\narchive = \"myapp-0.1.0-py3-none-any.whl\"\nprint(archive.endswith(\".whl\"))\nprint(\"Wheels are ready-to-install archives; sdists contain source and build metadata.\")",
        "خروجی نمونه:\nTrue\nWheels are ready-to-install archives; sdists contain source and build metadata.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1934,
        "Publishing to PyPI",
        "در این درس موضوع «Publishing to PyPI» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Publishing to PyPI: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Publishing to PyPI: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install twine\\npython -m build\\npython -m twine upload --repository pypi dist/*",
        "خروجی نمونه:\nUploading distributions to PyPI",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1935,
        "TestPyPI",
        "در این درس موضوع «TestPyPI» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TestPyPI: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "TestPyPI: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install twine\\npython -m build\\npython -m twine upload --repository testpypi dist/*",
        "خروجی نمونه:\nUploading distributions to PyPI",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1936,
        "Entry Points",
        "در این درس موضوع «Entry Points» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Entry Points: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Entry Points: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "config = \"\"\"[project.scripts]\nmyapp = \"myapp.main:main\"\n\"\"\"\nprint(config.splitlines()[0])\nprint(\"After install, running myapp calls myapp.main:main()\")",
        "خروجی نمونه:\n[project.scripts]\nAfter install, running myapp calls myapp.main:main()",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1937,
        "Console Script Entry Points",
        "در این درس موضوع «Console Script Entry Points» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Console Script Entry Points: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Console Script Entry Points: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "config = \"\"\"[project.scripts]\nmyapp = \"myapp.main:main\"\n\"\"\"\nprint(config.splitlines()[0])\nprint(\"After install, running myapp calls myapp.main:main()\")",
        "خروجی نمونه:\n[project.scripts]\nAfter install, running myapp calls myapp.main:main()",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1938,
        "Dependency Groups",
        "در این درس موضوع «Dependency Groups» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dependency Groups: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Dependency Groups: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "config = \"\"\"[dependency-groups]\ndev = [\"pytest>=8\", \"ruff>=0.5\"]\ndocs = [\"mkdocs>=1.5\"]\n\"\"\"\nprint(config.splitlines()[0])\nprint(\"Install with: pip install --group dev\")",
        "خروجی نمونه:\n[dependency-groups]\nInstall with: pip install --group dev",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1939,
        "Lock Files",
        "در این درس موضوع «Lock Files» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Lock Files: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Lock Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# uv lock / poetry lock / pip-compile\\nuv lock\\n# Commit uv.lock or poetry.lock to version control",
        "خروجی نمونه:\nResolved 24 packages and wrote uv.lock",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1940,
        "Reproducible Environments",
        "در این درس موضوع «Reproducible Environments» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Reproducible Environments: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Reproducible Environments: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m venv .venv\\n. .venv/bin/activate\\npip install -r requirements.txt\\npip freeze > requirements.lock",
        "خروجی نمونه:\nEnvironment recreated with pinned versions.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1941,
        "Application Configuration",
        "در این درس موضوع «Application Configuration» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Application Configuration: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Application Configuration: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\nconfig = {\n    \"host\": os.getenv(\"APP_HOST\", \"127.0.0.1\"),\n    \"port\": int(os.getenv(\"APP_PORT\", \"8000\")),\n    \"debug\": os.getenv(\"APP_DEBUG\", \"false\").lower() == \"true\",\n}\nprint(config)\nprint(\"Read environment once at startup and validate required values.\")",
        "خروجی نمونه:\n{'host': '127.0.0.1', 'port': 8000, 'debug': False}\nRead environment once at startup and validate required values.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1942,
        "Docker Fundamentals",
        "در این درس موضوع «Docker Fundamentals» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Docker Fundamentals: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Docker Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "docker run --rm -p 8000:8000 myapp:latest\\ndocker ps\\ndocker logs myapp",
        "خروجی نمونه:\nCONTAINER ID   IMAGE          STATUS\\nabc123         myapp:latest   Up 2 minutes",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1943,
        "Dockerizing Python Applications",
        "در این درس موضوع «Dockerizing Python Applications» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dockerizing Python Applications: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Dockerizing Python Applications: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "FROM python:3.12-slim\\nWORKDIR /app\\nCOPY pyproject.toml .\\nRUN pip install --no-cache-dir .\\nCOPY . .\\nCMD [\"python\", \"-m\", \"myapp\"]",
        "خروجی نمونه:\nImage built and runs the Python application.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1944,
        "Docker Compose",
        "در این درس موضوع «Docker Compose» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Docker Compose: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Docker Compose: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "services:\\n  api:\\n    build: .\\n    ports:\\n      - \"8000:8000\"\\n  db:\\n    image: postgres:16",
        "خروجی نمونه:\ndocker compose up starts both API and database services.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1945,
        "Environment Configuration",
        "در این درس موضوع «Environment Configuration» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Environment Configuration: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Environment Configuration: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\nconfig = {\n    \"host\": os.getenv(\"APP_HOST\", \"127.0.0.1\"),\n    \"port\": int(os.getenv(\"APP_PORT\", \"8000\")),\n    \"debug\": os.getenv(\"APP_DEBUG\", \"false\").lower() == \"true\",\n}\nprint(config)\nprint(\"Read environment once at startup and validate required values.\")",
        "خروجی نمونه:\n{'host': '127.0.0.1', 'port': 8000, 'debug': False}\nRead environment once at startup and validate required values.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

    add(1946,
        "Production Deployment",
        "در این درس موضوع «Production Deployment» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Production Deployment: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Production Deployment: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# WSGI with Gunicorn\\ngunicorn app:app --bind 0.0.0.0:8000 --workers 4\\n# ASGI with Uvicorn\\nuvicorn app:app --host 0.0.0.0 --port 8000 --workers 4",
        "خروجی نمونه:\nProduction server listening on 0.0.0.0:8000",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1947,
        "Web Server Deployment",
        "در این درس موضوع «Web Server Deployment» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Web Server Deployment: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Web Server Deployment: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# WSGI with Gunicorn\\ngunicorn app:app --bind 0.0.0.0:8000 --workers 4\\n# ASGI with Uvicorn\\nuvicorn app:app --host 0.0.0.0 --port 8000 --workers 4",
        "خروجی نمونه:\nProduction server listening on 0.0.0.0:8000",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1948,
        "CI/CD Fundamentals",
        "در این درس موضوع «CI/CD Fundamentals» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["CI/CD Fundamentals: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "CI/CD Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "name: CI\\non: [push, pull_request]\\njobs:\\n  test:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n      - uses: actions/setup-python@v5\\n        with:\\n          python-version: \"3.12\"\\n      - run: pip install -e . pytest\\n      - run: pytest",
        "خروجی نمونه:\nCI runs tests for every push and pull request.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1949,
        "GitHub Actions",
        "در این درس موضوع «GitHub Actions» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["GitHub Actions: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "GitHub Actions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "name: CI\\non: [push, pull_request]\\njobs:\\n  test:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n      - uses: actions/setup-python@v5\\n        with:\\n          python-version: \"3.12\"\\n      - run: pip install -e . pytest\\n      - run: pytest",
        "خروجی نمونه:\nCI runs tests for every push and pull request.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "bash");

    add(1950,
        "Application Monitoring",
        "در این درس موضوع «Application Monitoring» را در بخش «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Application Monitoring: جایگاه و کاربرد این موضوع را در «بسته‌بندی، pyproject، Docker، CI/CD و استقرار» تشخیص دهید.", "Application Monitoring: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: بسته‌بندی، pyproject، Docker، CI/CD و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import logging\nimport time\n\nlogging.basicConfig(level=logging.INFO, format=\"%(asctime)s %(levelname)s %(message)s\")\nstarted = time.perf_counter()\nlogging.info(\"request completed in %.3fs\", time.perf_counter() - started)\nprint(\"Add health checks, metrics and structured logs in production.\")",
        "خروجی نمونه:\n2026-01-01 12:00:00,000 INFO request completed in 0.000s\nAdd health checks, metrics and structured logs in production.",
        "ساخت را تکرارپذیر کنید، وابستگی‌ها را قفل نمایید و پیکربندی را از کد جدا نگه دارید.",
        "python");

})();
