COURSE_LESSONS.push(
    {
        id: 'html-forms',
        num: '51',
        title: 'HTML Forms',
        group: 'HTML Forms',
        summary: 'فرم‌ها راه اصلی دریافت داده از کاربر در وب هستند و برای ورود، ثبت‌نام، جستجو، نظرسنجی و پرداخت استفاده می‌شوند. فرم از ظرف form و کنترل‌های ورودی تشکیل می‌شود.',
        points: [
            'عنصر form ظرف کنترل‌هاست و صفت‌های action و method مقصد و روش ارسال را تعیین می‌کنند.',
            'هر کنترل ورودی باید label مرتبط داشته باشد تا دسترس‌پذیر و قابل کلیک باشد.',
            'fieldset گروهی از فیلدها را با legend عنوان‌دار می‌کند.',
            'دکمه submit داده‌ها را ارسال و دکمه reset فرم را پاک می‌کند.'
        ],
        code: {
            caption: 'فرم تماس ساده',
            lang: 'html',
            source: `<form action="/contact" method="post">
    <fieldset>
        <legend>فرم تماس</legend>

        <label for="name">نام:</label>
        <input id="name" name="name" type="text" required>

        <label for="email">ایمیل:</label>
        <input id="email" name="email" type="email" required>

        <label for="message">پیام:</label>
        <textarea id="message" name="message" rows="4"></textarea>

        <button type="submit">ارسال</button>
        <button type="reset">پاک کردن</button>
    </fieldset>
</form>`
        }
    },
    {
        id: 'html-form-attributes',
        num: '52',
        title: 'HTML Form Attributes',
        group: 'HTML Forms',
        summary: 'صفت‌های form رفتار ارسال داده‌ها را کنترل می‌کنند: مقصد ارسال، روش HTTP، نحوه کدگذاری داده و اعتبارسنجی مرورگر.',
        points: [
            'action آدرس مقصد ارسال و method روش ارسال است؛ GET داده‌ها را در URL قرار می‌دهد و POST آن‌ها را در بدنه درخواست می‌فرستد.',
            'GET برای جستجو و داده‌های غیرحساس و POST برای ثبت، ورود و داده‌های حساس مناسب است؛ POST به‌تنهایی رمزنگاری ایجاد نمی‌کند و باید از HTTPS استفاده شود.',
            'target تعیین می‌کند پاسخ در کجا باز شود: _self، _blank یا نام یک iframe.',
            'novalidate اعتبارسنجی خودکار مرورگر را غیرفعال می‌کند و autocomplete پیشنهاد تکمیل خودکار را کنترل می‌کند.',
            'enctype نوع کدگذاری بدنه را تعیین می‌کند؛ برای آپلود فایل باید multipart/form-data باشد.'
        ],
        table: {
            headers: ['صفت', 'مقدار رایج', 'نقش'],
            rows: [
                ['action', 'آدرس سرور', 'مقصد ارسال فرم'],
                ['method', 'get / post', 'روش ارسال داده'],
                ['target', '_self / _blank', 'محل نمایش پاسخ'],
                ['enctype', 'multipart/form-data', 'کدگذاری برای آپلود فایل'],
                ['autocomplete', 'on / off', 'تکمیل خودکار فیلدها'],
                ['novalidate', 'بدون مقدار', 'غیرفعال‌کردن اعتبارسنجی مرورگر']
            ]
        },
        code: {
            caption: 'فرم آپلود فایل با POST',
            lang: 'html',
            source: `<form action="/upload" method="post" enctype="multipart/form-data">
    <label for="title">عنوان:</label>
    <input id="title" name="title" type="text" autocomplete="off">

    <label for="file">فایل:</label>
    <input id="file" name="file" type="file" accept="image/*">

    <button type="submit">بارگذاری</button>
</form>`
        }
    },
    {
        id: 'html-form-elements',
        num: '53',
        title: 'HTML Form Elements',
        group: 'HTML Forms',
        summary: 'عناصر فرم شامل کنترل‌های مختلفی برای ورود متن، انتخاب گزینه، آپلود فایل و ارسال هستند. انتخاب عنصر مناسب به نوع داده و تجربه کاربری بهتر کمک می‌کند.',
        points: [
            'input برای ورودی‌های تک‌خطی و انواع مختلف داده، textarea برای متن چندخطی و select/option برای لیست کشویی است؛ optgroup گزینه‌های select را گروه‌بندی می‌کند.',
            'datalist لیست پیشنهادی برای input فراهم می‌کند و کاربر می‌تواند مقدار دلخواه هم وارد کند.',
            'output نتیجه محاسبه را نمایش می‌دهد و button دکمه تعاملی است.',
            'fieldset/legend گروه‌بندی معنایی و label اتصال عنوان به کنترل را فراهم می‌کنند.'
        ],
        table: {
            headers: ['عنصر', 'کاربرد'],
            rows: [
                ['<input>', 'کنترل ورودی تک‌خطی با انواع مختلف'],
                ['<textarea>', 'متن چندخطی'],
                ['<select>', 'لیست کشویی گزینه‌ها'],
                ['<optgroup>', 'گروه‌بندی گزینه‌های select'],
                ['<datalist>', 'پیشنهاد خودکار برای input'],
                ['<button>', 'دکمه ارسال، بازنشانی یا اقدام'],
                ['<output>', 'نمایش نتیجه محاسبه'],
                ['<fieldset>', 'گروه‌بندی فیلدها'],
                ['<label>', 'عنوان و اتصال به کنترل']
            ]
        },
        code: {
            caption: 'عناصر مختلف فرم',
            lang: 'html',
            source: `<form action="/profile" method="post">
    <label for="bio">بیوگرافی کوتاه:</label>
    <textarea id="bio" name="bio" rows="3" cols="30"></textarea>

    <label for="city">شهر:</label>
    <select id="city" name="city">
        <option value="">-- انتخاب کنید --</option>
        <optgroup label="ایران">
            <option value="tehran">تهران</option>
            <option value="shiraz">شیراز</option>
        </optgroup>
    </select>

    <label for="framework">فریم‌ورک محبوب:</label>
    <input id="framework" list="frameworks" name="framework">
    <datalist id="frameworks">
        <option value="React"></option>
        <option value="Vue"></option>
        <option value="Svelte"></option>
    </datalist>

    <button type="submit">ثبت</button>
</form>`
        }
    },
    {
        id: 'html-input-types',
        num: '54',
        title: 'HTML Input Types',
        group: 'HTML Forms',
        summary: 'صفت type در عنصر input نوع داده مورد انتظار را مشخص می‌کند. مرورگر بر اساس نوع، کنترل مناسب را نمایش می‌دهد و اعتبارسنجی اولیه و کیبورد موبایل مناسب را فعال می‌کند.',
        points: [
            'انواع متنی: text، password، email، tel، url و search؛ email و url اعتبارسنجی ساده دارند.',
            'انواع عددی و زمانی: number، range، date، time، datetime-local، month و week.',
            'انتخابی: checkbox برای چند گزینه و radio برای انتخاب یکی از چند گزینه با name مشترک؛ select و datalist عناصر جداگانه‌ای برای انتخاب هستند.',
            'سایر انواع: color، file، hidden، image و دکمه‌های submit/reset/button؛ برای امنیت هرگز به hidden به‌عنوان ذخیره امن اعتماد نکنید.'
        ],
        table: {
            headers: ['type', 'نمایش / کاربرد'],
            rows: [
                ['text', 'ورودی تک‌خطی عمومی'],
                ['password', 'متن مخفی برای رمز'],
                ['email / url', 'اعتبارسنجی قالب آدرس'],
                ['search / tel', 'جستجو و شماره تلفن با کیبورد مناسب موبایل'],
                ['number / range', 'عدد یا اسلایدر بازه‌ای'],
                ['date / time', 'انتخاب تاریخ و ساعت'],
                ['datetime-local / month / week', 'انتخاب تاریخ محلی، ماه یا هفته'],
                ['checkbox / radio', 'انتخاب چندگانه یا یگانه'],
                ['file', 'انتخاب فایل'],
                ['color', 'انتخاب رنگ'],
                ['hidden', 'داده غیرقابل نمایش'],
                ['submit / reset / button', 'دکمه‌های ارسال، بازنشانی و اقدام']
            ]
        },
        code: {
            caption: 'انواع ورودی',
            lang: 'html',
            source: `<label>ایمیل: <input type="email" name="email"></label>
<label>سن: <input type="number" name="age" min="10" max="100"></label>
<label>تاریخ تولد: <input type="date" name="birthday"></label>
<label>رنگ دلخواه: <input type="color" name="favColor"></label>
<label>رزومه: <input type="file" name="resume" accept=".pdf"></label>
<label>میزان رضایت: <input type="range" name="rate" min="1" max="5"></label>

<fieldset>
<legend>جنسیت</legend>
<label><input type="radio" name="gender" value="f"> زن</label>
<label><input type="radio" name="gender" value="m"> مرد</label>
</fieldset>

<label><input type="checkbox" name="newsletter"> عضویت در خبرنامه</label>`
        }
    },
    {
        id: 'html-input-attributes',
        num: '55',
        title: 'HTML Input Attributes',
        group: 'HTML Forms',
        summary: 'صفت‌های ورودی رفتار و محدودیت‌های هر کنترل را تعیین می‌کنند؛ از مقدار اولیه و راهنما تا محدودیت طول و الگو و اعتبارسنجی.',
        points: [
            'value مقدار اولیه و placeholder راهنمای داخل فیلد و readonly فقط‌خواندنی است.',
            'disabled کنترل را غیرفعال می‌کند و مقدار آن ارسال نمی‌شود؛ checked و selected انتخاب اولیه checkbox/radio و option را تعیین می‌کنند.',
            'required اجباری بودن، minlength و maxlength محدودیت طول، و min/max/step محدودیت عددی را تعیین می‌کنند.',
            'pattern با عبارت باقاعده الگوی دلخواه را اعتبارسنجی می‌کند و می‌تواند با اعداد فارسی (۰-۹) هم سازگار باشد؛ autofocus فوکوس اولیه را روی فیلد می‌گذارد.',
            'multiple اجازه انتخاب چند فایل یا گزینه را می‌دهد و accept نوع فایل مجاز را محدود می‌کند.'
        ],
        code: {
            caption: 'صفت‌های رایج ورودی',
            lang: 'html',
            source: `<label>نام کاربری:
    <input type="text" name="username" placeholder="مثلاً ali_1990"
           minlength="3" maxlength="20" required>
</label>

<label>کد ملی:
    <input type="text" name="nationalId" pattern="[0-9۰-۹]{10}"
           inputmode="numeric" title="کد ملی ده رقمی">
</label>

<label>تعداد:
    <input type="number" name="qty" value="1" min="1" max="10" step="1">
</label>

<label>نام خواندنی:
    <input type="text" name="fullName" value="علی رضایی" readonly>
</label>

<input type="hidden" name="formId" value="42">`
        }
    },
    {
        id: 'html-input-form-attributes',
        num: '56',
        title: 'HTML Input Form Attributes',
        group: 'HTML Forms',
        summary: 'صفت‌های form* به کنترل‌های فرم اجازه می‌دهند هنگام ارسال، رفتار فرم را بازنویسی کنند یا حتی خارج از تگ form به یک فرم متصل شوند.',
        points: [
            'formaction آدرس ارسال را برای دکمه ارسال خاص تغییر می‌دهد و formmethod روش ارسال را.',
            'formenctype نوع کدگذاری و formtarget مقصد نمایش پاسخ را بازنویسی می‌کنند.',
            'formnovalidate اعتبارسنجی مرورگر را برای آن دکمه خاص غیرفعال می‌کند؛ مفید برای دکمه ذخیره پیش‌نویس.',
            'صفت form مقدار id فرم را می‌گیرد و کنترل را به آن متصل می‌کند، حتی اگر خارج از تگ form باشد.'
        ],
        table: {
            headers: ['صفت', 'کارکرد'],
            rows: [
                ['formaction', 'تغییر آدرس ارسال فرم'],
                ['formmethod', 'تغییر روش ارسال'],
                ['formenctype', 'تغییر نوع کدگذاری'],
                ['formtarget', 'تغییر محل نمایش پاسخ'],
                ['formnovalidate', 'غیرفعال‌کردن اعتبارسنجی برای این ارسال'],
                ['form', 'اتصال به فرم مشخص با id']
            ]
        },
        code: {
            caption: 'دکمه‌های با رفتار متفاوت و اتصال خارجی',
            lang: 'html',
            source: `<form id="signup" action="/signup" method="post">
    <label for="email">ایمیل:</label>
    <input id="email" name="email" type="email" required>

    <button type="submit">ثبت نهایی</button>
    <button type="submit" formnovalidate>ذخیره پیش‌نویس</button>
    <button type="submit" formaction="/preview" formtarget="_blank">پیش‌نمایش</button>
</form>

<!-- ورودی متصل به فرم بالا از بیرون -->
<label for="phone">تلفن:</label>
<input id="phone" name="phone" type="tel" form="signup">`
        }
    },
    {
        id: 'html-form-validation',
        num: '57',
        title: 'HTML Form Validation',
        group: 'HTML Forms',
        summary: 'اعتبارسنجی فرم دو مرحله دارد: اعتبارسنجی سمت مرورگر با صفت‌های HTML برای بازخورد سریع به کاربر و اعتبارسنجی سمت سرور برای امنیت و اعتماد نهایی.',
        points: [
            'صفت required، typeهای email/url/number، min/max، minlength/maxlength و pattern اعتبارسنجی بومی را فعال می‌کنند.',
            'صفت novalidate روی فرم اعتبارسنجی مرورگر را خاموش می‌کند تا اعتبارسنجی سفارشی انجام دهید.',
            'با متدهای checkValidity()، reportValidity() و setCustomValidity() می‌توان منطق اعتبارسنجی سفارشی نوشت.',
            'هرگز فقط به اعتبارسنجی سمت مرورگر اعتماد نکنید؛ همیشه داده را در سرور نیز بررسی و پاک‌سازی کنید.'
        ],
        code: {
            caption: 'اعتبارسنجی سفارشی با JavaScript',
            lang: 'html',
            source: `<form id="registerForm" novalidate>
    <label for="username">نام کاربری (حداقل ۴ حرف):</label>
    <input id="username" name="username" type="text" required minlength="4">

    <label for="email">ایمیل:</label>
    <input id="email" name="email" type="email" required>

    <button type="submit">ثبت‌نام</button>
    <p id="errorMsg" role="alert"></p>
</form>

<script>
    const form = document.getElementById('registerForm');
    const errorMsg = document.getElementById('errorMsg');

    form.addEventListener('submit', (event) => {
        const username = form.elements.username;
        username.setCustomValidity('');

        if (!form.checkValidity()) {
            event.preventDefault();
            if (username.validity.tooShort) {
                username.setCustomValidity('نام کاربری باید حداقل ۴ حرف باشد.');
            }
            errorMsg.textContent = 'لطفاً خطاهای فرم را برطرف کنید.';
            form.reportValidity();
            return;
        }
        errorMsg.textContent = '';
    });
</script>`
        }
    },
    {
        id: 'html-progress-meter',
        num: '58',
        title: 'HTML Progress and Meter',
        group: 'HTML Forms',
        summary: 'عنصر progress میزان پیشرفت یک کار در حال انجام را نشان می‌دهد و عنصر meter مقدار یک اندازه‌گیری در بازه مشخص (مثل حافظه یا نمره) را نمایش می‌دهد.',
        points: [
            'progress با value و max پیشرفت را نشان می‌دهد؛ اگر value نباشد حالت نامعین و چرخان نمایش داده می‌شود.',
            'meter برای مقدارهای ثابت یا اندازه‌گیری‌شده است و صفت‌های min، max، low، high و optimum را می‌پذیرد.',
            'متن داخل این عناصر برای مرورگرهای قدیمی نمایش داده می‌شود.',
            'برای دسترس‌پذیری می‌توانید با aria-label یا متن مجاور به عنصر معنا بدهید.'
        ],
        code: {
            caption: 'نمونه progress و meter',
            lang: 'html',
            source: `<label for="progress">پیشرفت دانلود:</label>
<progress id="progress" value="65" max="100">۶۵ از ۱۰۰</progress>

<p>
    میزان مصرف حافظه:
    <meter value="0.72" min="0" max="1" low="0.3" high="0.8" optimum="0.2">
        ۷۲ درصد
    </meter>
</p>

<p>
    نمره از ۲۰:
    <meter value="17" min="0" max="20" low="8" high="15" optimum="18">۱۷ از ۲۰</meter>
</p>`
        }
    },
    {
        id: 'html-project-7',
        num: '59',
        title: 'HTML Project VII',
        group: 'HTML Forms',
        summary: 'در این پروژه یک فرم ثبت‌نام کامل با کنترل‌های متنوع، گروه‌بندی، اعتبارسنجی بومی و بازخورد سفارشی می‌سازید.',
        steps: [
            'فرم را با fieldset و legend به بخش‌های اطلاعات شخصی و حساب کاربری تقسیم کنید.',
            'از ورودی‌های text، email، password، date، radio، select و checkbox با label مناسب استفاده کنید.',
            'اعتبارسنجی بومی را با required، minlength و pattern تنظیم کنید.',
            'با JavaScript پیام خطای قابل فهم نمایش دهید و ارسال نامعتبر را متوقف کنید (در صورت نیاز با setCustomValidity پیام هر فیلد را سفارشی کنید)؛ اعتبارسنجی نهایی را در سرور انجام دهید.'
        ],
        code: {
            caption: 'راه‌حل پروژه فرم ثبت‌نام',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>فرم ثبت‌نام</title>
    <style>
        body { font-family: Tahoma, sans-serif; background: #f8fafc; padding: 24px; }
        form { max-width: 460px; margin: 0 auto; background: #fff; padding: 24px; border-radius: 16px; border: 1px solid #e2e8f0; }
        fieldset { border: 0; padding: 0; margin: 0 0 16px; }
        legend { font-weight: 700; margin-bottom: 10px; color: #0f172a; }
        label { display: block; font-size: 13px; margin: 10px 0 4px; color: #334155; }
        input[type="text"], input[type="email"], input[type="password"], input[type="date"], select {
            width: 100%; padding: 9px 10px; border: 1px solid #cbd5e1; border-radius: 9px; box-sizing: border-box;
        }
        .inline { display: inline-flex; align-items: center; gap: 6px; margin-inline-end: 12px; }
        button { margin-top: 14px; padding: 10px 20px; border: 0; border-radius: 10px; background: #0f172a; color: #fff; cursor: pointer; }
        .error { color: #b91c1c; font-size: 12px; min-height: 18px; margin-top: 8px; }
    </style>
</head>
<body>
    <form id="signupForm" action="/register" method="post" novalidate>
        <fieldset>
            <legend>اطلاعات شخصی</legend>

            <label for="fullName">نام و نام خانوادگی:</label>
            <input id="fullName" name="fullName" type="text" required minlength="3" autocomplete="name">

            <label for="email">ایمیل:</label>
            <input id="email" name="email" type="email" required autocomplete="email">

            <label for="birthday">تاریخ تولد:</label>
            <input id="birthday" name="birthday" type="date" required>
        </fieldset>

        <fieldset>
            <legend>حساب کاربری</legend>

            <label for="password">رمز عبور:</label>
            <input id="password" name="password" type="password" required minlength="8">

            <label for="level">سطح آشنایی:</label>
            <select id="level" name="level">
                <option value="beginner">مبتدی</option>
                <option value="intermediate">متوسط</option>
                <option value="advanced">پیشرفته</option>
            </select>

            <fieldset>
            <legend>جنسیت</legend>
            <label class="inline"><input type="radio" name="gender" value="f" required> زن</label>
            <label class="inline"><input type="radio" name="gender" value="m"> مرد</label>
            </fieldset>

            <label class="inline" style="display: flex; margin-top: 12px;">
                <input type="checkbox" name="terms" required>
                قوانین و مقررات را می‌پذیرم
            </label>
        </fieldset>

        <button type="submit">ثبت‌نام</button>
        <p id="formError" class="error" role="alert"></p>
    </form>

    <script>
        const form = document.getElementById('signupForm');
        const errorEl = document.getElementById('formError');

        form.addEventListener('submit', (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                errorEl.textContent = 'لطفاً فیلدهای الزامی را به‌درستی تکمیل کنید.';
                form.reportValidity();
                return;
            }
            errorEl.textContent = '';
        });
    </script>
</body>
</html>`
        }
    }
);
