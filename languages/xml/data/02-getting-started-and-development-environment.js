(function () {
    const add = xmlGroup("02. Getting Started and Development Environment");

    add(21,
        "Choosing an XML Editor",
        "Choosing an XML Editor: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Choosing an XML Editor: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Choosing an XML Editor: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Any plain-text editor can edit UTF-8 XML -->\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>Choose an editor with XML support</note>",
        "note: Choose an editor with XML support",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Choosing an XML Editor» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(22,
        "Text Editors for XML",
        "Text Editors for XML: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Text Editors for XML: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Text Editors for XML: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Any plain-text editor can edit UTF-8 XML -->\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>Choose an editor with XML support</note>",
        "note: Choose an editor with XML support",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Text Editors for XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(23,
        "Visual Studio Code for XML",
        "Visual Studio Code for XML: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Visual Studio Code for XML: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Visual Studio Code for XML: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- VS Code settings for XML -->\n{\n  \"xml.traces\": { \"extension\": \"xml\" },\n  \"editor.formatOnSave\": true\n}\n<!-- Example highlighted XML -->\n<catalog><book id=\"1\">XML Basics</book></catalog>",
        "VS Code highlights and formats XML.",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Visual Studio Code for XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(24,
        "XML IDEs",
        "XML IDEs: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML IDEs: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML IDEs: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XML IDE features -->\n<ide-features>\n  <feature>Tree view</feature>\n  <feature>Schema validation</feature>\n  <feature>XSLT debugging</feature>\n</ide-features>",
        "IDE features: tree view, validation, XSLT debugging",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML IDEs» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(25,
        "XML Syntax Highlighting",
        "XML Syntax Highlighting: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML Syntax Highlighting: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML Syntax Highlighting: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- VS Code settings for XML -->\n{\n  \"xml.traces\": { \"extension\": \"xml\" },\n  \"editor.formatOnSave\": true\n}\n<!-- Example highlighted XML -->\n<catalog><book id=\"1\">XML Basics</book></catalog>",
        "VS Code highlights and formats XML.",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML Syntax Highlighting» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(26,
        "XML Auto-Completion",
        "XML Auto-Completion: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML Auto-Completion: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML Auto-Completion: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- VS Code settings for XML -->\n{\n  \"xml.traces\": { \"extension\": \"xml\" },\n  \"editor.formatOnSave\": true\n}\n<!-- Example highlighted XML -->\n<catalog><book id=\"1\">XML Basics</book></catalog>",
        "VS Code highlights and formats XML.",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML Auto-Completion» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(27,
        "XML Formatting Tools",
        "XML Formatting Tools: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML Formatting Tools: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML Formatting Tools: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --format input.xml > formatted.xml",
        "input.xml pretty-printed to formatted.xml",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML Formatting Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(28,
        "XML Validators",
        "XML Validators: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML Validators: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML Validators: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema note.xsd note.xml",
        "note.xml validates against note.xsd",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML Validators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(29,
        "Online XML Editors",
        "Online XML Editors: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Online XML Editors: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Online XML Editors: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Paste into an online XML editor -->\n<editor-demo><message>Hello XML</message></editor-demo>",
        "editor-demo rendered as a tree",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Online XML Editors» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(30,
        "Online XML Validators",
        "Online XML Validators: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Online XML Validators: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Online XML Validators: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema note.xsd note.xml",
        "note.xml validates against note.xsd",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Online XML Validators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(31,
        "XML Command-Line Tools",
        "XML Command-Line Tools: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML Command-Line Tools: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML Command-Line Tools: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout note.xml\nxmlstarlet sel -t -v \"//note/message\" note.xml",
        "note.xml valid\nHello XML",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML Command-Line Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(32,
        "Installing xmllint",
        "Installing xmllint: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Installing xmllint: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Installing xmllint: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "# Debian/Ubuntu\nsudo apt install libxml2-utils\n# Windows (Chocolatey)\nchoco install xsltproc\nxmllint --version",
        "xmllint available",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Installing xmllint» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(33,
        "Installing XMLStarlet",
        "Installing XMLStarlet: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Installing XMLStarlet: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Installing XMLStarlet: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "# Debian/Ubuntu\nsudo apt install xmlstarlet\nxmlstarlet --version",
        "XMLStarlet available",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Installing XMLStarlet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(34,
        "Installing an XSLT Processor",
        "Installing an XSLT Processor: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Installing an XSLT Processor: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Installing an XSLT Processor: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "# libxslt provides xsltproc\nsudo apt install xsltproc\nxsltproc --version",
        "xsltproc available",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Installing an XSLT Processor» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(35,
        "Installing an XQuery Processor",
        "Installing an XQuery Processor: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Installing an XQuery Processor: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Installing an XQuery Processor: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "# BaseX can execute XQuery\nbasex -q \"for $x in (1,2) return $x * 2\"",
        "1\n2\n4",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Installing an XQuery Processor» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(36,
        "XML File Extensions",
        "XML File Extensions: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML File Extensions: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML File Extensions: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<files>\n  <file name=\"note.xml\" type=\"XML document\" />\n  <file name=\"note.xsd\" type=\"XML Schema\" />\n  <file name=\"style.xsl\" type=\"XSLT stylesheet\" />\n  <file name=\"query.xq\" type=\"XQuery\" />\n</files>",
        "XML, XSD, XSL and XQ file extensions listed",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML File Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(37,
        "MIME Types for XML",
        "MIME Types for XML: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["MIME Types for XML: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "MIME Types for XML: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<mime-types>\n  <type>application/xml</type>\n  <type>text/xml</type>\n  <type>application/xhtml+xml</type>\n</mime-types>",
        "Common XML MIME types listed",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «MIME Types for XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(38,
        "Creating Your First XML File",
        "Creating Your First XML File: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Creating Your First XML File: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Creating Your First XML File: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>\n  <to>Ali</to>\n  <from>Sara</from>\n  <message>My first XML file</message>\n</note>",
        "My first XML file",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Creating Your First XML File» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(39,
        "Opening and Viewing XML Files",
        "Opening and Viewing XML Files: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["Opening and Viewing XML Files: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "Opening and Viewing XML Files: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<note>\n  <to>Ali</to>\n  <from>Sara</from>\n  <message>My first XML file</message>\n</note>",
        "My first XML file",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «Opening and Viewing XML Files» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(40,
        "XML Documentation and Specifications",
        "XML Documentation and Specifications: برای کار با XML به ویرایشگر، ابزار قالب‌بندی و اعتبارسنج و در صورت نیاز پردازنده‌های XSLT و XQuery نیاز داریم.",
        ["XML Documentation and Specifications: ابزارهای ویرایشی با هایلایت نحو، تکمیل خودکار و بررسی خطا نوشتن XML را سریع‌تر می‌کنند.", "XML Documentation and Specifications: ابزارهای خط فرمان مانند xmllint، XMLStarlet، xsltproc و Saxon پردازش، اعتبارسنجی و تبدیل XML را خودکار می‌کنند.", "این درس بخشی از «02. Getting Started and Development Environment» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<references>\n  <spec>https://www.w3.org/TR/xml/</spec>\n  <spec>https://www.w3.org/TR/xml-names/</spec>\n  <spec>https://www.w3.org/TR/xmlschema11-1/</spec>\n</references>",
        "W3C XML specifications referenced",
        "برای شروع یک ویرایشگر با پشتیبانی XML و xmllint کافی است؛ ابزارهای بیشتر را فقط بر اساس نیاز پروژه اضافه کن. (تمرین «XML Documentation and Specifications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
