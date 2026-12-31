(function () {
    const add = cssGroup("02. Getting Started and Development Environment");

    add(21,
        "Setting Up a CSS Development Environment",
        "در این درس «Setting Up a CSS Development Environment» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Setting Up a CSS Development Environment: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Setting Up a CSS Development Environment: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "mkdir css-project\ncd css-project\ntouch index.html styles.css",
        "خروجی: پوشهٔ پروژه با فایل HTML و CSS ساخته می‌شود.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "bash");

    add(22,
        "Choosing a Code Editor",
        "در این درس «Choosing a Code Editor» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Choosing a Code Editor: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Choosing a Code Editor: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* Choose an editor with CSS syntax highlighting, IntelliSense and formatting */\nbody {\n  color: #1e293b;\n}",
        "نتیجه: یک استایل پایه در ویرایشگر انتخابی.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(23,
        "Visual Studio Code",
        "در این درس «Visual Studio Code» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Visual Studio Code: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Visual Studio Code: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "code --version\ncode .",
        "خروجی: نسخهٔ VS Code و باز شدن پوشهٔ پروژه.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "bash");

    add(24,
        "WebStorm",
        "در این درس «WebStorm» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["WebStorm: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "WebStorm: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* WebStorm has built-in CSS/SCSS support and browser preview */\n.editor-demo {\n  color: #2563eb;\n}",
        "نتیجه: ویرایشگر تخصصی وب با پشتیبانی داخلی CSS.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(25,
        "Sublime Text",
        "در این درس «Sublime Text» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Sublime Text: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Sublime Text: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* Sublime Text is fast and supports CSS packages and snippets */\n.quick-edit {\n  color: #0f766e;\n}",
        "نتیجه: ویرایش سبک و سریع برای CSS.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(26,
        "Notepad++",
        "در این درس «Notepad++» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Notepad++: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Notepad++: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* Notepad++ is a lightweight Windows editor with CSS highlighting */\n.windows-note {\n  color: #7c3aed;\n}",
        "نتیجه: ویرایشگر سادهٔ ویندوز با هایلایت CSS.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(27,
        "Browser Developer Tools",
        "در این درس «Browser Developer Tools» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Browser Developer Tools: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Browser Developer Tools: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    h1 { color: #1d4ed8; }\n    p { color: #475569; }\n  </style>\n</head>\n<body>\n  <h1>Open DevTools with F12</h1>\n  <p>Inspect elements and edit styles live.</p>\n</body>\n</html>",
        "نتیجه: در ابزار توسعه‌دهنده می‌توان استایل را زنده ویرایش کرد.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "html");

    add(28,
        "Browser Rendering and Inspection",
        "در این درس «Browser Rendering and Inspection» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Browser Rendering and Inspection: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Browser Rendering and Inspection: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    .box {\n      padding: 1rem;\n      border: 2px solid #2563eb;\n      background: #eff6ff;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"box\">Inspect the box model</div>\n</body>\n</html>",
        "نتیجه: جعبه در پنل Elements و Computed قابل بازرسی است.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "html");

    add(29,
        "Creating an HTML and CSS Project",
        "در این درس «Creating an HTML and CSS Project» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Creating an HTML and CSS Project: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Creating an HTML and CSS Project: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "mkdir -p my-site/css\ntouch my-site/index.html my-site/css/styles.css",
        "خروجی: ساختار پوشهٔ یک پروژهٔ ساده ساخته می‌شود.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "bash");

    add(30,
        "Creating a CSS File",
        "در این درس «Creating a CSS File» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Creating a CSS File: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Creating a CSS File: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* styles.css */\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n}",
        "نتیجه: محتوای اولیهٔ یک فایل CSS.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(31,
        "CSS File Extensions",
        "در این درس «CSS File Extensions» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS File Extensions: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS File Extensions: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "ls styles.css styles.min.css",
        "خروجی:\nstyles.css\nstyles.min.css",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "bash");

    add(32,
        "Linking CSS to HTML",
        "در این درس «Linking CSS to HTML» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Linking CSS to HTML: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Linking CSS to HTML: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Linked CSS</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n  <h1>External stylesheet</h1>\n</body>\n</html>",
        "نتیجه: فایل styles.css با عنصر link به صفحه متصل می‌شود.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "html");

    add(33,
        "CSS Syntax Highlighting",
        "در این درس «CSS Syntax Highlighting» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS Syntax Highlighting: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS Syntax Highlighting: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* Comments, selectors, properties and values are colored by the editor */\n.card {\n  color: #0f172a;\n  background-color: #f8fafc;\n}",
        "نتیجه: نحو CSS برای خوانایی بیشتر هایلایت می‌شود.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(34,
        "CSS IntelliSense",
        "در این درس «CSS IntelliSense» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS IntelliSense: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS IntelliSense: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        ".card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}",
        "نتیجه: تکمیل خودکار نام ویژگی‌ها و مقدارها را پیشنهاد می‌دهد.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(35,
        "CSS Code Formatting",
        "در این درس «CSS Code Formatting» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS Code Formatting: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS Code Formatting: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        ".card {\n  display: flex;\n  gap: 1rem;\n  padding: 1rem;\n}",
        "نتیجه: فرمت‌دهی یکنواخت خواندن و نگهداری کد را آسان می‌کند.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(36,
        "CSS Validation Tools",
        "در این درس «CSS Validation Tools» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS Validation Tools: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS Validation Tools: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* Validated CSS: balanced braces and semicolons */\n.card {\n  padding: 1rem;\n  border-radius: 0.75rem;\n}",
        "نتیجه: قاعده بدون خطای نحوی توسط اعتبارسنج تأیید می‌شود.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(37,
        "Online CSS Editors",
        "در این درس «Online CSS Editors» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["Online CSS Editors: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "Online CSS Editors: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    .demo {\n      padding: 1rem;\n      background: #dbeafe;\n      border-radius: 0.5rem;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"demo\">Edit CSS online</div>\n</body>\n</html>",
        "نتیجه: ویرایشگر آنلاین کد را سریع اجرا و پیش‌نمایش می‌کند.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "html");

    add(38,
        "CSS Playground",
        "در این درس «CSS Playground» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS Playground: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS Playground: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    .playground {\n      display: grid;\n      place-items: center;\n      min-height: 8rem;\n      background: linear-gradient(135deg, #dbeafe, #ede9fe);\n    }\n  </style>\n</head>\n<body>\n  <div class=\"playground\">Try CSS ideas here</div>\n</body>\n</html>",
        "نتیجه: زمین بازی برای آزمایش سریع استایل‌ها.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "html");

    add(39,
        "CSS Documentation",
        "در این درس «CSS Documentation» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["CSS Documentation: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "CSS Documentation: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "/* MDN CSS reference: https://developer.mozilla.org/en-US/docs/Web/CSS */\nbutton {\n  cursor: pointer;\n  border: 0;\n  padding: 0.6rem 1rem;\n}",
        "نتیجه: مستندات مرجع جزئیات ویژگی‌ها را توضیح می‌دهند.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "css");

    add(40,
        "First CSS Example",
        "در این درس «First CSS Example» را بررسی می‌کنیم. برای شروع CSS به یک ویرایشگر کد، مرورگر مدرن و ابزارهای بازرسی و اعتبارسنجی نیاز دارید.",
        ["First CSS Example: ویرایشگرهایی مانند VS Code و WebStorm با تکمیل خودکار، فرمت‌دهی و پیش‌نمایش کار را سریع‌تر می‌کنند.", "First CSS Example: ابزارهای توسعه‌دهندهٔ مرورگر و اعتبارسنج‌های CSS خطاها و محاسبات استایل را نشان می‌دهند.", "کاربرد عملی: یک پروژهٔ ساده با فایل index.html و style.css بسازید و CSS را با تگ link به صفحه متصل کنید."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    h1 {\n      color: #1d4ed8;\n      font-family: system-ui, sans-serif;\n    }\n    p {\n      color: #475569;\n    }\n  </style>\n</head>\n<body>\n  <h1>Hello, CSS!</h1>\n  <p>My first styled page.</p>\n</body>\n</html>",
        "نتیجه: عنوان آبی و پاراگراف خاکستری نمایش داده می‌شود.",
        "از ابتدا فرمت‌دهی خودکار، اعتبارسنجی و بررسی در چند مرورگر را در گردش کار خود قرار دهید.",
        "html");

})();
