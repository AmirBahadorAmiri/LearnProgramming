(function () {
    const add = htmlGroup("18. HTML Global Attributes");

    add(414,
        "Introduction to Global Attributes",
        "در این درس «Introduction to Global Attributes» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["Introduction to Global Attributes: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "Introduction to Global Attributes: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<h1 id=\"title\" class=\"heading\" lang=\"fa\" tabindex=\"-1\">عنوان</h1>\n<p hidden>متن مخفی</p>",
        "نتیجه: صفت‌های سراسری روی عناصر مختلف قابل استفاده‌اند.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(415,
        "id Attribute",
        "در این درس «id Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["id Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "id Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<h2 id=\"installation\">نصب</h2>\n<a href=\"#installation\">رفتن به نصب</a>",
        "نتیجه: id برای هدف‌گیری با CSS، JS و پیوند قطعه‌ای استفاده می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(416,
        "class Attribute",
        "در این درس «class Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["class Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "class Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p class=\"note important\">نکتهٔ مهم</p>",
        "نتیجه: عنصر می‌تواند چند کلاس داشته باشد.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(417,
        "style Attribute",
        "در این درس «style Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["style Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "style Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p style=\"color: #b91c1c; font-weight: bold\">خطا</p>",
        "نتیجه: استایل درون‌خطی روی همان پاراگراف اعمال می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(418,
        "title Attribute",
        "در این درس «title Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["title Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "title Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<abbr title=\"Cascading Style Sheets\">CSS</abbr>",
        "نتیجه: توضیح تکمیلی هنگام نگه داشتن نشانگر نمایش داده می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(419,
        "lang Attribute",
        "در این درس «lang Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["lang Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "lang Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p lang=\"en\">This paragraph is in English.</p>",
        "نتیجه: زبان پاراگراف برای مرورگر و صفحه‌خوان مشخص است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(420,
        "dir Attribute",
        "در این درس «dir Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["dir Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "dir Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p dir=\"rtl\">متن فارسی</p>\n<p dir=\"ltr\">English text</p>",
        "نتیجه: جهت نمایش هر پاراگراف تعیین شده است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(421,
        "hidden Attribute",
        "در این درس «hidden Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["hidden Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "hidden Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p hidden>این متن در صفحه دیده نمی‌شود.</p>\n<p>این متن دیده می‌شود.</p>",
        "نتیجه: عنصر دارای hidden از نمایش و دسترس‌پذیری حذف می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(422,
        "inert Attribute",
        "در این درس «inert Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["inert Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "inert Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<div inert>\n  <button>دکمهٔ غیرفعال</button>\n  <a href=\"#\">پیوند غیرفعال</a>\n</div>",
        "نتیجه: محتوای inert قابل تعامل و فوکوس نیست.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(423,
        "tabindex Attribute",
        "در این درس «tabindex Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["tabindex Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "tabindex Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<button tabindex=\"1\">اول</button>\n<button tabindex=\"2\">دوم</button>\n<div tabindex=\"-1\">فقط با JS فوکوس می‌گیرد</div>",
        "نتیجه: ترتیب فوکوس با tabindex کنترل شده است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(424,
        "accesskey Attribute",
        "در این درس «accesskey Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["accesskey Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "accesskey Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<button accesskey=\"s\">ذخیره</button>\n<p>میانبر: Alt+Shift+S در ویندوز</p>",
        "نتیجه: کلید میانبر برای فعال کردن دکمه تعیین شده است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(425,
        "contenteditable Attribute",
        "در این درس «contenteditable Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["contenteditable Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "contenteditable Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<div contenteditable=\"true\" role=\"textbox\" aria-label=\"یادداشت\">\n  این متن قابل ویرایش است.\n</div>",
        "نتیجه: کاربر می‌تواند متن داخل کادر را ویرایش کند.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(426,
        "draggable Attribute",
        "در این درس «draggable Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["draggable Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "draggable Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<div draggable=\"true\" id=\"note\">این کارت را بکشید</div>",
        "نتیجه: عنصر قابل کشیدن با ماوس یا لمس می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(427,
        "spellcheck Attribute",
        "در این درس «spellcheck Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["spellcheck Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "spellcheck Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<textarea spellcheck=\"true\" lang=\"fa\">متن برای بررسی غلط املایی</textarea>",
        "نتیجه: بررسی غلط املایی برای این فیلد فعال است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(428,
        "translate Attribute",
        "در این درس «translate Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["translate Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "translate Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p translate=\"no\">Product Name 123</p>\n<p translate=\"yes\">این متن قابل ترجمه است.</p>",
        "نتیجه: قابلیت ترجمهٔ خودکار برای هر بخش تعیین شده است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(429,
        "autocapitalize Attribute",
        "در این درس «autocapitalize Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["autocapitalize Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "autocapitalize Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<input type=\"text\" autocapitalize=\"words\" placeholder=\"نام و نام خانوادگی\">",
        "نتیجه: در موبایل حرف اول کلمات به‌صورت خودکار بزرگ می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(430,
        "enterkeyhint Attribute",
        "در این درس «enterkeyhint Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["enterkeyhint Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "enterkeyhint Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<input type=\"search\" enterkeyhint=\"search\" placeholder=\"جستجو\">",
        "نتیجه: کلید Enter صفحه‌کلید موبایل به «جستجو» تبدیل می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(431,
        "inputmode Attribute",
        "در این درس «inputmode Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["inputmode Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "inputmode Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<input type=\"text\" inputmode=\"numeric\" placeholder=\"کد پستی\">",
        "نتیجه: صفحه‌کلید عددی برای ورود کد نمایش داده می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(432,
        "is Attribute",
        "در این درس «is Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["is Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "is Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<p is=\"word-count\">این پاراگراف با عنصر سفارشی تقویت شده است.</p>",
        "نتیجه: صفت is عنصر سفارشی‌سازی‌شده را معرفی می‌کند.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(433,
        "slot Attribute",
        "در این درس «slot Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["slot Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "slot Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<template id=\"card-template\">\n  <article><h2><slot name=\"title\">عنوان پیش‌فرض</slot></h2><slot></slot></article>\n</template>",
        "نتیجه: slot محل قرارگیری محتوای بیرونی را مشخص می‌کند.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(434,
        "part Attribute",
        "در این درس «part Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["part Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "part Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<style>\n  my-card::part(header) { color: #2563eb; }\n</style>\n<my-card></my-card>",
        "نتیجه: بخش‌های داخلی Shadow DOM از بیرون قسمت‌بندی می‌شوند.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(435,
        "exportparts Attribute",
        "در این درس «exportparts Attribute» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["exportparts Attribute: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "exportparts Attribute: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<my-card exportparts=\"header: card-header\"></my-card>",
        "نتیجه: نام partهای داخلی برای استفادهٔ بیرونی صادر می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(436,
        "data-* Attributes",
        "در این درس «data-* Attributes» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["data-* Attributes: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "data-* Attributes: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<button data-action=\"save\" data-id=\"42\">ذخیره</button>",
        "نتیجه: داده‌های سفارشی روی دکمه ذخیره شده است.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(437,
        "Global Attribute Inheritance",
        "در این درس «Global Attribute Inheritance» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["Global Attribute Inheritance: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "Global Attribute Inheritance: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<html lang=\"fa\" dir=\"rtl\">\n  <body>\n    <p>زبان و جهت از عناصر والد به ارث می‌رسند.</p>\n  </body>\n</html>",
        "نتیجه: زبان و جهت از ریشه به فرزندان منتقل می‌شود.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

    add(438,
        "Global Attribute Best Practices",
        "در این درس «Global Attribute Best Practices» را بررسی می‌کنیم. صفت‌های سراسری روی همهٔ عناصر HTML قابل استفاده‌اند و رفتار یا هویت عنصر را تنظیم می‌کنند.",
        ["Global Attribute Best Practices: id، class، style و title هویت و ظاهر عنصر را تعیین می‌کنند.", "Global Attribute Best Practices: lang، dir، hidden، inert، tabindex و صفت‌های تعاملی دسترس‌پذیری و رفتار را کنترل می‌کنند.", "کاربرد عملی: هدف‌گیری با CSS و JavaScript، بهبود دسترس‌پذیری و مدیریت حالت عناصر."],
        "<main id=\"main-content\" lang=\"fa\" dir=\"rtl\">\n  <p>از صفت‌های سراسری فقط در صورت نیاز استفاده کنید.</p>\n</main>",
        "نتیجه: صفت‌های سراسری به‌صورت هدفمند و خوانا به کار رفته‌اند.",
        "id را یکتا نگه دارید و برای دسترس‌پذیری از ARIA به‌جای صفت‌های غیرضروری استفاده کنید.",
        "html");

})();
