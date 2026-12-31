(function () {
    const add = cssGroup("31. Responsive Web Design");

    add(819,
        "Introduction to Responsive Design",
        "در این درس «Introduction to Responsive Design» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Introduction to Responsive Design: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Introduction to Responsive Design: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Introduction to Responsive Design */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Introduction to Responsive Design با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(820,
        "Responsive Layout Principles",
        "در این درس «Responsive Layout Principles» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Layout Principles: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Layout Principles: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Responsive Layout Principles */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Responsive Layout Principles با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(821,
        "Mobile-First Design",
        "در این درس «Mobile-First Design» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Mobile-First Design: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Mobile-First Design: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Mobile-First Design */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Mobile-First Design با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(822,
        "Desktop-First Design",
        "در این درس «Desktop-First Design» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Desktop-First Design: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Desktop-First Design: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Desktop-First Design */\n.layout {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n@media (min-width: 48rem) {\n  .layout {\n    grid-template-columns: 16rem 1fr;\n  }\n}",
        "نتیجه: چیدمان موبایل‌اول در عرض بزرگ‌تر دوستونی می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(823,
        "Responsive Viewport",
        "در این درس «Responsive Viewport» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Viewport: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Viewport: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Responsive Viewport */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Responsive Viewport با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(824,
        "Viewport Meta Tag Relationship",
        "در این درس «Viewport Meta Tag Relationship» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Viewport Meta Tag Relationship: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Viewport Meta Tag Relationship: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Viewport Meta Tag Relationship */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Viewport Meta Tag Relationship با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(825,
        "Fluid Layouts",
        "در این درس «Fluid Layouts» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Fluid Layouts: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Fluid Layouts: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Fluid Layouts */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Fluid Layouts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(826,
        "Flexible Containers",
        "در این درس «Flexible Containers» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Flexible Containers: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Flexible Containers: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Flexible Containers */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Flexible Containers با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(827,
        "Flexible Images",
        "در این درس «Flexible Images» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Flexible Images: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Flexible Images: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Flexible Images */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Flexible Images با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(828,
        "Responsive Images",
        "در این درس «Responsive Images» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Images: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Images: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "img {\n  max-width: 100%;\n  height: auto;\n  display: block;\n}",
        "نتیجه: Responsive Images در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(829,
        "Responsive Videos",
        "در این درس «Responsive Videos» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Videos: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Videos: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "video {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 16 / 9;\n  background: #0f172a;\n}",
        "نتیجه: Responsive Videos در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(830,
        "Responsive Typography",
        "در این درس «Responsive Typography» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Typography: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Typography: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "h1 {\n  font-size: clamp(1.75rem, 4vw, 3rem);\n  line-height: 1.2;\n}",
        "نتیجه: Responsive Typography در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(831,
        "Responsive Units",
        "در این درس «Responsive Units» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Units: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Units: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Responsive Units */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Responsive Units با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(832,
        "Media Queries",
        "در این درس «Media Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Media Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Media Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Media Queries */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Media Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(833,
        "@media Rule",
        "در این درس «@media Rule» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["@media Rule: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "@media Rule: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "@media (min-width: 48rem) {\n  .card {\n    padding: 2rem;\n  }\n}",
        "نتیجه: دستور @media Rule در CSS استفاده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(834,
        "Media Types",
        "در این درس «Media Types» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Media Types: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Media Types: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Media Types */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Media Types با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(835,
        "Screen Media",
        "در این درس «Screen Media» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Screen Media: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Screen Media: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Screen Media */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Screen Media با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(836,
        "Print Media",
        "در این درس «Print Media» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Print Media: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Print Media: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Print Media */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Print Media با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(837,
        "Speech Media",
        "در این درس «Speech Media» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Speech Media: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Speech Media: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Speech Media */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Speech Media با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(838,
        "Media Features",
        "در این درس «Media Features» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Media Features: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Media Features: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Media Features */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Media Features با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(839,
        "Width and Height Queries",
        "در این درس «Width and Height Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Width and Height Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Width and Height Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Width and Height Queries */\n.layout {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n@media (min-width: 48rem) {\n  .layout {\n    grid-template-columns: 16rem 1fr;\n  }\n}",
        "نتیجه: چیدمان موبایل‌اول در عرض بزرگ‌تر دوستونی می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(840,
        "Orientation Queries",
        "در این درس «Orientation Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Orientation Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Orientation Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Orientation Queries */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Orientation Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(841,
        "Aspect-Ratio Queries",
        "در این درس «Aspect-Ratio Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Aspect-Ratio Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Aspect-Ratio Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Aspect-Ratio Queries */\n.layout {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n@media (min-width: 48rem) {\n  .layout {\n    grid-template-columns: 16rem 1fr;\n  }\n}",
        "نتیجه: چیدمان موبایل‌اول در عرض بزرگ‌تر دوستونی می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(842,
        "Resolution Queries",
        "در این درس «Resolution Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Resolution Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Resolution Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Resolution Queries */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Resolution Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(843,
        "Hover and Pointer Queries",
        "در این درس «Hover and Pointer Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Hover and Pointer Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Hover and Pointer Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Hover and Pointer Queries */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Hover and Pointer Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(844,
        "Color and Color-Gamut Queries",
        "در این درس «Color and Color-Gamut Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Color and Color-Gamut Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Color and Color-Gamut Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Color and Color-Gamut Queries */\n.layout {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n@media (min-width: 48rem) {\n  .layout {\n    grid-template-columns: 16rem 1fr;\n  }\n}",
        "نتیجه: چیدمان موبایل‌اول در عرض بزرگ‌تر دوستونی می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(845,
        "prefers-color-scheme",
        "در این درس «prefers-color-scheme» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["prefers-color-scheme: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "prefers-color-scheme: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* prefers-color-scheme */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: prefers-color-scheme با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(846,
        "prefers-reduced-motion",
        "در این درس «prefers-reduced-motion» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["prefers-reduced-motion: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "prefers-reduced-motion: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* prefers-reduced-motion */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: prefers-reduced-motion با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(847,
        "prefers-contrast",
        "در این درس «prefers-contrast» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["prefers-contrast: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "prefers-contrast: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* prefers-contrast */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: prefers-contrast با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(848,
        "forced-colors",
        "در این درس «forced-colors» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["forced-colors: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "forced-colors: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* forced-colors */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: forced-colors با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(849,
        "Dynamic Range Queries",
        "در این درس «Dynamic Range Queries» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Dynamic Range Queries: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Dynamic Range Queries: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Dynamic Range Queries */\n.layout {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n@media (min-width: 48rem) {\n  .layout {\n    grid-template-columns: 16rem 1fr;\n  }\n}",
        "نتیجه: چیدمان موبایل‌اول در عرض بزرگ‌تر دوستونی می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(850,
        "Logical Media Query Operators",
        "در این درس «Logical Media Query Operators» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Logical Media Query Operators: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Logical Media Query Operators: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Logical Media Query Operators */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n    --text: #f8fafc;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}",
        "نتیجه: Logical Media Query Operators با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(851,
        "Breakpoints",
        "در این درس «Breakpoints» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Breakpoints: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Breakpoints: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Breakpoints */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Breakpoints با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(852,
        "Responsive Navigation",
        "در این درس «Responsive Navigation» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Navigation: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Navigation: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        ".nav {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}",
        "نتیجه: Responsive Navigation در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(853,
        "Responsive Grids",
        "در این درس «Responsive Grids» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Grids: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Grids: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Responsive Grids */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Responsive Grids با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(854,
        "Responsive Flexbox",
        "در این درس «Responsive Flexbox» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Flexbox: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Flexbox: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Focus: #854 Responsive Flexbox */\n.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.cards > * {\n  flex: 1 1 16rem;\n}",
        "نتیجه: Responsive Flexbox در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(855,
        "Responsive Tables",
        "در این درس «Responsive Tables» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Tables: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Tables: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Focus: #855 Responsive Tables */\n.table-wrap {\n  overflow-x: auto;\n}\ntable {\n  min-width: 640px;\n  border-collapse: collapse;\n}",
        "نتیجه: Responsive Tables در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(856,
        "Responsive Images",
        "در این درس «Responsive Images» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Images: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Images: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Focus: #856 Responsive Images */\nimg {\n  max-width: 100%;\n  height: auto;\n  display: block;\n}",
        "نتیجه: Responsive Images در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(857,
        "Responsive Iframes",
        "در این درس «Responsive Iframes» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Iframes: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Iframes: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "iframe {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  border: 0;\n}",
        "نتیجه: Responsive Iframes در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(858,
        "Responsive Layout Testing",
        "در این درس «Responsive Layout Testing» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Layout Testing: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Layout Testing: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Responsive Layout Testing */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Responsive Layout Testing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

    add(859,
        "Responsive Design Best Practices",
        "در این درس «Responsive Design Best Practices» را بررسی می‌کنیم. طراحی واکنش‌گرا با واحدهای نسبی، چیدمان انعطاف‌پذیر و media queryها رابط کاربری را برای اندازه‌های مختلف صفحه سازگار می‌کند.",
        ["Responsive Design Best Practices: media queryها با نوع رسانه و ویژگی‌هایی مانند عرض، جهت، رزولوشن و ترجیحات کاربر قواعد شرطی می‌سازند.", "Responsive Design Best Practices: طراحی mobile-first قواعد پایه را برای صفحه‌های کوچک می‌نویسد و با min-width به‌تدریج برای صفحه‌های بزرگ‌تر گسترش می‌دهد.", "کاربرد عملی: برای ناوبری، شبکه‌ها، تصاویر، جدول‌ها و تایپوگرافی واکنش‌گرا از breakpointها و چیدمان‌های سیال استفاده کنید."],
        "/* Responsive Design Best Practices */\n.fluid {\n  width: min(100% - 2rem, 72rem);\n  margin-inline: auto;\n}\n@media (min-width: 48rem) {\n  .fluid {\n    padding-inline: 2rem;\n  }\n}",
        "نتیجه: Responsive Design Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "breakpointها را بر اساس محتوا و نیاز طراحی انتخاب کنید نه صرفاً دستگاه‌های مشخص، و همیشه ترجیحات motion و color را در نظر بگیرید.",
        "css");

})();
