(function () {
    const add = htmlGroup("26. HTML Form Attributes and Submission");

    add(593,
        "Introduction to Form Attributes",
        "در این درس «Introduction to Form Attributes» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Introduction to Form Attributes: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Introduction to Form Attributes: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: Introduction to Form Attributes -->\n<!-- موضوع: Introduction to Form Attributes -->\n<form action=\"/order\" method=\"post\" enctype=\"multipart/form-data\">\n  <input type=\"file\" name=\"receipt\" accept=\".pdf\">\n  <button type=\"submit\">ثبت سفارش</button>\n  <button type=\"submit\" formaction=\"/draft\" formnovalidate>ذخیرهٔ پیش‌نویس</button>\n</form>",
        "نتیجه: صفت‌های فرم نحوهٔ ارسال داده را مشخص کردند.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(594,
        "accept-charset Attribute",
        "در این درس «accept-charset Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["accept-charset Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "accept-charset Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: accept-charset Attribute -->\n<form action=\"/submit\" method=\"post\" accept-charset=\"UTF-8\"><button>ارسال</button></form>",
        "نتیجه: کدگذاری کاراکترهای ارسالی فرم UTF-8 تعیین شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(595,
        "action Attribute",
        "در این درس «action Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["action Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "action Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: action Attribute -->\n<form action=\"/subscribe\" method=\"post\"><button>عضویت</button></form>",
        "نتیجه: صفت action در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(596,
        "autocomplete Attribute",
        "در این درس «autocomplete Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["autocomplete Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "autocomplete Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: autocomplete Attribute -->\n<form action=\"/profile\" method=\"post\" autocomplete=\"on\"><label>نام <input type=\"text\" name=\"name\" autocomplete=\"name\"></label><button>ذخیره</button></form>",
        "نتیجه: تکمیل خودکار فرم و فیلدها فعال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(597,
        "enctype Attribute",
        "در این درس «enctype Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["enctype Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "enctype Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: enctype Attribute -->\n<form action=\"/upload\" method=\"post\" enctype=\"multipart/form-data\"><input type=\"file\" name=\"file\"><button>ارسال</button></form>",
        "نتیجه: صفت enctype در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(598,
        "method Attribute",
        "در این درس «method Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["method Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "method Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: method Attribute -->\n<form action=\"/login\" method=\"post\"><button>ورود</button></form>",
        "نتیجه: صفت method در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(599,
        "name Attribute",
        "در این درس «name Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["name Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "name Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: name Attribute -->\n<form name=\"order-form\" action=\"/order\" method=\"post\"><button>ثبت سفارش</button></form>",
        "نتیجه: نام فرم برای دسترسی از طریق document.forms تعیین شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(600,
        "novalidate Attribute",
        "در این درس «novalidate Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["novalidate Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "novalidate Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: novalidate Attribute -->\n<form novalidate><button>ارسال</button></form>",
        "نتیجه: صفت novalidate در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(601,
        "rel Attribute",
        "در این درس «rel Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["rel Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "rel Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: rel Attribute -->\n<form action=\"/print\" method=\"post\" rel=\"noopener\"><button>چاپ</button></form>",
        "نتیجه: رابطهٔ فرم با مقصد مشخص شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(602,
        "target Attribute",
        "در این درس «target Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["target Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "target Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: #602 target Attribute -->\n<!-- موضوع: target Attribute -->\n<form action=\"/search\" method=\"get\" target=\"_blank\"><input name=\"q\"><button>جستجو</button></form>",
        "نتیجه: صفت target در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(603,
        "form Attribute",
        "در این درس «form Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["form Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "form Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: #603 form Attribute -->\n<!-- موضوع: form Attribute -->\n<form id=\"order\"><input type=\"text\" name=\"item\" value=\"کتاب\"></form>\n<button type=\"submit\" form=\"order\">ثبت سفارش</button>",
        "نتیجه: دکمه با صفت form به فرم بیرون از خود متصل شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(604,
        "formaction Attribute",
        "در این درس «formaction Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["formaction Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "formaction Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: formaction Attribute -->\n<form action=\"/send\" method=\"post\"><button>ارسال</button><button formaction=\"/draft\" formmethod=\"post\">ذخیرهٔ پیش‌نویس</button></form>",
        "نتیجه: صفت formaction در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(605,
        "formenctype Attribute",
        "در این درس «formenctype Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["formenctype Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "formenctype Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: formenctype Attribute -->\n<form action=\"/upload\" method=\"post\"><button formenctype=\"multipart/form-data\">ارسال فایل</button></form>",
        "نتیجه: صفت formenctype در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(606,
        "formmethod Attribute",
        "در این درس «formmethod Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["formmethod Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "formmethod Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: formmethod Attribute -->\n<form action=\"/save\" method=\"get\"><button formmethod=\"post\">ارسال امن</button></form>",
        "نتیجه: صفت formmethod در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(607,
        "formnovalidate Attribute",
        "در این درس «formnovalidate Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["formnovalidate Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "formnovalidate Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: formnovalidate Attribute -->\n<form action=\"/save\" method=\"post\"><input type=\"email\" name=\"email\"><button formnovalidate>ذخیرهٔ موقت</button></form>",
        "نتیجه: صفت formnovalidate در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(608,
        "formtarget Attribute",
        "در این درس «formtarget Attribute» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["formtarget Attribute: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "formtarget Attribute: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: formtarget Attribute -->\n<form action=\"/print\" method=\"post\"><button formtarget=\"_blank\">چاپ در تب جدید</button></form>",
        "نتیجه: صفت formtarget در این مثال اعمال شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(609,
        "Button Form Attributes",
        "در این درس «Button Form Attributes» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Button Form Attributes: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Button Form Attributes: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: Button Form Attributes -->\n<!-- موضوع: Button Form Attributes -->\n<form action=\"/order\" method=\"post\" enctype=\"multipart/form-data\">\n  <input type=\"file\" name=\"receipt\" accept=\".pdf\">\n  <button type=\"submit\">ثبت سفارش</button>\n  <button type=\"submit\" formaction=\"/draft\" formnovalidate>ذخیرهٔ پیش‌نویس</button>\n</form>",
        "نتیجه: صفت‌های فرم نحوهٔ ارسال داده را مشخص کردند.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(610,
        "Submitting Forms",
        "در این درس «Submitting Forms» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Submitting Forms: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Submitting Forms: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: Submitting Forms -->\n<!-- موضوع: Submitting Forms -->\n<form action=\"/order\" method=\"post\" enctype=\"multipart/form-data\">\n  <input type=\"file\" name=\"receipt\" accept=\".pdf\">\n  <button type=\"submit\">ثبت سفارش</button>\n  <button type=\"submit\" formaction=\"/draft\" formnovalidate>ذخیرهٔ پیش‌نویس</button>\n</form>",
        "نتیجه: صفت‌های فرم نحوهٔ ارسال داده را مشخص کردند.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(611,
        "Form Submission Events",
        "در این درس «Form Submission Events» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Form Submission Events: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Form Submission Events: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: Form Submission Events -->\n<form id=\"contact\"><label>نام <input name=\"name\" required></label><button>ارسال</button></form>\n<script>\n  const form = document.getElementById(\"contact\");\n  form.addEventListener(\"submit\", event => {\n    event.preventDefault();\n    console.log(\"ارسال شد\");\n  });\n</script>",
        "نتیجه: رویداد submit پیش از ارسال فرم اجرا و کنترل شد.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(612,
        "Form Data Serialization",
        "در این درس «Form Data Serialization» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Form Data Serialization: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Form Data Serialization: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "// موضوع: Form Data Serialization\n<form id=\"search\"><label>عبارت <input name=\"q\" value=\"html\"></label></form>\n<script>\n  const form = document.getElementById(\"search\");\n  console.log(new URLSearchParams(new FormData(form)).toString());\n</script>",
        "خروجی کنسول: q=html",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "javascript");

    add(613,
        "FormData Interface",
        "در این درس «FormData Interface» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["FormData Interface: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "FormData Interface: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "// موضوع: FormData Interface\n<form id=\"contact\"><label>ایمیل <input type=\"email\" name=\"email\" value=\"a@example.com\"></label></form>\n<script>\n  const data = new FormData(document.getElementById(\"contact\"));\n  console.log(data.get(\"email\"));\n</script>",
        "خروجی کنسول: a@example.com",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "javascript");

    add(614,
        "Multiple Submit Buttons",
        "در این درس «Multiple Submit Buttons» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Multiple Submit Buttons: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Multiple Submit Buttons: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: Multiple Submit Buttons -->\n<form action=\"/save\" method=\"post\">\n  <label>عنوان <input name=\"title\" value=\"پیش‌نویس\"></label>\n  <button type=\"submit\">انتشار</button>\n  <button type=\"submit\" formaction=\"/draft\">ذخیرهٔ پیش‌نویس</button>\n</form>",
        "نتیجه: هر دکمه می‌تواند با صفت formaction به مقصد متفاوتی ارسال کند.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

    add(615,
        "Form Submission Best Practices",
        "در این درس «Form Submission Best Practices» را بررسی می‌کنیم. صفت‌های form و دکمه‌های ارسال کنترل کامل فرم را در اختیار توسعه‌دهنده قرار می‌دهند.",
        ["Form Submission Best Practices: action، method، enctype، target و novalidate نحوهٔ ارسال فرم را تعیین می‌کنند.", "Form Submission Best Practices: formaction، formmethod، formenctype و formnovalidate رفتار هر دکمه را بازنویسی می‌کنند.", "کاربرد عملی: ارسال فرم به endpointهای مختلف، آپلود فایل و ارسال بدون اعتبارسنجی مرورگر."],
        "<!-- موضوع: Form Submission Best Practices -->\n<!-- موضوع: Form Submission Best Practices -->\n<form action=\"/order\" method=\"post\" enctype=\"multipart/form-data\">\n  <input type=\"file\" name=\"receipt\" accept=\".pdf\">\n  <button type=\"submit\">ثبت سفارش</button>\n  <button type=\"submit\" formaction=\"/draft\" formnovalidate>ذخیرهٔ پیش‌نویس</button>\n</form>",
        "نتیجه: صفت‌های فرم نحوهٔ ارسال داده را مشخص کردند.",
        "برای فرم‌های حساس از POST استفاده کنید و رفتار دکمه‌ها را با HTML واضح نگه دارید.",
        "html");

})();
