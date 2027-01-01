(function () {
    const add = jsGroup("02. JavaScript Environment Setup");

    add(21,
        "Installing a Code Editor",
        "این درس به موضوع «Installing a Code Editor» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Installing a Code Editor: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Installing a Code Editor: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "# Open the project folder in VS Code\ncode .\n# Check the installed version\ncode --version\n# JavaScript lesson 21: Installing a Code Editor",
        "خروجی نمونه:\n1.95.0\nJavaScript extension is ready\nنکته: برای شروع، یک ویرایشگر کد و افزونه زبان JavaScript را نصب کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(22,
        "Visual Studio Code Setup",
        "این درس به موضوع «Visual Studio Code Setup» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Visual Studio Code Setup: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Visual Studio Code Setup: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "# Open the project folder in VS Code\ncode .\n# Check the installed version\ncode --version\n# JavaScript lesson 22: Visual Studio Code Setup",
        "خروجی نمونه:\n1.95.0\nJavaScript extension is ready\nنکته: برای شروع، یک ویرایشگر کد و افزونه زبان JavaScript را نصب کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(23,
        "Browser Developer Tools",
        "این درس به موضوع «Browser Developer Tools» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Browser Developer Tools: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Browser Developer Tools: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "# Open a page in Chrome/Firefox and press:\nF12\n# Or inspect any element with right click -> Inspect\n# JavaScript lesson 23: Browser Developer Tools",
        "خروجی نمونه:\nDevTools opens on the Elements tab\nSwitch to Console to run JavaScript\nنکته: ابزار توسعه‌دهنده مرورگر برای بررسی DOM، کنسول و دیباگ ضروری است.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(24,
        "JavaScript Console",
        "این درس به موضوع «JavaScript Console» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["JavaScript Console: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Console: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "console.log('Hello from the JavaScript console!');\nconsole.info('Console output is available in browser DevTools and Node.js');\n// JavaScript lesson 24: JavaScript Console",
        "خروجی نمونه:\nHello from the JavaScript console!\nConsole output is available in browser DevTools and Node.js\nنکته: خروجی مثال درس «JavaScript Console» را با مفهوم آن مقایسه کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "javascript");

    add(25,
        "Running JavaScript in Browser",
        "این درس به موضوع «Running JavaScript in Browser» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Running JavaScript in Browser: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Running JavaScript in Browser: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <h1>Browser JavaScript</h1>\n  <script>\n    console.log('Script runs inside the browser');\n    document.querySelector('h1').textContent = 'JavaScript executed!';\n  </script>\n</body>\n</html>\n<!-- JavaScript lesson 25: Running JavaScript in Browser -->",
        "خروجی نمونه:\nJavaScript executed!\nنکته: کد JavaScript را می‌توان مستقیماً داخل صفحه HTML اجرا کرد.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(26,
        "Running JavaScript in Node.js",
        "این درس به موضوع «Running JavaScript in Node.js» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Running JavaScript in Node.js: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Running JavaScript in Node.js: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "# Check that Node.js is installed, then run a file\nnode --version\nnode app.js\n# Or evaluate a one-line program directly\nnode -e \"console.log('Hello Node.js')\"\n# JavaScript lesson 26: Running JavaScript in Node.js",
        "خروجی نمونه:\nv26.15.0\nHello Node.js\nنکته: Node.js اجازه می‌دهد JavaScript را خارج از مرورگر روی سرور اجرا کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(27,
        "Installing Node.js",
        "این درس به موضوع «Installing Node.js» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Installing Node.js: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Installing Node.js: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "# Check that Node.js is installed, then run a file\nnode --version\nnode app.js\n# Or evaluate a one-line program directly\nnode -e \"console.log('Hello Node.js')\"\n# JavaScript lesson 27: Installing Node.js",
        "خروجی نمونه:\nv26.15.0\nHello Node.js\nنکته: Node.js اجازه می‌دهد JavaScript را خارج از مرورگر روی سرور اجرا کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(28,
        "Installing npm",
        "این درس به موضوع «Installing npm» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Installing npm: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Installing npm: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "# npm is installed with Node.js\nnpm --version\nnpm init -y\nnpm install\n# JavaScript lesson 28: Installing npm",
        "خروجی نمونه:\n11.0.0\npackage.json created\nنکته: npm همراه Node.js نصب می‌شود و برای مدیریت بسته‌ها استفاده می‌گردد.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(29,
        "Creating a JavaScript Project",
        "این درس به موضوع «Creating a JavaScript Project» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Creating a JavaScript Project: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Creating a JavaScript Project: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "mkdir my-js-app\ncd my-js-app\nnpm init -y\nmkdir src public\ntouch src/main.js public/index.html\n# JavaScript lesson 29: Creating a JavaScript Project",
        "خروجی نمونه:\npackage.json created\nProject folders: src/, public/\nنکته: ساختار پروژه را ساده و قابل گسترش نگه دارید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(30,
        "JavaScript File Structure",
        "این درس به موضوع «JavaScript File Structure» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["JavaScript File Structure: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript File Structure: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "mkdir my-js-app\ncd my-js-app\nnpm init -y\nmkdir src public\ntouch src/main.js public/index.html\n# JavaScript lesson 30: JavaScript File Structure",
        "خروجی نمونه:\npackage.json created\nProject folders: src/, public/\nنکته: ساختار پروژه را ساده و قابل گسترش نگه دارید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(31,
        "Linking JavaScript to HTML",
        "این درس به موضوع «Linking JavaScript to HTML» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Linking JavaScript to HTML: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Linking JavaScript to HTML: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <h1>External Script</h1>\n  <script src=\"./script.js\" defer></script>\n</body>\n</html>\n<!-- JavaScript lesson 31: Linking JavaScript to HTML -->",
        "خروجی نمونه:\nScript loaded from an external file with defer\nنکته: به‌جای نوشتن کد در HTML، فایل جداگانه JavaScript بهتر نگهداری می‌شود.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(32,
        "Internal JavaScript",
        "این درس به موضوع «Internal JavaScript» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Internal JavaScript: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Internal JavaScript: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <h1>Browser JavaScript</h1>\n  <script>\n    console.log('Script runs inside the browser');\n    document.querySelector('h1').textContent = 'JavaScript executed!';\n  </script>\n</body>\n</html>\n<!-- JavaScript lesson 32: Internal JavaScript -->",
        "خروجی نمونه:\nJavaScript executed!\nنکته: کد JavaScript را می‌توان مستقیماً داخل صفحه HTML اجرا کرد.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(33,
        "External JavaScript",
        "این درس به موضوع «External JavaScript» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["External JavaScript: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "External JavaScript: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <h1>External Script</h1>\n  <script src=\"./script.js\" defer></script>\n</body>\n</html>\n<!-- JavaScript lesson 33: External JavaScript -->",
        "خروجی نمونه:\nScript loaded from an external file with defer\nنکته: به‌جای نوشتن کد در HTML، فایل جداگانه JavaScript بهتر نگهداری می‌شود.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(34,
        "Inline JavaScript",
        "این درس به موضوع «Inline JavaScript» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Inline JavaScript: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Inline JavaScript: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<button onclick=\"alert('Button clicked!')\">Click me</button>\n<!-- JavaScript lesson 34: Inline JavaScript -->",
        "خروجی نمونه:\nButton clicked!\nنکته: JavaScript درون‌خطی برای نمونه‌های کوچک مناسب است اما نگهداری آن دشوار است.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(35,
        "Script Loading Strategies",
        "این درس به موضوع «Script Loading Strategies» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Script Loading Strategies: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Script Loading Strategies: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<script src=\"early.js\"></script>\n<script src=\"async.js\" async></script>\n<script src=\"main.js\" defer></script>\n<!-- JavaScript lesson 35: Script Loading Strategies -->",
        "خروجی نمونه:\nearly.js blocks parsing\nasync.js and main.js load without blocking parsing\nنکته: ترتیب بارگذاری را بر اساس وابستگی اسکریپت‌ها انتخاب کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(36,
        "Async Script Attribute",
        "این درس به موضوع «Async Script Attribute» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Async Script Attribute: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Script Attribute: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<script src=\"analytics.js\" async></script>\n<script src=\"app.js\"></script>\n<!-- JavaScript lesson 36: Async Script Attribute -->",
        "خروجی نمونه:\nasync script loads in parallel and runs as soon as it is ready\nنکته: ویژگی async اسکریپت را بدون توقف پارس HTML بارگذاری می‌کند اما ترتیب اجرا ثابت نیست.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(37,
        "Defer Script Attribute",
        "این درس به موضوع «Defer Script Attribute» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Defer Script Attribute: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Defer Script Attribute: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<script src=\"app.js\" defer></script>\n<script src=\"ui.js\" defer></script>\n<!-- JavaScript lesson 37: Defer Script Attribute -->",
        "خروجی نمونه:\nScripts execute in order after HTML parsing\nنکته: ویژگی defer اسکریپت‌ها را پس از آماده شدن DOM و به ترتیب اجرا می‌کند.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(38,
        "JavaScript Modules Setup",
        "این درس به موضوع «JavaScript Modules Setup» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["JavaScript Modules Setup: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Modules Setup: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "<script type=\"module\" src=\"./main.js\"></script>\n<!-- JavaScript lesson 38: JavaScript Modules Setup -->",
        "خروجی نمونه:\nmain.js executes as an ES module\nنکته: برای استفاده از import/export در مرورگر، نوع اسکریپت را module قرار دهید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "html");

    add(39,
        "Using the REPL",
        "این درس به موضوع «Using the REPL» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Using the REPL: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Using the REPL: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "node\n> 2 + 3\n5\n> 'JavaScript'.toUpperCase()\n'JAVASCRIPT'\n> .exit\n# JavaScript lesson 39: Using the REPL",
        "خروجی نمونه:\n5\n'JAVASCRIPT'\nنکته: REPL برای آزمایش سریع عبارت‌ها و یادگیری تعاملی مناسب است.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "bash");

    add(40,
        "Writing Your First JavaScript Program",
        "این درس به موضوع «Writing Your First JavaScript Program» در بخش راه‌اندازی محیط می‌پردازد. ابزارها، ویرایشگر، Node.js، npm، کنسول مرورگر و روش‌های اتصال اسکریپت به HTML را تمرین می‌کنید.",
        ["Writing Your First JavaScript Program: ابزار یا روش اجرای موردنظر را در پروژه آزمایشی امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Writing Your First JavaScript Program: نحوه بارگذاری اسکریپت و ترتیب اجرای آن را ببینید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل JavaScript بسازید، به HTML وصل کنید و در کنسول اجرا کنید."],
        "// First JavaScript program\nconst userName = 'World';\nconsole.log('Hello, ' + userName + '!');\nconsole.log('JavaScript is ready to use.');\n// JavaScript lesson 40: Writing Your First JavaScript Program",
        "خروجی نمونه:\nHello, World!\nJavaScript is ready to use.\nنکته: خروجی مثال درس «Writing Your First JavaScript Program» را با مفهوم آن مقایسه کنید.",
        "قبل از کدنویسی مطمئن شوید فایل درست بارگذاری شده و در تب Console خطایی وجود ندارد.",
        "javascript");

})();
