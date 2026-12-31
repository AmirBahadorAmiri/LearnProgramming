(function () {
    const add = htmlGroup("27. HTML Form Validation");

    add(616,
        "Introduction to Form Validation",
        "در این درس «Introduction to Form Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Introduction to Form Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Introduction to Form Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: Introduction to Form Validation -->\n<!-- موضوع: Introduction to Form Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: اعتبارسنجی فرم دادهٔ نامعتبر را پیش از ارسال متوقف می‌کند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(617,
        "Browser-Based Validation",
        "در این درس «Browser-Based Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Browser-Based Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Browser-Based Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: Browser-Based Validation -->\n<!-- موضوع: Browser-Based Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: اعتبارسنجی فرم دادهٔ نامعتبر را پیش از ارسال متوقف می‌کند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(618,
        "Constraint Validation API",
        "در این درس «Constraint Validation API» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Constraint Validation API: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Constraint Validation API: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: Constraint Validation API\n<form id=\"f\"><input id=\"age\" type=\"number\" min=\"18\" max=\"99\" required value=\"12\"></form>\n<script>\n  const input = document.getElementById(\"age\");\n  console.log(input.validity.valid, input.validity.rangeUnderflow);\n</script>",
        "خروجی: false true — مقدار کمتر از حداقل مجاز است.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(619,
        "required Validation",
        "در این درس «required Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["required Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "required Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: required Validation -->\n<!-- موضوع: required Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: محدودیت‌های اعتبارسنجی ورودی به‌صورت بومی اعمال شدند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(620,
        "type Validation",
        "در این درس «type Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["type Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "type Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: type Validation -->\n<!-- موضوع: type Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: اعتبارسنجی فرم دادهٔ نامعتبر را پیش از ارسال متوقف می‌کند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(621,
        "pattern Validation",
        "در این درس «pattern Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["pattern Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "pattern Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: pattern Validation -->\n<!-- موضوع: pattern Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: محدودیت‌های اعتبارسنجی ورودی به‌صورت بومی اعمال شدند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(622,
        "min and max Validation",
        "در این درس «min and max Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["min and max Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "min and max Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: min and max Validation -->\n<!-- موضوع: min and max Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: محدودیت‌های اعتبارسنجی ورودی به‌صورت بومی اعمال شدند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(623,
        "step Validation",
        "در این درس «step Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["step Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "step Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: step Validation -->\n<!-- موضوع: step Validation -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: محدودیت‌های اعتبارسنجی ورودی به‌صورت بومی اعمال شدند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(624,
        "minlength and maxlength",
        "در این درس «minlength and maxlength» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["minlength and maxlength: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "minlength and maxlength: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: minlength and maxlength -->\n<!-- موضوع: minlength and maxlength -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: محدودیت‌های اعتبارسنجی ورودی به‌صورت بومی اعمال شدند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(625,
        "Validity States",
        "در این درس «Validity States» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Validity States: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Validity States: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: Validity States\n<form id=\"f\"><input id=\"age\" type=\"number\" min=\"18\" max=\"99\" required value=\"12\"></form>\n<script>\n  const input = document.getElementById(\"age\");\n  console.log(input.validity.valid, input.validity.rangeUnderflow);\n</script>",
        "خروجی: false true — مقدار کمتر از حداقل مجاز است.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(626,
        "validity Property",
        "در این درس «validity Property» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity Property: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity Property: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity Property\n<form id=\"f\"><input id=\"age\" type=\"number\" min=\"18\" max=\"99\" required value=\"12\"></form>\n<script>\n  const input = document.getElementById(\"age\");\n  console.log(input.validity.valid, input.validity.rangeUnderflow);\n</script>",
        "خروجی: false true — مقدار کمتر از حداقل مجاز است.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(627,
        "validity.valid",
        "در این درس «validity.valid» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.valid: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.valid: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.valid\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.valid);\n</script>",
        "خروجی: وضعیت valid برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(628,
        "validity.valueMissing",
        "در این درس «validity.valueMissing» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.valueMissing: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.valueMissing: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.valueMissing\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.valueMissing);\n</script>",
        "خروجی: وضعیت valueMissing برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(629,
        "validity.typeMismatch",
        "در این درس «validity.typeMismatch» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.typeMismatch: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.typeMismatch: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.typeMismatch\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.typeMismatch);\n</script>",
        "خروجی: وضعیت typeMismatch برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(630,
        "validity.patternMismatch",
        "در این درس «validity.patternMismatch» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.patternMismatch: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.patternMismatch: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.patternMismatch\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.patternMismatch);\n</script>",
        "خروجی: وضعیت patternMismatch برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(631,
        "validity.rangeUnderflow",
        "در این درس «validity.rangeUnderflow» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.rangeUnderflow: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.rangeUnderflow: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.rangeUnderflow\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.rangeUnderflow);\n</script>",
        "خروجی: وضعیت rangeUnderflow برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(632,
        "validity.rangeOverflow",
        "در این درس «validity.rangeOverflow» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.rangeOverflow: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.rangeOverflow: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.rangeOverflow\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.rangeOverflow);\n</script>",
        "خروجی: وضعیت rangeOverflow برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(633,
        "validity.stepMismatch",
        "در این درس «validity.stepMismatch» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.stepMismatch: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.stepMismatch: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.stepMismatch\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.stepMismatch);\n</script>",
        "خروجی: وضعیت stepMismatch برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(634,
        "validity.tooLong",
        "در این درس «validity.tooLong» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.tooLong: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.tooLong: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.tooLong\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.tooLong);\n</script>",
        "خروجی: وضعیت tooLong برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(635,
        "validity.tooShort",
        "در این درس «validity.tooShort» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.tooShort: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.tooShort: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.tooShort\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.tooShort);\n</script>",
        "خروجی: وضعیت tooShort برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(636,
        "validity.customError",
        "در این درس «validity.customError» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["validity.customError: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "validity.customError: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: validity.customError\n<form id=\"f\"><input id=\"email\" type=\"email\" name=\"email\" required value=\"bad\"></form>\n<script>\n  const input = document.getElementById(\"email\");\n  console.log(input.validity.customError);\n</script>",
        "خروجی: وضعیت customError برای ورودی نامعتبر در کنسول بررسی می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(637,
        "checkValidity()",
        "در این درس «checkValidity()» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["checkValidity(): مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "checkValidity(): Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: checkValidity()\n<form id=\"f\"><input type=\"email\" name=\"email\" required></form>\n<script>\n  const ok = document.getElementById(\"f\").checkValidity();\n  console.log(ok);\n</script>",
        "خروجی: false تا زمانی که ایمیل معتبر وارد شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(638,
        "reportValidity()",
        "در این درس «reportValidity()» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["reportValidity(): مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "reportValidity(): Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: reportValidity()\n<form id=\"f\"><input type=\"email\" name=\"email\" required></form>\n<script>\n  document.getElementById(\"f\").reportValidity();\n</script>",
        "نتیجه: مرورگر نخستین خطای اعتبارسنجی را به کاربر نشان می‌دهد.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(639,
        "setCustomValidity()",
        "در این درس «setCustomValidity()» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["setCustomValidity(): مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "setCustomValidity(): Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "// موضوع: setCustomValidity()\n<input id=\"code\" type=\"text\" placeholder=\"کد تخفیف\">\n<script>\n  const input = document.getElementById(\"code\");\n  input.setCustomValidity(\"این کد معتبر نیست\");\n  console.log(input.validationMessage);\n</script>",
        "خروجی: پیام خطای سفارشی این کد معتبر نیست",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "javascript");

    add(640,
        "novalidate",
        "در این درس «novalidate» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["novalidate: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "novalidate: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: novalidate -->\n<form novalidate><button>ارسال</button></form>",
        "نتیجه: صفت novalidate در این مثال اعمال شد.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(641,
        "Server-Side Validation",
        "در این درس «Server-Side Validation» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Server-Side Validation: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Server-Side Validation: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: Server-Side Validation -->\n<form action=\"/register\" method=\"post\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button>ثبت‌نام</button>\n</form>\n<!-- اعتبارسنجی نهایی باید در سرور نیز انجام شود -->",
        "نتیجه: اعتبارسنجی کلاینتی تجربه را بهتر می‌کند، اما اعتبارسنجی سرور الزامی است.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(642,
        "Client-Side Validation Limitations",
        "در این درس «Client-Side Validation Limitations» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Client-Side Validation Limitations: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Client-Side Validation Limitations: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: Client-Side Validation Limitations -->\n<form action=\"/register\" method=\"post\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button>ثبت‌نام</button>\n</form>\n<!-- اعتبارسنجی نهایی باید در سرور نیز انجام شود -->",
        "نتیجه: اعتبارسنجی کلاینتی تجربه را بهتر می‌کند، اما اعتبارسنجی سرور الزامی است.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(643,
        "Accessible Validation Messages",
        "در این درس «Accessible Validation Messages» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Accessible Validation Messages: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Accessible Validation Messages: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: Accessible Validation Messages -->\n<label for=\"email\">ایمیل</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"err\" aria-invalid=\"true\">\n<p id=\"err\" role=\"alert\">ایمیل معتبر نیست.</p>",
        "نتیجه: خطای اعتبارسنجی با aria-invalid و پیام قابل خواندن اعلام می‌شود.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

    add(644,
        "Form Validation Best Practices",
        "در این درس «Form Validation Best Practices» را بررسی می‌کنیم. اعتبارسنجی فرم داده‌های نامعتبر را پیش از ارسال شناسایی می‌کند.",
        ["Form Validation Best Practices: مرورگر با required، type، pattern، min/max و طول، اعتبارسنجی پایه را انجام می‌دهد.", "Form Validation Best Practices: Constraint Validation API و صفت‌های validity وضعیت اعتبار را دقیق گزارش می‌کنند.", "کاربرد عملی: نمایش خطای فوری، جلوگیری از ارسال نامعتبر و افزایش اطمینان کاربر."],
        "<!-- موضوع: Form Validation Best Practices -->\n<!-- موضوع: Form Validation Best Practices -->\n<form id=\"signup\">\n  <label>ایمیل <input type=\"email\" name=\"email\" required></label>\n  <button type=\"submit\">ثبت‌نام</button>\n</form>\n<script>\n  const form = document.getElementById(\"signup\");\n  form.addEventListener(\"submit\", event => {\n    if (!form.checkValidity()) {\n      event.preventDefault();\n      form.reportValidity();\n    }\n  });\n</script>",
        "نتیجه: اعتبارسنجی فرم دادهٔ نامعتبر را پیش از ارسال متوقف می‌کند.",
        "اعتبارسنجی سمت کلاینت را هرگز جایگزین اعتبارسنجی امن سمت سرور نکنید.",
        "html");

})();
