(function () {
    const add = cssGroup("18. CSS Text Styling");

    add(460,
        "Introduction to CSS Text",
        "در این درس «Introduction to CSS Text» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["Introduction to CSS Text: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "Introduction to CSS Text: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        ".article {\n  color: #1e293b;\n  line-height: 1.7;\n  text-align: start;\n}",
        "نتیجه: رنگ، ارتفاع خط و تراز متن خوانایی را تعیین می‌کنند.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(461,
        "color",
        "در این درس «color» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["color: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "color: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  color: #1e293b;\n}",
        "نتیجه: ویژگی color روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(462,
        "text-align",
        "در این درس «text-align» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-align: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-align: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-align: center;\n}",
        "نتیجه: ویژگی text-align روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(463,
        "text-align-last",
        "در این درس «text-align-last» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-align-last: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-align-last: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-align-last: justify;\n}",
        "نتیجه: ویژگی text-align-last روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(464,
        "text-decoration",
        "در این درس «text-decoration» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-decoration: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-decoration: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-decoration: underline wavy #ef4444;\n}",
        "نتیجه: ویژگی text-decoration روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(465,
        "text-decoration-line",
        "در این درس «text-decoration-line» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-decoration-line: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-decoration-line: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-decoration-line: underline;\n}",
        "نتیجه: ویژگی text-decoration-line روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(466,
        "text-decoration-color",
        "در این درس «text-decoration-color» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-decoration-color: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-decoration-color: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-decoration-color: #ef4444;\n}",
        "نتیجه: ویژگی text-decoration-color روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(467,
        "text-decoration-style",
        "در این درس «text-decoration-style» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-decoration-style: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-decoration-style: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-decoration-style: wavy;\n}",
        "نتیجه: ویژگی text-decoration-style روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(468,
        "text-decoration-thickness",
        "در این درس «text-decoration-thickness» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-decoration-thickness: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-decoration-thickness: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-decoration-thickness: 2px;\n}",
        "نتیجه: ویژگی text-decoration-thickness روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(469,
        "text-underline-offset",
        "در این درس «text-underline-offset» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-underline-offset: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-underline-offset: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-underline-offset: 4px;\n}",
        "نتیجه: ویژگی text-underline-offset روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(470,
        "text-transform",
        "در این درس «text-transform» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-transform: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-transform: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-transform: uppercase;\n}",
        "نتیجه: ویژگی text-transform روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(471,
        "text-indent",
        "در این درس «text-indent» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-indent: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-indent: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-indent: 2em;\n}",
        "نتیجه: ویژگی text-indent روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(472,
        "text-shadow",
        "در این درس «text-shadow» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-shadow: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-shadow: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-shadow: 0 2px 4px rgba(15, 23, 42, 0.35);\n}",
        "نتیجه: ویژگی text-shadow روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(473,
        "text-overflow",
        "در این درس «text-overflow» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-overflow: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-overflow: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}",
        "نتیجه: ویژگی text-overflow روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(474,
        "text-wrap",
        "در این درس «text-wrap» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-wrap: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-wrap: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-wrap: balance;\n}",
        "نتیجه: ویژگی text-wrap روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(475,
        "text-wrap-mode",
        "در این درس «text-wrap-mode» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-wrap-mode: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-wrap-mode: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-wrap-mode: nowrap;\n}",
        "نتیجه: ویژگی text-wrap-mode روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(476,
        "text-wrap-style",
        "در این درس «text-wrap-style» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-wrap-style: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-wrap-style: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-wrap-style: pretty;\n}",
        "نتیجه: ویژگی text-wrap-style روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(477,
        "text-align and Direction",
        "در این درس «text-align and Direction» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-align and Direction: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-align and Direction: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  direction: rtl;\n  text-align: start;\n}",
        "نتیجه: تراز شروع متن با جهت نوشتار هماهنگ می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(478,
        "letter-spacing",
        "در این درس «letter-spacing» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["letter-spacing: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "letter-spacing: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  letter-spacing: 0.05em;\n}",
        "نتیجه: ویژگی letter-spacing روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(479,
        "word-spacing",
        "در این درس «word-spacing» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["word-spacing: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "word-spacing: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  word-spacing: 0.15em;\n}",
        "نتیجه: ویژگی word-spacing روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(480,
        "line-height",
        "در این درس «line-height» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["line-height: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "line-height: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  line-height: 1.6;\n}",
        "نتیجه: ویژگی line-height روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(481,
        "white-space",
        "در این درس «white-space» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["white-space: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "white-space: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  white-space: pre-line;\n}",
        "نتیجه: ویژگی white-space روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(482,
        "white-space-collapse",
        "در این درس «white-space-collapse» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["white-space-collapse: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "white-space-collapse: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  white-space-collapse: preserve-breaks;\n}",
        "نتیجه: ویژگی white-space-collapse روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(483,
        "overflow-wrap",
        "در این درس «overflow-wrap» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["overflow-wrap: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "overflow-wrap: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        ".box {\n  overflow-wrap: anywhere;\n}",
        "نتیجه: ویژگی overflow-wrap روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(484,
        "word-break",
        "در این درس «word-break» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["word-break: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "word-break: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  word-break: break-word;\n}",
        "نتیجه: ویژگی word-break روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(485,
        "hyphens",
        "در این درس «hyphens» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["hyphens: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "hyphens: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  hyphens: auto;\n}",
        "نتیجه: ویژگی hyphens روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(486,
        "tab-size",
        "در این درس «tab-size» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["tab-size: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "tab-size: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  tab-size: 4;\n}",
        "نتیجه: ویژگی tab-size روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(487,
        "text-emphasis",
        "در این درس «text-emphasis» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-emphasis: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-emphasis: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-emphasis: filled dot #ef4444;\n}",
        "نتیجه: ویژگی text-emphasis روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(488,
        "text-emphasis-style",
        "در این درس «text-emphasis-style» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-emphasis-style: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-emphasis-style: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-emphasis-style: filled sesame;\n}",
        "نتیجه: ویژگی text-emphasis-style روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(489,
        "text-emphasis-color",
        "در این درس «text-emphasis-color» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-emphasis-color: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-emphasis-color: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-emphasis-color: #2563eb;\n}",
        "نتیجه: ویژگی text-emphasis-color روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(490,
        "text-emphasis-position",
        "در این درس «text-emphasis-position» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-emphasis-position: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-emphasis-position: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-emphasis-position: over right;\n}",
        "نتیجه: ویژگی text-emphasis-position روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(491,
        "text-orientation",
        "در این درس «text-orientation» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-orientation: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-orientation: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-orientation: upright;\n}",
        "نتیجه: ویژگی text-orientation روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(492,
        "text-combine-upright",
        "در این درس «text-combine-upright» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-combine-upright: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-combine-upright: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-combine-upright: all;\n}",
        "نتیجه: ویژگی text-combine-upright روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(493,
        "text-rendering",
        "در این درس «text-rendering» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-rendering: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-rendering: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        "p {\n  text-rendering: optimizeLegibility;\n}",
        "نتیجه: ویژگی text-rendering روی عنصر نمونه اعمال می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

    add(494,
        "text-decoration Best Practices",
        "در این درس «text-decoration Best Practices» را بررسی می‌کنیم. ویژگی‌های متن ظاهر حروف، تراز، تزئین، سایه، شکستن خطوط و جهت‌دهی متن را کنترل می‌کنند.",
        ["text-decoration Best Practices: text-align، text-decoration، text-transform، text-indent و text-shadow ظاهر پایهٔ متن را شکل می‌دهند.", "text-decoration Best Practices: line-height، letter-spacing، word-spacing، white-space، overflow-wrap و hyphens خوانایی و جریان متن را مدیریت می‌کنند.", "کاربرد عملی: برای تیترها، پاراگراف‌ها، متن‌های چندخطی و متن‌های بریده‌شده از ترکیب این ویژگی‌ها همراه با طول خط مناسب استفاده کنید."],
        ".link {\n  text-decoration-line: underline;\n  text-decoration-thickness: 2px;\n  text-underline-offset: 3px;\n}",
        "نتیجه: زیرخط ضخیم‌تر و با فاصلهٔ مناسب خواناتر دیده می‌شود.",
        "طول خط را حدود ۴۵ تا ۷۵ کاراکتر نگه دارید و برای بریدن متن با text-overflow حتماً overflow و white-space مناسب را تنظیم کنید.",
        "css");

})();
