(function () {
    const add = htmlGroup("23. HTML Form Elements");

    add(517,
        "Form Elements Overview",
        "در این درس «Form Elements Overview» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Form Elements Overview: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Form Elements Overview: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Form Elements Overview -->\n<!-- موضوع: Form Elements Overview -->\n<form action=\"/profile\" method=\"post\">\n  <fieldset>\n    <legend>اطلاعات کاربر</legend>\n    <label>نام <input type=\"text\" name=\"name\"></label>\n    <label>شهر <select name=\"city\"><option>تهران</option><option>شیراز</option></select></label>\n    <label>توضیح <textarea name=\"bio\"></textarea></label>\n  </fieldset>\n  <button type=\"submit\">ذخیره</button>\n</form>",
        "نتیجه: کنترل‌های فرم با برچسب و گروه‌بندی درست نمایش داده شدند.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(518,
        "<input> Element",
        "در این درس «<input> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<input> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<input> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <input> Element -->\n<label>ایمیل <input type=\"email\" name=\"email\" required></label>",
        "نتیجه: عنصر input در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(519,
        "<label> Element",
        "در این درس «<label> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<label> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<label> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <label> Element -->\n<label for=\"email\">ایمیل</label>\n<input id=\"email\" type=\"email\" name=\"email\">",
        "نتیجه: عنصر label در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(520,
        "<textarea> Element",
        "در این درس «<textarea> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<textarea> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<textarea> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <textarea> Element -->\n<label>پیام\n  <textarea name=\"message\" rows=\"4\" maxlength=\"300\"></textarea>\n</label>",
        "نتیجه: عنصر textarea در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(521,
        "<select> Element",
        "در این درس «<select> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<select> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<select> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <select> Element -->\n<label>شهر\n  <select name=\"city\"><option value=\"tehran\">تهران</option><option value=\"shiraz\">شیراز</option></select>\n</label>",
        "نتیجه: عنصر select در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(522,
        "<option> Element",
        "در این درس «<option> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<option> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<option> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <option> Element -->\n<select name=\"size\"><option value=\"s\">کوچک</option><option value=\"m\" selected>متوسط</option></select>",
        "نتیجه: عنصر option در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(523,
        "<optgroup> Element",
        "در این درس «<optgroup> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<optgroup> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<optgroup> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <optgroup> Element -->\n<select name=\"food\"><optgroup label=\"میوه\"><option>سیب</option><option>موز</option></optgroup></select>",
        "نتیجه: عنصر optgroup در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(524,
        "<button> Element",
        "در این درس «<button> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<button> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<button> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <button> Element -->\n<button type=\"button\">ذخیره</button>",
        "نتیجه: عنصر button در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(525,
        "<fieldset> Element",
        "در این درس «<fieldset> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<fieldset> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<fieldset> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <fieldset> Element -->\n<fieldset><legend>اطلاعات تماس</legend><label>ایمیل <input type=\"email\" name=\"email\"></label></fieldset>",
        "نتیجه: عنصر fieldset در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(526,
        "<legend> Element",
        "در این درس «<legend> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<legend> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<legend> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <legend> Element -->\n<fieldset><legend>نشانی</legend><input type=\"text\" name=\"address\"></fieldset>",
        "نتیجه: عنصر legend در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(527,
        "<datalist> Element",
        "در این درس «<datalist> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<datalist> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<datalist> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <datalist> Element -->\n<input type=\"text\" name=\"city\" list=\"cities\">\n<datalist id=\"cities\"><option value=\"تهران\"><option value=\"اصفهان\"></datalist>",
        "نتیجه: عنصر datalist در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(528,
        "<output> Element",
        "در این درس «<output> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<output> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<output> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <output> Element -->\n<form oninput=\"total.value = Number(a.value) + Number(b.value)\"><input id=\"a\" type=\"number\" value=\"2\"> + <input id=\"b\" type=\"number\" value=\"3\"> = <output name=\"total\">5</output></form>",
        "نتیجه: عنصر output در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(529,
        "<meter> Element",
        "در این درس «<meter> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<meter> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<meter> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <meter> Element -->\n<label>فضای دیسک <meter value=\"0.7\" min=\"0\" max=\"1\" low=\"0.3\" high=\"0.8\">۷۰٪</meter></label>",
        "نتیجه: عنصر meter در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(530,
        "<progress> Element",
        "در این درس «<progress> Element» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["<progress> Element: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "<progress> Element: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: <progress> Element -->\n<label>بارگذاری <progress value=\"60\" max=\"100\">۶۰٪</progress></label>",
        "نتیجه: عنصر progress در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(531,
        "Form Control Grouping",
        "در این درس «Form Control Grouping» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Form Control Grouping: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Form Control Grouping: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Form Control Grouping -->\n<fieldset><legend>اطلاعات تماس</legend><label>ایمیل <input type=\"email\" name=\"email\"></label></fieldset>",
        "نتیجه: عنصر fieldset در یک مثال کاربردی نمایش داده شد.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(532,
        "Label Association",
        "در این درس «Label Association» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Label Association: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Label Association: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Label Association -->\n<label for=\"email\">ایمیل</label>\n<input id=\"email\" type=\"email\" name=\"email\" aria-describedby=\"email-help\">\n<p id=\"email-help\">نشانی ایمیل معتبر وارد کنید.</p>",
        "نتیجه: برچسب و راهنمای فرم به کنترل متصل شده‌اند.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(533,
        "Explicit Labels",
        "در این درس «Explicit Labels» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Explicit Labels: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Explicit Labels: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Explicit Labels -->\n<label for=\"email\">ایمیل</label>\n<input id=\"email\" type=\"email\" name=\"email\">",
        "نتیجه: صفت for در label به id کنترل اشاره می‌کند.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(534,
        "Implicit Labels",
        "در این درس «Implicit Labels» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Implicit Labels: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Implicit Labels: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Implicit Labels -->\n<label>ایمیل\n  <input type=\"email\" name=\"email\">\n</label>",
        "نتیجه: کنترل داخل label قرار گرفته و برچسب به‌صورت ضمنی متصل است.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(535,
        "Form Instructions",
        "در این درس «Form Instructions» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Form Instructions: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Form Instructions: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Form Instructions -->\n<label for=\"email\">ایمیل</label>\n<input id=\"email\" type=\"email\" name=\"email\" aria-describedby=\"email-help\">\n<p id=\"email-help\">نشانی ایمیل معتبر وارد کنید.</p>",
        "نتیجه: برچسب و راهنمای فرم به کنترل متصل شده‌اند.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

    add(536,
        "Form Element Best Practices",
        "در این درس «Form Element Best Practices» را بررسی می‌کنیم. عناصر فرم انواع ورودی و کنترل‌های تعاملی را در اختیار کاربر قرار می‌دهند.",
        ["Form Element Best Practices: input، textarea، select، option، button و label پرکاربردترین کنترل‌ها هستند.", "Form Element Best Practices: fieldset، legend، datalist، output، meter و progress گروه‌بندی و نمایش اطلاعات را ممکن می‌کنند.", "کاربرد عملی: طراحی فرم‌های کامل، قابل دسترس و قابل اعتبارسنجی."],
        "<!-- موضوع: Form Element Best Practices -->\n<!-- موضوع: Form Element Best Practices -->\n<form action=\"/profile\" method=\"post\">\n  <fieldset>\n    <legend>اطلاعات کاربر</legend>\n    <label>نام <input type=\"text\" name=\"name\"></label>\n    <label>شهر <select name=\"city\"><option>تهران</option><option>شیراز</option></select></label>\n    <label>توضیح <textarea name=\"bio\"></textarea></label>\n  </fieldset>\n  <button type=\"submit\">ذخیره</button>\n</form>",
        "نتیجه: کنترل‌های فرم با برچسب و گروه‌بندی درست نمایش داده شدند.",
        "هر کنترل را با label مرتبط کنید و کنترل‌ها را در groups معنایی قرار دهید.",
        "html");

})();
