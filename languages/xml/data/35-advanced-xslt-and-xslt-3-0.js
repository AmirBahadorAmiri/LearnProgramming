(function () {
    const add = xmlGroup("35. Advanced XSLT and XSLT 3.0");

    add(658,
        "Importing Stylesheets with xsl:import",
        "Importing Stylesheets with xsl:import: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Importing Stylesheets with xsl:import: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Importing Stylesheets with xsl:import: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:import href=\"base.xsl\" />",
        "base.xsl is imported with lower import precedence",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Importing Stylesheets with xsl:import» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(659,
        "Including Stylesheets with xsl:include",
        "Including Stylesheets with xsl:include: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Including Stylesheets with xsl:include: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Including Stylesheets with xsl:include: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:include href=\"common.xsl\" />",
        "common.xsl declarations are included at the same precedence",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Including Stylesheets with xsl:include» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(660,
        "Import Precedence",
        "Import Precedence: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Import Precedence: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Import Precedence: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Last import wins among equal-precedence declarations; local declarations override imports -->\n<xsl:import href=\"a.xsl\" />\n<xsl:import href=\"b.xsl\" />",
        "b.xsl has higher import precedence than a.xsl",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Import Precedence» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(661,
        "Modes",
        "Modes: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Modes: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Modes: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:apply-templates select=\"book\" mode=\"summary\" />\n<xsl:template match=\"book\" mode=\"summary\"><xsl:value-of select=\"title\" /></xsl:template>",
        "Processes books using the summary mode",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Modes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(662,
        "Named Templates",
        "Named Templates: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Named Templates: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Named Templates: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:call-template name=\"header\"><xsl:with-param name=\"title\" select=\"'Catalog'\" /></xsl:call-template>\n<xsl:template name=\"header\"><xsl:param name=\"title\" /><h1><xsl:value-of select=\"$title\" /></h1></xsl:template>",
        "<h1>Catalog</h1>",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Named Templates» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(663,
        "Attribute Sets",
        "Attribute Sets: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Attribute Sets: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Attribute Sets: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:attribute-set name=\"btn\"><xsl:attribute name=\"class\">button</xsl:attribute></xsl:attribute-set>\n<button xsl:use-attribute-sets=\"btn\">Go</button>",
        "<button class=\"button\">Go</button>",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Attribute Sets» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(664,
        "Namespace Aliasing",
        "Namespace Aliasing: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Namespace Aliasing: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Namespace Aliasing: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:namespace-alias stylesheet-prefix=\"axsl\" result-prefix=\"xsl\" />",
        "axsl prefix in the stylesheet is output as xsl",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Namespace Aliasing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(665,
        "Character Maps",
        "Character Maps: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Character Maps: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Character Maps: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:character-map name=\"upper\" use-character-maps=\"cm\"><xsl:output-character character=\"a\" string=\"A\" /></xsl:character-map>",
        "Character a is serialized as A when the map is used",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Character Maps» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(666,
        "Decimal Formats",
        "Decimal Formats: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Decimal Formats: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Decimal Formats: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:decimal-format name=\"eu\" decimal-separator=\",\" grouping-separator=\".\" />\n<xsl:value-of select=\"format-number(1234.5, '#.##0,00', 'eu')\" />",
        "1.234,50",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Decimal Formats» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(667,
        "Output Declarations",
        "Output Declarations: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Output Declarations: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Output Declarations: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:output method=\"xml\" encoding=\"UTF-8\" indent=\"yes\" />",
        "Main output uses indented UTF-8 XML",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Output Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(668,
        "Multiple Output Documents",
        "Multiple Output Documents: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Multiple Output Documents: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Multiple Output Documents: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:result-document href=\"books.xml\" method=\"xml\">\n  <books><xsl:copy-of select=\"library/book\" /></books>\n</xsl:result-document>",
        "Writes books.xml as an additional result document",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Multiple Output Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(669,
        "xsl:result-document",
        "xsl:result-document: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["xsl:result-document: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "xsl:result-document: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:result-document href=\"books.xml\" method=\"xml\">\n  <books><xsl:copy-of select=\"library/book\" /></books>\n</xsl:result-document>",
        "Writes books.xml as an additional result document",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «xsl:result-document» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(670,
        "XSLT Functions",
        "XSLT Functions: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["XSLT Functions: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "XSLT Functions: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:function name=\"my:double\" as=\"xs:integer\">\n  <xsl:param name=\"n\" as=\"xs:integer\" />\n  <xsl:sequence select=\"$n * 2\" />\n</xsl:function>",
        "my:double(21) returns 42",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «XSLT Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(671,
        "xsl:function",
        "xsl:function: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["xsl:function: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "xsl:function: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:function name=\"my:double\" as=\"xs:integer\">\n  <xsl:param name=\"n\" as=\"xs:integer\" />\n  <xsl:sequence select=\"$n * 2\" />\n</xsl:function>",
        "my:double(21) returns 42",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «xsl:function» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(672,
        "xsl:sequence",
        "xsl:sequence: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["xsl:sequence: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "xsl:sequence: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:sequence select=\"book/title\" />",
        "Adds the selected title nodes directly to the result",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «xsl:sequence» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(673,
        "xsl:iterate",
        "xsl:iterate: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["xsl:iterate: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "xsl:iterate: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:iterate select=\"book\">\n  <xsl:param name=\"total\" select=\"0\" />\n  <xsl:next-iteration><xsl:with-param name=\"total\" select=\"$total + price\" /></xsl:next-iteration>\n</xsl:iterate>",
        "Accumulates total book price iteratively",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «xsl:iterate» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(674,
        "xsl:try and xsl:catch",
        "xsl:try and xsl:catch: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["xsl:try and xsl:catch: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "xsl:try and xsl:catch: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:try>\n  <xsl:sequence select=\"xs:integer('abc')\" />\n  <xsl:catch errors=\"*\"><error><xsl:value-of select=\"$err:description\" /></error></xsl:catch>\n</xsl:try>",
        "<error>Invalid integer</error>",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «xsl:try and xsl:catch» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(675,
        "Packages and Components",
        "Packages and Components: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Packages and Components: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Packages and Components: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:package name=\"urn:example:pkg\" version=\"1.0\" package-version=\"1.0\">\n  <xsl:template name=\"greet\" visibility=\"public\">Hello</xsl:template>\n</xsl:package>",
        "Public named template greet is exposed by the package",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Packages and Components» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(676,
        "Streaming Transformations",
        "Streaming Transformations: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Streaming Transformations: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Streaming Transformations: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:mode streamable=\"yes\" />\n<xsl:template match=\"book\"><xsl:value-of select=\"title\" /></xsl:template>",
        "Books are processed in streaming mode without building a full tree",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Streaming Transformations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(677,
        "Accumulators",
        "Accumulators: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Accumulators: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Accumulators: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:accumulator name=\"total\" initial-value=\"0\">\n  <xsl:accumulator-rule match=\"price\" phase=\"end\" select=\"$value + xs:decimal(.)\" />\n</xsl:accumulator>",
        "Accumulator total sums price values while streaming",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Accumulators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(678,
        "Maps and Arrays in XSLT 3.0",
        "Maps and Arrays in XSLT 3.0: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["Maps and Arrays in XSLT 3.0: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "Maps and Arrays in XSLT 3.0: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:variable name=\"m\" select=\"map { 'name': 'XML', 'lessons': 1122 }\" />\n<xsl:value-of select=\"$m?name\" />",
        "XML",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «Maps and Arrays in XSLT 3.0» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(679,
        "JSON Processing with XSLT 3.0",
        "JSON Processing with XSLT 3.0: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["JSON Processing with XSLT 3.0: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "JSON Processing with XSLT 3.0: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:stylesheet version=\"3.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:variable name=\"data\" select=\"parse-json('{ &quot;name&quot;: &quot;XML&quot;, &quot;count&quot;: 3 }')\" />\n  <xsl:value-of select=\"$data?name\" />\n</xsl:stylesheet>",
        "XML",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «JSON Processing with XSLT 3.0» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(680,
        "XSLT Performance and Best Practices",
        "XSLT Performance and Best Practices: XSLT پیشرفته و XSLT 3.0 امکان ماژولار‌سازی، output چندگانه، تابع‌های سفارشی، streaming و پردازش JSON را فراهم می‌کند.",
        ["XSLT Performance and Best Practices: xsl:import/include، modes، named templates، attribute sets و character maps، stylesheet را قابل‌ترکیب و قابل‌پیکربندی می‌کنند.", "XSLT Performance and Best Practices: XSLT 3.0 با xsl:function، xsl:sequence، xsl:iterate، try/catch، packages، accumulators، map/array و JSON پردازش‌های مدرن را پشتیبانی می‌کند.", "این درس بخشی از «35. Advanced XSLT and XSLT 3.0» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:key name=\"byCategory\" match=\"book\" use=\"category\" />\n<xsl:for-each select=\"book\">\n  <xsl:value-of select=\"key('byCategory', category)/title\" />\n</xsl:for-each>",
        "Uses a key to avoid repeated full scans",
        "قابلیت‌های XSLT 3.0 را فقط با پردازندهٔ سازگار (مثل Saxon) استفاده کن و برای اسناد بزرگ streaming را از ابتدا در طراحی لحاظ کن. (تمرین «XSLT Performance and Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

})();
