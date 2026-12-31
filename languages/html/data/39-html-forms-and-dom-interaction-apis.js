(function () {
    const add = htmlGroup("39. HTML Forms and DOM Interaction APIs");

    add(899,
        "HTMLFormElement",
        "در این درس «HTMLFormElement» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLFormElement: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLFormElement: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLFormElement\nconst form = document.getElementById(\"signup\");\nconsole.log(form.elements.length, form.action, form.method);",
        "نتیجه: عناصر، مقصد و روش ارسال فرم از HTMLFormElement خوانده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(900,
        "HTMLInputElement",
        "در این درس «HTMLInputElement» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLInputElement: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLInputElement: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLInputElement\nconst input = document.getElementById(\"email\");\nconsole.log(input.value, input.type, input.required);",
        "نتیجه: مقدار، نوع و الزامی بودن ورودی از HTMLInputElement خوانده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(901,
        "HTMLButtonElement",
        "در این درس «HTMLButtonElement» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLButtonElement: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLButtonElement: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLButtonElement\nconst btn = document.getElementById(\"save\");\nconsole.log(btn.type, btn.disabled);\nbtn.disabled = true;",
        "نتیجه: نوع و وضعیت دکمه خوانده و دکمه غیرفعال شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(902,
        "HTMLSelectElement",
        "در این درس «HTMLSelectElement» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLSelectElement: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLSelectElement: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLSelectElement\nconst select = document.getElementById(\"city\");\nconsole.log(select.value, select.selectedIndex);",
        "نتیجه: مقدار انتخاب‌شده و شاخص آن از HTMLSelectElement خوانده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(903,
        "HTMLTextAreaElement",
        "در این درس «HTMLTextAreaElement» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLTextAreaElement: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLTextAreaElement: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLTextAreaElement\nconst area = document.getElementById(\"bio\");\narea.value = \"سلام\";\nconsole.log(area.value.length);",
        "خروجی: 4 — طول متن ناحیهٔ متنی.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(904,
        "HTMLFieldSetElement",
        "در این درس «HTMLFieldSetElement» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLFieldSetElement: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLFieldSetElement: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLFieldSetElement\nconst fs = document.getElementById(\"contact\");\nconsole.log(fs.elements.length, fs.disabled);",
        "نتیجه: کنترل‌های داخل fieldset و وضعیت آن خوانده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(905,
        "HTMLFormControlsCollection",
        "در این درس «HTMLFormControlsCollection» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["HTMLFormControlsCollection: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "HTMLFormControlsCollection: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: HTMLFormControlsCollection\nconst form = document.getElementById(\"signup\");\nconst controls = form.elements;\nconsole.log(controls.namedItem(\"email\").value);",
        "نتیجه: کنترل نام‌دار از مجموعهٔ کنترل‌های فرم خوانده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(906,
        "FormData Interface",
        "در این درس «FormData Interface» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["FormData Interface: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "FormData Interface: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: FormData Interface\nconst form = document.getElementById(\"profile\");\nconst data = new FormData(form);\ndata.append(\"role\", \"editor\");\nconsole.log(data.get(\"name\"));",
        "نتیجه: داده‌های فرم از طریق FormData خوانده و ویرایش شدند.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(907,
        "ValidityState Interface",
        "در این درس «ValidityState Interface» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["ValidityState Interface: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "ValidityState Interface: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: ValidityState Interface\nconst input = document.getElementById(\"email\");\nconsole.log(input.validity.valid, input.validity.typeMismatch);",
        "نتیجه: وضعیت اعتبار ورودی ایمیل از ValidityState خوانده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(908,
        "Constraint Validation API",
        "در این درس «Constraint Validation API» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Constraint Validation API: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Constraint Validation API: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Constraint Validation API\nconst input = document.getElementById(\"email\");\nif (!input.checkValidity()) {\n  console.log(input.validationMessage);\n}",
        "نتیجه: API اعتبارسنجی محدودیت‌ها را در جاوااسکریپت بررسی می‌کند.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(909,
        "checkValidity()",
        "در این درس «checkValidity()» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["checkValidity(): HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "checkValidity(): FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: checkValidity()\nconst form = document.getElementById(\"signup\");\nconsole.log(form.checkValidity());",
        "خروجی: true یا false بر اساس اعتبار فیلدها.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(910,
        "reportValidity()",
        "در این درس «reportValidity()» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["reportValidity(): HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "reportValidity(): FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: reportValidity()\nconst form = document.getElementById(\"signup\");\nform.reportValidity();",
        "نتیجه: مرورگر خطاهای اعتبارسنجی را به کاربر نشان می‌دهد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(911,
        "setCustomValidity()",
        "در این درس «setCustomValidity()» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["setCustomValidity(): HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "setCustomValidity(): FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: setCustomValidity()\nconst input = document.getElementById(\"code\");\ninput.setCustomValidity(\"کد واردشده معتبر نیست\");\nconsole.log(input.validationMessage);",
        "خروجی: کد واردشده معتبر نیست.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(912,
        "Form Reset Events",
        "در این درس «Form Reset Events» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Form Reset Events: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Form Reset Events: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Form Reset Events\nconst form = document.getElementById(\"profile\");\nform.addEventListener(\"reset\", () => console.log(\"فرم بازنشانی شد\"));",
        "نتیجه: رویداد reset هنگام بازنشانی فرم اجرا می‌شود.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(913,
        "Form Submission Events",
        "در این درس «Form Submission Events» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Form Submission Events: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Form Submission Events: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Form Submission Events\nconst form = document.getElementById(\"signup\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  console.log(\"ارسال فرم\" );\n});",
        "نتیجه: رویداد submit پیش از ارسال کنترل شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(914,
        "Input Events",
        "در این درس «Input Events» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Input Events: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Input Events: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Input Events\nconst input = document.getElementById(\"name\");\ninput.addEventListener(\"input\", event => console.log(event.target.value));",
        "نتیجه: با هر تغییر مقدار ورودی، مقدار تازه در کنسول چاپ می‌شود.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(915,
        "Change Events",
        "در این درس «Change Events» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Change Events: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Change Events: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Change Events\nconst select = document.getElementById(\"city\");\nselect.addEventListener(\"change\", event => console.log(event.target.value));",
        "نتیجه: با تغییر انتخاب، مقدار جدید خوانده می‌شود.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(916,
        "Submit Events",
        "در این درس «Submit Events» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Submit Events: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Submit Events: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Submit Events\nconst form = document.getElementById(\"signup\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  console.log(\"ارسال فرم\" );\n});",
        "نتیجه: رویداد submit پیش از ارسال کنترل شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(917,
        "Reset Events",
        "در این درس «Reset Events» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Reset Events: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Reset Events: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Reset Events\nconst form = document.getElementById(\"profile\");\nform.addEventListener(\"reset\", () => console.log(\"فرم بازنشانی شد\"));",
        "نتیجه: رویداد reset هنگام بازنشانی فرم اجرا می‌شود.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(918,
        "Input Value APIs",
        "در این درس «Input Value APIs» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Input Value APIs: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Input Value APIs: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Input Value APIs\nconst input = document.getElementById(\"name\");\ninput.value = \"سارا\";\nconsole.log(input.value);",
        "خروجی: سارا — مقدار ورودی خوانده و تغییر داده شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(919,
        "Form Control State",
        "در این درس «Form Control State» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Form Control State: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Form Control State: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Form Control State\nconst form = document.getElementById(\"profile\");\nfor (const control of form.elements) {\n  console.log(control.name, control.value, control.disabled);\n}",
        "نتیجه: نام، مقدار و وضعیت غیرفعال بودن همهٔ کنترل‌ها بررسی شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

    add(920,
        "Form DOM Best Practices",
        "در این درس «Form DOM Best Practices» را بررسی می‌کنیم. APIهای فرم و DOM امکان خواندن، اعتبارسنجی و کنترل برنامه‌ای کنترل‌های فرم را فراهم می‌کنند.",
        ["Form DOM Best Practices: HTMLFormElement و کنترل‌ها با value، validity و متدهای فرم مدیریت می‌شوند.", "Form DOM Best Practices: FormData، رویدادهای input/change/submit و Constraint Validation API تعامل را کامل می‌کنند.", "کاربرد عملی: ساخت فرم‌های پویا، ارسال AJAX و نمایش خطاهای سفارشی."],
        "// موضوع: Form DOM Best Practices\nconst form = document.getElementById(\"signup\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  if (!form.checkValidity()) {\n    form.reportValidity();\n    return;\n  }\n  console.log(new FormData(form).get(\"email\"));\n});",
        "نتیجه: اعتبارسنجی و خواندن داده پیش از ارسال امن انجام شد.",
        "برای دادهٔ حساس از FormData و درخواست امن استفاده کنید و اعتبارسنجی سرور را حفظ کنید.",
        "javascript");

})();
