(function () {
    const add = xmlGroup("32. XSLT Introduction and Stylesheets");

    add(601,
        "What is XSLT?",
        "What is XSLT?: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["What is XSLT?: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "What is XSLT?: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\">\n    <result>Transformed</result>\n  </xsl:template>\n</xsl:stylesheet>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<result>Transformed</result>",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «What is XSLT?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(602,
        "XSL Transformations",
        "XSL Transformations: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSL Transformations: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSL Transformations: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\">\n    <result>Transformed</result>\n  </xsl:template>\n</xsl:stylesheet>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<result>Transformed</result>",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSL Transformations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(603,
        "XSLT and XML",
        "XSLT and XML: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT and XML: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT and XML: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XSLT uses XPath to select source nodes -->\n<xsl:template match=\"book\">\n  <xsl:value-of select=\"title\" />\n</xsl:template>",
        "Outputs each book title",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT and XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(604,
        "XSLT and XPath",
        "XSLT and XPath: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT and XPath: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT and XPath: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XSLT uses XPath to select source nodes -->\n<xsl:template match=\"book\">\n  <xsl:value-of select=\"title\" />\n</xsl:template>",
        "Outputs each book title",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT and XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(605,
        "XSLT Processor",
        "XSLT Processor: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT Processor: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT Processor: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc style.xsl books.xml",
        "Runs style.xsl against books.xml",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT Processor» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(606,
        "XSLT Stylesheet",
        "XSLT Stylesheet: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT Stylesheet: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT Stylesheet: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\"><out>Hi</out></xsl:template>\n</xsl:stylesheet>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<out>Hi</out>",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT Stylesheet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(607,
        "xsl:stylesheet",
        "xsl:stylesheet: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["xsl:stylesheet: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "xsl:stylesheet: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\"><out>Hi</out></xsl:template>\n</xsl:stylesheet>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<out>Hi</out>",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «xsl:stylesheet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(608,
        "xsl:transform",
        "xsl:transform: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["xsl:transform: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "xsl:transform: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\"><out>Hi</out></xsl:template>\n</xsl:stylesheet>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<out>Hi</out>",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «xsl:transform» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(609,
        "XSLT Namespace",
        "XSLT Namespace: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT Namespace: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT Namespace: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\"><out>Hi</out></xsl:template>\n</xsl:stylesheet>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<out>Hi</out>",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT Namespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(610,
        "Applying an XSLT Stylesheet",
        "Applying an XSLT Stylesheet: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["Applying an XSLT Stylesheet: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "Applying an XSLT Stylesheet: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<link rel=\"stylesheet\" type=\"text/xsl\" href=\"style.xsl\" />",
        "Browser applies style.xsl to the XML document",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «Applying an XSLT Stylesheet» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(611,
        "XML Source Document",
        "XML Source Document: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XML Source Document: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XML Source Document: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<library><book><title>XML Guide</title></book></library>",
        "Source tree: library > book > title",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XML Source Document» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(612,
        "Transformation Result",
        "Transformation Result: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["Transformation Result: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "Transformation Result: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<result><title>XML Guide</title></result>",
        "The result tree produced by the stylesheet",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «Transformation Result» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(613,
        "XSLT Output Methods",
        "XSLT Output Methods: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT Output Methods: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT Output Methods: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:output method=\"xml\" encoding=\"UTF-8\" indent=\"yes\" />",
        "Output serialized as indented UTF-8 XML",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT Output Methods» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(614,
        "XML Output",
        "XML Output: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XML Output: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XML Output: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:output method=\"xml\" />",
        "Result is serialized as XML",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XML Output» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(615,
        "HTML Output",
        "HTML Output: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["HTML Output: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "HTML Output: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:output method=\"html\" doctype-public=\"-//W3C//DTD HTML 4.01//EN\" />",
        "Result is serialized as HTML",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «HTML Output» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(616,
        "Text Output",
        "Text Output: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["Text Output: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "Text Output: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:output method=\"text\" />",
        "Result is serialized as plain text",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «Text Output» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(617,
        "XSLT Version Attributes",
        "XSLT Version Attributes: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT Version Attributes: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT Version Attributes: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:stylesheet version=\"3.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:template match=\"/\">3.0</xsl:template>\n</xsl:stylesheet>",
        "3.0",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT Version Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(618,
        "XSLT Template Rules",
        "XSLT Template Rules: XSLT یک زبان مبتنی بر XML برای تبدیل اسناد XML به XML، HTML یا متن است.",
        ["XSLT Template Rules: یک stylesheet شامل templateها، دستورهای XSLT و عبارت‌های XPath است و توسط XSLT processor روی سند مبدأ اجرا می‌شود.", "XSLT Template Rules: xsl:stylesheet یا xsl:transform ریشهٔ stylesheet است و output method می‌تواند xml، html یا text باشد.", "این درس بخشی از «32. XSLT Introduction and Stylesheets» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template match=\"book\">\n  <li><xsl:value-of select=\"title\" /></li>\n</xsl:template>",
        "One li element per book",
        "برای شروع یک stylesheet کوچک با xsl:output و یک template ساده بنویس و خروجی را با xsltproc یا Saxon بررسی کن. (تمرین «XSLT Template Rules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

})();
