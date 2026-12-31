(function () {
    const add = cssGroup("24. CSS Display and Visibility");

    add(606,
        "Introduction to Display",
        "در این درس «Introduction to Display» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Introduction to Display: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Introduction to Display: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Introduction to Display */\n.block { display: block; }\n.inline { display: inline; }\n.flex { display: flex; }\n.grid { display: grid; }\n.none { display: none; }",
        "نتیجه: Introduction to Display با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(607,
        "display",
        "در این درس «display» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["display: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "display: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        ".box {\n  display: flex;\n}",
        "نتیجه: ویژگی display روی عنصر نمونه اعمال می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(608,
        "block",
        "در این درس «block» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["block: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "block: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* block */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(609,
        "inline",
        "در این درس «inline» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["inline: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "inline: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* inline */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(610,
        "inline-block",
        "در این درس «inline-block» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["inline-block: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "inline-block: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* inline-block */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(611,
        "none",
        "در این درس «none» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["none: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "none: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* none */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(612,
        "flex",
        "در این درس «flex» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["flex: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "flex: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* flex */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(613,
        "inline-flex",
        "در این درس «inline-flex» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["inline-flex: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "inline-flex: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* inline-flex */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(614,
        "grid",
        "در این درس «grid» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["grid: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "grid: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* grid */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(615,
        "inline-grid",
        "در این درس «inline-grid» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["inline-grid: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "inline-grid: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* inline-grid */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(616,
        "flow-root",
        "در این درس «flow-root» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["flow-root: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "flow-root: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* flow-root */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(617,
        "contents",
        "در این درس «contents» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["contents: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "contents: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* contents */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(618,
        "list-item",
        "در این درس «list-item» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["list-item: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "list-item: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* list-item */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(619,
        "table",
        "در این درس «table» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["table: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "table: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* table */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(620,
        "table-row",
        "در این درس «table-row» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["table-row: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "table-row: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* table-row */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(621,
        "table-cell",
        "در این درس «table-cell» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["table-cell: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "table-cell: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* table-cell */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(622,
        "Visibility",
        "در این درس «Visibility» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Visibility: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Visibility: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Visibility */\n.box {\n  display: block;\n}\n.inline-box {\n  display: inline-block;\n  width: 8rem;\n}\n.hidden {\n  display: none;\n}",
        "نتیجه: سه مقدار display رفتار جریان عناصر را متفاوت می‌کند.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(623,
        "visibility",
        "در این درس «visibility» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["visibility: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "visibility: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        ".box {\n  visibility: hidden;\n}",
        "نتیجه: ویژگی visibility روی عنصر نمونه اعمال می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(624,
        "visibility: hidden",
        "در این درس «visibility: hidden» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["visibility: hidden: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "visibility: hidden: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Focus: #624 visibility: hidden */\n.box {\n  visibility: hidden;\n}",
        "نتیجه: اعلان visibility: hidden اعمال می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(625,
        "visibility: visible",
        "در این درس «visibility: visible» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["visibility: visible: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "visibility: visible: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        ".box {\n  visibility: visible;\n}",
        "نتیجه: اعلان visibility: visible اعمال می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(626,
        "visibility: collapse",
        "در این درس «visibility: collapse» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["visibility: collapse: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "visibility: collapse: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        ".box {\n  visibility: collapse;\n}",
        "نتیجه: اعلان visibility: collapse اعمال می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(627,
        "opacity vs visibility vs display",
        "در این درس «opacity vs visibility vs display» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["opacity vs visibility vs display: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "opacity vs visibility vs display: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        ".faded {\n  opacity: 0.4;\n}\n.hidden-space {\n  visibility: hidden;\n}\n.removed {\n  display: none;\n}",
        "نتیجه: opacity vs visibility vs display در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(628,
        "Display Formatting Contexts",
        "در این درس «Display Formatting Contexts» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Display Formatting Contexts: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Display Formatting Contexts: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Display Formatting Contexts */\n.block { display: block; }\n.inline { display: inline; }\n.flex { display: flex; }\n.grid { display: grid; }\n.none { display: none; }",
        "نتیجه: Display Formatting Contexts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(629,
        "Block Formatting Context",
        "در این درس «Block Formatting Context» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Block Formatting Context: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Block Formatting Context: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Block Formatting Context */\n.block { display: block; }\n.inline { display: inline; }\n.flex { display: flex; }\n.grid { display: grid; }\n.none { display: none; }",
        "نتیجه: Block Formatting Context با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(630,
        "Inline Formatting Context",
        "در این درس «Inline Formatting Context» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Inline Formatting Context: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Inline Formatting Context: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Inline Formatting Context */\n.block { display: block; }\n.inline { display: inline; }\n.flex { display: flex; }\n.grid { display: grid; }\n.none { display: none; }",
        "نتیجه: Inline Formatting Context با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(631,
        "Root Formatting Context",
        "در این درس «Root Formatting Context» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Root Formatting Context: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Root Formatting Context: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Root Formatting Context */\n.block { display: block; }\n.inline { display: inline; }\n.flex { display: flex; }\n.grid { display: grid; }\n.none { display: none; }",
        "نتیجه: Root Formatting Context با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

    add(632,
        "Formatting Context Best Practices",
        "در این درس «Formatting Context Best Practices» را بررسی می‌کنیم. ویژگی display نوع جعبهٔ عنصر و رفتار آن در جریان چیدمان را تعیین می‌کند و visibility نمایش را کنترل می‌کند.",
        ["Formatting Context Best Practices: مقادیر block، inline، inline-block، flex، grid و ... نوع شرکت‌کننده در قالب‌بندی را مشخص می‌کنند.", "Formatting Context Best Practices: تفاوت display: none، visibility: hidden و opacity: 0 در اشغال فضا، دسترس‌پذیری و رویدادها مهم است.", "کاربرد عملی: برای چیدمان از flex و grid، برای مخفی‌سازی کامل از display: none و برای مخفی‌سازی بصری با حفظ فضا از visibility استفاده کنید."],
        "/* Formatting Context Best Practices */\n.block { display: block; }\n.inline { display: inline; }\n.flex { display: flex; }\n.grid { display: grid; }\n.none { display: none; }",
        "نتیجه: Formatting Context Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "visibility: hidden همچنان فضای عنصر را اشغال می‌کند در حالی که display: none عنصر را از درخت قالب‌بندی حذف می‌کند.",
        "css");

})();
