(function () {
    const add = htmlGroup("25. HTML Input Attributes");

    add(563,
        "Introduction to Input Attributes",
        "در این درس «Introduction to Input Attributes» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["Introduction to Input Attributes: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "Introduction to Input Attributes: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: Introduction to Input Attributes -->\n<!-- موضوع: Introduction to Input Attributes -->\n<label>ایمیل\n  <input type=\"email\" name=\"email\" placeholder=\"name@example.com\" required autocomplete=\"email\">\n</label>",
        "نتیجه: صفت‌های ورودی رفتار و اعتبارسنجی را تنظیم کردند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(564,
        "name Attribute",
        "در این درس «name Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["name Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "name Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: name Attribute -->\n<input type=\"text\" name=\"username\" id=\"username\">",
        "نتیجه: صفت name رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(565,
        "value Attribute",
        "در این درس «value Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["value Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "value Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: value Attribute -->\n<input type=\"text\" name=\"city\" value=\"تهران\">",
        "نتیجه: صفت value رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(566,
        "placeholder Attribute",
        "در این درس «placeholder Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["placeholder Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "placeholder Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: placeholder Attribute -->\n<input type=\"text\" name=\"search\" placeholder=\"نام محصول را بنویسید\">",
        "نتیجه: صفت placeholder رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(567,
        "required Attribute",
        "در این درس «required Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["required Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "required Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: required Attribute -->\n<label>ایمیل <input type=\"email\" name=\"email\" required></label>",
        "نتیجه: صفت required رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(568,
        "readonly Attribute",
        "در این درس «readonly Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["readonly Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "readonly Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: readonly Attribute -->\n<label>کد ملی <input type=\"text\" name=\"code\" value=\"0012345678\" readonly></label>",
        "نتیجه: صفت readonly رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(569,
        "disabled Attribute",
        "در این درس «disabled Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["disabled Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "disabled Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: disabled Attribute -->\n<label>کد تخفیف <input type=\"text\" name=\"coupon\" value=\"—\" disabled></label>",
        "نتیجه: صفت disabled رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(570,
        "autofocus Attribute",
        "در این درس «autofocus Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["autofocus Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "autofocus Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: autofocus Attribute -->\n<input type=\"search\" name=\"q\" autofocus placeholder=\"جستجو\">",
        "نتیجه: صفت autofocus رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(571,
        "autocomplete Attribute",
        "در این درس «autocomplete Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["autocomplete Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "autocomplete Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: autocomplete Attribute -->\n<label>ایمیل\n  <input type=\"email\" name=\"email\" autocomplete=\"email\">\n</label>",
        "نتیجه: صفت autocomplete رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(572,
        "form Attribute",
        "در این درس «form Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["form Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "form Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: form Attribute -->\n<form id=\"order\"><input type=\"text\" name=\"item\" value=\"کتاب\"></form>\n<button type=\"submit\" form=\"order\">ثبت سفارش</button>",
        "نتیجه: صفت form رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(573,
        "list Attribute",
        "در این درس «list Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["list Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "list Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: list Attribute -->\n<input type=\"text\" name=\"city\" list=\"cities\">\n<datalist id=\"cities\"><option value=\"تهران\"><option value=\"اصفهان\"></datalist>",
        "نتیجه: صفت list رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(574,
        "multiple Attribute",
        "در این درس «multiple Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["multiple Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "multiple Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: multiple Attribute -->\n<label>فایل‌ها <input type=\"file\" name=\"files\" multiple accept=\"image/*\"></label>",
        "نتیجه: صفت multiple رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(575,
        "checked Attribute",
        "در این درس «checked Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["checked Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "checked Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: checked Attribute -->\n<label><input type=\"checkbox\" name=\"newsletter\" checked> عضویت در خبرنامه</label>",
        "نتیجه: صفت checked رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(576,
        "selected Attribute",
        "در این درس «selected Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["selected Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "selected Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: selected Attribute -->\n<select name=\"country\"><option value=\"ir\" selected>ایران</option><option value=\"de\">آلمان</option></select>",
        "نتیجه: صفت selected رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(577,
        "accept Attribute",
        "در این درس «accept Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["accept Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "accept Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: accept Attribute -->\n<label>تصویر <input type=\"file\" name=\"photo\" accept=\"image/png,image/webp\"></label>",
        "نتیجه: صفت accept رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(578,
        "capture Attribute",
        "در این درس «capture Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["capture Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "capture Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: capture Attribute -->\n<label>عکس مستقیم <input type=\"file\" name=\"photo\" accept=\"image/*\" capture=\"environment\"></label>",
        "نتیجه: صفت capture رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(579,
        "alt Attribute for Image Inputs",
        "در این درس «alt Attribute for Image Inputs» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["alt Attribute for Image Inputs: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "alt Attribute for Image Inputs: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: alt Attribute for Image Inputs -->\n<input type=\"image\" src=\"submit.png\" alt=\"ثبت سفارش\" width=\"64\" height=\"32\">",
        "نتیجه: ورودی تصویری با منبع، متن جایگزین و ابعاد مناسب نمایش داده می‌شود.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(580,
        "src Attribute for Image Inputs",
        "در این درس «src Attribute for Image Inputs» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["src Attribute for Image Inputs: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "src Attribute for Image Inputs: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: src Attribute for Image Inputs -->\n<input type=\"image\" src=\"submit.png\" alt=\"ثبت سفارش\" width=\"64\" height=\"32\">",
        "نتیجه: ورودی تصویری با منبع، متن جایگزین و ابعاد مناسب نمایش داده می‌شود.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(581,
        "width Attribute",
        "در این درس «width Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["width Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "width Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: width Attribute -->\n<input type=\"image\" src=\"submit.png\" alt=\"ارسال\" width=\"64\" height=\"32\">",
        "نتیجه: صفت width رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(582,
        "height Attribute",
        "در این درس «height Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["height Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "height Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: height Attribute -->\n<input type=\"image\" src=\"submit.png\" alt=\"ارسال\" width=\"64\" height=\"32\">",
        "نتیجه: صفت height رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(583,
        "min Attribute",
        "در این درس «min Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["min Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "min Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: min Attribute -->\n<input type=\"number\" name=\"age\" min=\"18\" max=\"99\">",
        "نتیجه: صفت min رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(584,
        "max Attribute",
        "در این درس «max Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["max Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "max Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: max Attribute -->\n<input type=\"date\" name=\"birth\" max=\"2026-12-31\">",
        "نتیجه: صفت max رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(585,
        "step Attribute",
        "در این درس «step Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["step Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "step Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: step Attribute -->\n<label>تعداد\n  <input type=\"number\" name=\"qty\" min=\"1\" max=\"10\" step=\"2\" value=\"1\">\n</label>",
        "نتیجه: صفت step رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(586,
        "minlength Attribute",
        "در این درس «minlength Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["minlength Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "minlength Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: minlength Attribute -->\n<input type=\"text\" name=\"username\" minlength=\"3\" maxlength=\"20\">",
        "نتیجه: صفت minlength رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(587,
        "maxlength Attribute",
        "در این درس «maxlength Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["maxlength Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "maxlength Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: maxlength Attribute -->\n<input type=\"text\" name=\"bio\" maxlength=\"120\" placeholder=\"حداکثر ۱۲۰ کاراکتر\">",
        "نتیجه: صفت maxlength رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(588,
        "size Attribute",
        "در این درس «size Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["size Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "size Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: size Attribute -->\n<p>size Attribute</p>",
        "نتیجه: مفهوم صفت در یک مثال پایه نمایش داده شد.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(589,
        "pattern Attribute",
        "در این درس «pattern Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["pattern Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "pattern Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: pattern Attribute -->\n<label>کد پستی\n  <input type=\"text\" name=\"postal\" pattern=\"[0-9]{10}\" title=\"ده رقم\">\n</label>",
        "نتیجه: صفت pattern رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(590,
        "dirname Attribute",
        "در این درس «dirname Attribute» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["dirname Attribute: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "dirname Attribute: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: dirname Attribute -->\n<input type=\"text\" name=\"note\" dirname=\"note.dir\">",
        "نتیجه: صفت dirname رفتار ورودی را تنظیم می‌کند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(591,
        "Input Attribute Interactions",
        "در این درس «Input Attribute Interactions» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["Input Attribute Interactions: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "Input Attribute Interactions: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: Input Attribute Interactions -->\n<label>نام کاربری\n  <input type=\"text\" name=\"username\" required minlength=\"3\" maxlength=\"20\" autocomplete=\"username\">\n</label>",
        "نتیجه: چند صفت ورودی با هم برای اعتبارسنجی و تجربهٔ کاربری ترکیب شده‌اند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

    add(592,
        "Input Attribute Best Practices",
        "در این درس «Input Attribute Best Practices» را بررسی می‌کنیم. صفت‌های input رفتار، محدودیت‌ها، مقدار اولیه و تعامل کنترل‌ها را تنظیم می‌کنند.",
        ["Input Attribute Best Practices: name، value، placeholder، required و autocomplete اطلاعات و رفتار پایه را تعیین می‌کنند.", "Input Attribute Best Practices: min، max، step، pattern، minlength و maxlength قواعد اعتبارسنجی می‌سازند.", "کاربرد عملی: ساخت ورودی‌های دقیق برای ایمیل، عدد، فایل، تاریخ و انتخاب چندگانه."],
        "<!-- موضوع: Input Attribute Best Practices -->\n<!-- موضوع: Input Attribute Best Practices -->\n<label>ایمیل\n  <input type=\"email\" name=\"email\" placeholder=\"name@example.com\" required autocomplete=\"email\">\n</label>",
        "نتیجه: صفت‌های ورودی رفتار و اعتبارسنجی را تنظیم کردند.",
        "صفت‌های اعتبارسنجی را با پیام‌های خطای سمت سرور و دسترس‌پذیر ترکیب کنید.",
        "html");

})();
