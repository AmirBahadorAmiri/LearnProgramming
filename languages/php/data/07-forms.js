COURSE_LESSONS.push(
    {
        id: 'php-form-handling',
        num: '24',
        title: 'PHP Form Handling',
        group: 'PHP Forms',
        summary: 'فرم‌های HTML داده‌ها را به اسکریپت PHP ارسال می‌کنند و PHP با سوپرگلوبال‌های $_GET یا $_POST به آن‌ها دسترسی دارد. رایج‌ترین الگو، قرار دادن کد پردازش در همان فایل فرم و بررسی مقدار REQUEST_METHOD است.',
        points: [
            'متد فرم را با method="post" یا method="get" تعیین می‌کنیم؛ برای داده‌های حساس و حجم بالا POST مناسب‌تر است.',
            'آدرس مقصد پردازش در ویژگی action قرار می‌گیرد؛ خالی گذاشتن آن یعنی ارسال به همان صفحه.',
            'هر ورودی باید ویژگی name داشته باشد تا در آرایهٔ $_POST یا $_GET قابل دسترسی باشد.',
            'با $_SERVER["REQUEST_METHOD"] === "POST" می‌فهمیم فرم ارسال شده است.',
            'داده‌های فرم را با trim پاک‌سازی و هنگام نمایش در HTML با htmlspecialchars امن می‌کنیم.',
            'مقدار قبلی فرم را در ویژگی value قرار می‌دهیم تا در صورت خطا از کاربر نخواهیم دوباره پر کند.',
            'برای جلوگیری از حملات CSRF در فرم‌های واقعی از توکن یک‌بارمصرف استفاده کنید.'
        ],
        table: {
            headers: ['روش', 'محل داده', 'کاربرد'],
            rows: [
                ['GET', 'Query string در URL', 'جستجو، صفحه‌بندی'],
                ['POST', 'بدنهٔ درخواست', 'ورود، ثبت‌نام، فرم‌های طولانی'],
                ['$_POST["name"]', 'مقدار ورودی name', 'خواندن فیلد فرم'],
                ['$_SERVER["REQUEST_METHOD"]', 'نوع درخواست', 'تشخیص ارسال فرم'],
                ['htmlspecialchars', 'تبدیل کاراکترهای HTML', 'نمایش امن در صفحه']
            ]
        },
        code: {
            caption: 'فرم خودپردازش با متد POST',
            lang: 'php',
            source: String.raw`<?php
$name = "";
$email = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    echo "Received: " . htmlspecialchars($name) . " <" . htmlspecialchars($email) . ">\n";
}
?>
<form method="post" action="<?= htmlspecialchars($_SERVER["PHP_SELF"]) ?>">
    <label>Name:
        <input type="text" name="name" value="<?= htmlspecialchars($name) ?>">
    </label>
    <label>Email:
        <input type="email" name="email" value="<?= htmlspecialchars($email) ?>">
    </label>
    <button type="submit">Send</button>
</form>`
        },
        extra: {
            caption: 'خروجی پس از ارسال نام Sara و ایمیل sara@example.com',
            lang: 'text',
            source: String.raw`Received: Sara <sara@example.com>`
        },
        tip: 'هرگز به اعتبارسنجی سمت مرورگر (HTML یا JavaScript) اکتفا نکنید؛ کاربر می‌تواند درخواست را دستی تغییر دهد، پس همیشه در PHP نیز داده را بررسی کنید.'
    },
    {
        id: 'php-form-validation',
        num: '25',
        title: 'PHP Form Validation',
        group: 'PHP Forms',
        summary: 'اعتبارسنجی فرم یعنی بررسی درستی و کامل بودن داده‌ها پیش از ذخیره‌سازی یا استفاده. در PHP این کار را با trim، empty، preg_match، filter_var و جمع‌آوری خطاها در یک آرایه انجام می‌دهیم تا در صورت وجود خطا از ادامهٔ کار جلوگیری شود.',
        points: [
            'اعتبارسنجی سمت سرور الزامی است، چون اعتبارسنجی سمت کاربر به‌راحتی دور زده می‌شود.',
            'ابتدا با trim فاصله‌های اضافه را حذف می‌کنیم، سپس خالی بودن را با === "" یا empty بررسی می‌کنیم.',
            'برای ایمیل از filter_var($email, FILTER_VALIDATE_EMAIL) و برای الگوهای خاص از preg_match استفاده می‌کنیم.',
            'خطاها را در آرایه‌ای مانند $errors جمع می‌کنیم و فقط وقتی آرایه خالی است فرم را معتبر می‌دانیم.',
            'برای هر فیلد می‌توان پیام خطای جداگانه ذخیره کرد تا کنار همان ورودی نمایش داده شود.',
            'مقادیر پاک‌سازی‌شده را هنگام نمایش در فرم دوباره با htmlspecialchars امن می‌کنیم.',
            'چالش کد: فرمی بسازید که نام کاربر را بپذیرد و فقط حروف و فاصله داشته باشد.'
        ],
        table: {
            headers: ['بررسی', 'ابزار', 'نمونه'],
            rows: [
                ['خالی نبودن', 'empty / === ""', 'empty($name)'],
                ['الگوی نام', 'preg_match', '/^[A-Za-z ]+$/'],
                ['ایمیل', 'filter_var', 'FILTER_VALIDATE_EMAIL'],
                ['عدد صحیح', 'filter_var', 'FILTER_VALIDATE_INT'],
                ['حذف فاصلهٔ اضافه', 'trim', 'trim($value)'],
                ['نمایش امن', 'htmlspecialchars', 'htmlspecialchars($name)']
            ]
        },
        code: {
            caption: 'اعتبارسنجی نام و ایمیل با آرایهٔ خطاها',
            lang: 'php',
            source: String.raw`<?php
$errors = [];
$name = "";
$email = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");

    if ($name === "") {
        $errors[] = "Name is required";
    } elseif (!preg_match("/^[A-Za-z ]+$/", $name)) {
        $errors[] = "Name: letters and spaces only";
    }

    if ($email === "") {
        $errors[] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Email is invalid";
    }

    if (count($errors) === 0) {
        echo "Validation passed\n";
    } else {
        foreach ($errors as $error) {
            echo "Error: $error\n";
        }
    }
}
?>`
        },
        extra: {
            caption: 'خروجی برای نام خالی و ایمیل bad',
            lang: 'text',
            source: String.raw`Error: Name is required
Error: Email is invalid`
        },
        tip: 'پیام‌های خطا را تا حد امکان روشن و دوستانه بنویسید، اما جزئیات فنی پایگاه‌داده یا مسیر سرور را به کاربر نشان ندهید.'
    },
    {
        id: 'php-form-required',
        num: '26',
        title: 'PHP Form Required',
        group: 'PHP Forms',
        summary: 'در فرم‌های واقعی بعضی فیلدها اجباری و بعضی اختیاری‌اند. برای فیلدهای اجباری بررسی می‌کنیم که مقدار خالی نباشد و برای فیلدهای اختیاری در صورت پر بودن اعتبارسنجی انجام می‌دهیم و در غیر این صورت مقدار خالی می‌پذیریم.',
        points: [
            'فیلد اجباری را با empty($_POST["field"]) یا === "" بررسی می‌کنیم و پیام خطای مناسب نشان می‌دهیم.',
            'empty روی مقدارهای "0"، 0، ""، null و [] هم true برمی‌گرداند؛ اگر صفر مجاز است از === "" استفاده کنید.',
            'فیلد اختیاری فقط وقتی باید اعتبارسنجی شود که کاربر مقداری وارد کرده باشد.',
            'برای هر فیلد یک متغیر خطای جداگانه یا یک آرایه با کلید همان فیلد نگه می‌داریم.',
            'مقدار واردشده را حتی هنگام خطا در فرم نگه می‌داریم تا کاربر مجبور به تایپ دوباره نشود.',
            'خطاها را کنار فیلد مربوطه نمایش می‌دهیم و در صورت نبود خطا پیام موفقیت چاپ می‌کنیم.'
        ],
        table: {
            headers: ['فیلد', 'اجباری؟', 'بررسی'],
            rows: [
                ['Name', 'بله', 'خالی نباشد و فقط حروف باشد'],
                ['Email', 'بله', 'خالی نباشد و ایمیل معتبر باشد'],
                ['Website', 'خیر', 'اگر پر است URL معتبر باشد'],
                ['Message', 'خیر', 'حداکثر طول مشخص'],
                ['خروجی', 'پیام خطا یا موفقیت', 'بر اساس آرایهٔ خطاها']
            ]
        },
        code: {
            caption: 'فیلدهای اجباری و اختیاری',
            lang: 'php',
            source: String.raw`<?php
$name = $email = $website = "";
$nameErr = $emailErr = $websiteErr = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (empty($_POST["name"])) {
        $nameErr = "Name is required";
    } else {
        $name = trim($_POST["name"]);
        if (!preg_match("/^[A-Za-z ]+$/", $name)) {
            $nameErr = "Only letters and spaces allowed";
        }
    }

    if (empty($_POST["email"])) {
        $emailErr = "Email is required";
    } else {
        $email = trim($_POST["email"]);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $emailErr = "Invalid email format";
        }
    }

    if (empty($_POST["website"])) {
        $website = "";
    } else {
        $website = trim($_POST["website"]);
        if (!filter_var($website, FILTER_VALIDATE_URL)) {
            $websiteErr = "Invalid URL";
        }
    }

    if (!$nameErr && !$emailErr && !$websiteErr) {
        echo "Form is valid\n";
    } else {
        echo "Name error: " . ($nameErr ?: "none") . "\n";
        echo "Email error: " . ($emailErr ?: "none") . "\n";
        echo "Website error: " . ($websiteErr ?: "none") . "\n";
    }
}
?>`
        },
        extra: {
            caption: 'خروجی برای نام خالی، ایمیل sara@example.com و وب‌سایت not-a-url',
            lang: 'text',
            source: String.raw`Name error: Name is required
Email error: none
Website error: Invalid URL`
        },
        tip: 'برای فیلد عددی که مقدار صفر در آن مجاز است، empty مناسب نیست چون 0 را خالی می‌داند؛ در آن موارد از isset و مقایسهٔ دقیق با رشتهٔ خالی استفاده کنید.'
    },
    {
        id: 'php-form-url-email',
        num: '27',
        title: 'PHP Form URL/E-mail',
        group: 'PHP Forms',
        summary: 'اعتبارسنجی وب‌سایت و ایمیل از پرکاربردترین بررسی‌های فرم‌هاست. PHP برای این کار فیلترهای آمادهٔ FILTER_VALIDATE_URL و FILTER_VALIDATE_EMAIL دارد که از نوشتن الگوی دستی مطمئن‌تر و خواناتر هستند.',
        points: [
            'filter_var($url, FILTER_VALIDATE_URL) آدرس را با ساختار استاندارد URL بررسی می‌کند.',
            'FILTER_VALIDATE_URL وجود scheme و host را می‌طلبد، اما مسیر یا query را اجباری نمی‌داند.',
            'برای بررسی ایمیل از FILTER_VALIDATE_EMAIL استفاده می‌کنیم که آدرس‌هایی مثل user@example.com را می‌پذیرد.',
            'در صورت نامعتبر بودن، filter_var مقدار false برمی‌گرداند؛ با === false یا ! بررسی کنید.',
            'می‌توان پرچم‌هایی مثل FILTER_FLAG_PATH_REQUIRED یا FILTER_FLAG_QUERY_REQUIRED را به بررسی URL اضافه کرد.',
            'برای پاک‌سازی اولیه از FILTER_SANITIZE_URL و FILTER_SANITIZE_EMAIL استفاده می‌شود، ولی اعتبارسنجی همچنان لازم است.'
        ],
        table: {
            headers: ['فیلتر', 'ورودی معتبر', 'نکته'],
            rows: [
                ['FILTER_VALIDATE_EMAIL', 'user@example.com', 'ساختار پایهٔ ایمیل'],
                ['FILTER_VALIDATE_URL', 'https://example.com', 'نیازمند scheme و host'],
                ['FILTER_SANITIZE_URL', 'حذف نویسه‌های نامعتبر', 'جایگزین اعتبارسنجی نیست'],
                ['FILTER_SANITIZE_EMAIL', 'حذف نویسه‌های غیرمجاز', 'برای ایمیل'],
                ['FILTER_FLAG_PATH_REQUIRED', 'https://example.com/path', 'وجود مسیر را الزامی می‌کند'],
                ['FILTER_FLAG_QUERY_REQUIRED', 'https://example.com/?q=1', 'وجود query را الزامی می‌کند']
            ]
        },
        code: {
            caption: 'بررسی URL و ایمیل با filter_var',
            lang: 'php',
            source: String.raw`<?php
$website = $email = "";
$websiteErr = $emailErr = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $website = trim($_POST["website"] ?? "");
    $email = trim($_POST["email"] ?? "");

    if ($website !== "" && !filter_var($website, FILTER_VALIDATE_URL)) {
        $websiteErr = "Invalid URL format";
    }

    if ($email !== "" && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $emailErr = "Invalid email format";
    }

    if (!$websiteErr && !$emailErr) {
        echo "Website: $website\n";
        echo "Email: $email\n";
    } else {
        echo $websiteErr ? "$websiteErr\n" : "";
        echo $emailErr ? "$emailErr\n" : "";
    }
}
?>`
        },
        extra: {
            caption: 'خروجی برای وب‌سایت https://example.com و ایمیل sara@example.com',
            lang: 'text',
            source: String.raw`Website: https://example.com
Email: sara@example.com`
        },
        tip: 'اعتبارسنجی ایمیل فقط ساختار آن را بررسی می‌کند؛ برای اطمینان از وجود واقعی صندوق ایمیل باید کد تأیید یا لینک فعال‌سازی بفرستید.'
    },
    {
        id: 'php-form-complete',
        num: '28',
        title: 'PHP Form Complete',
        group: 'PHP Forms',
        summary: 'در یک فرم کامل، همهٔ مراحل کنار هم قرار می‌گیرند: ساخت فرم HTML، بررسی متد درخواست، خواندن و پاک‌سازی ورودی‌ها، اعتبارسنجی هر فیلد، نمایش خطاها و در نهایت پردازش دادهٔ معتبر. این درس یک نمونهٔ کامل و امن را نشان می‌دهد.',
        points: [
            'فرم را با method="post" بسازید تا داده‌ها در URL نمایش داده نشوند.',
            'هر فیلد را جداگانه بخوانید، trim کنید و در صورت نیاز خالی بودن را بررسی کنید.',
            'اعتبارسنجی نام، ایمیل، جنسیت، وب‌سایت و توضیحات را با ابزار مناسب هر کدام انجام دهید.',
            'خطاها را در آرایهٔ $errors نگه دارید و مقادیر واردشده را برای نمایش دوباره در فرم حفظ کنید.',
            'خروجی‌ها را همیشه با htmlspecialchars امن کنید تا حملهٔ XSS ممکن نشود.',
            'در صورت وجود خطا، فرم را دوباره نمایش دهید و در صورت موفقیت پیام تأیید و خلاصهٔ داده‌ها را چاپ کنید.',
            'برای فرم‌های واقعی یک توکن CSRF به فرم اضافه کنید و آن را در سمت سرور بررسی نمایید.'
        ],
        table: {
            headers: ['فیلد', 'نوع', 'اعتبارسنجی'],
            rows: [
                ['name', 'اجباری', 'حروف و فاصله، خالی نباشد'],
                ['email', 'اجباری', 'FILTER_VALIDATE_EMAIL'],
                ['website', 'اختیاری', 'در صورت پر بودن FILTER_VALIDATE_URL'],
                ['gender', 'اجباری', 'یکی از مقدارهای مجاز'],
                ['comment', 'اختیاری', 'حداکثر 500 نویسه']
            ]
        },
        code: {
            caption: 'فرم کامل با اعتبارسنجی و نمایش خطا',
            lang: 'php',
            source: String.raw`<?php
$errors = [];
$name = $email = $website = $gender = $comment = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $website = trim($_POST["website"] ?? "");
    $gender = trim($_POST["gender"] ?? "");
    $comment = trim($_POST["comment"] ?? "");

    if ($name === "") {
        $errors[] = "Name is required";
    } elseif (!preg_match("/^[A-Za-z ]+$/", $name)) {
        $errors[] = "Name must contain letters and spaces only";
    }

    if ($email === "") {
        $errors[] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Email is invalid";
    }

    if ($website !== "" && !filter_var($website, FILTER_VALIDATE_URL)) {
        $errors[] = "Website URL is invalid";
    }

    if (!in_array($gender, ["male", "female", "other"], true)) {
        $errors[] = "Gender is required";
    }

    if (strlen($comment) > 500) {
        $errors[] = "Comment must be at most 500 characters";
    }

    if (count($errors) === 0) {
        echo "Form submitted successfully\n";
        echo "Name: $name\n";
        echo "Email: $email\n";
        echo "Website: " . ($website !== "" ? $website : "none") . "\n";
        echo "Gender: $gender\n";
        echo "Comment: " . ($comment !== "" ? $comment : "none") . "\n";
    } else {
        foreach ($errors as $error) {
            echo "Error: $error\n";
        }
    }
}
?>
<form method="post" action="<?= htmlspecialchars($_SERVER["PHP_SELF"]) ?>">
    <input type="text" name="name" value="<?= htmlspecialchars($name) ?>">
    <input type="email" name="email" value="<?= htmlspecialchars($email) ?>">
    <input type="url" name="website" value="<?= htmlspecialchars($website) ?>">
    <select name="gender">
        <option value="">Select</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
    </select>
    <textarea name="comment"><?= htmlspecialchars($comment) ?></textarea>
    <button type="submit">Submit</button>
</form>`
        },
        extra: {
            caption: 'خروجی برای نام Sara، ایمیل sara@example.com، وب‌سایت https://example.com، جنسیت female و توضیح خالی',
            lang: 'text',
            source: String.raw`Form submitted successfully
Name: Sara
Email: sara@example.com
Website: https://example.com
Gender: female
Comment: none`
        },
        tip: 'کد پردازش فرم را در فایل جداگانه یا ابتدای همان فایل قبل از خروجی HTML نگه دارید تا بتوانید در صورت موفقیت به صفحهٔ تشکر هدایت کنید و از ارسال دوبارهٔ فرم جلوگیری نمایید.'
    }
);
