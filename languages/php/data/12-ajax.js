COURSE_LESSONS.push(
    {
        id: 'php-ajax-intro',
        num: '75',
        title: 'AJAX Intro',
        group: 'PHP AJAX',
        summary: 'AJAX روشی برای تبادل داده با سرور بدون بارگذاری دوبارهٔ کل صفحه است. صفحه با JavaScript درخواستی به آدرس PHP می‌فرستد، پاسخ متنی، JSON یا XML را دریافت می‌کند و فقط بخشی از صفحه را به‌روزرسانی می‌کند.',
        points: [
            'AJAX مخفف Asynchronous JavaScript and XML است، اما امروزه معمولاً پاسخ‌ها JSON هستند.',
            'با XMLHttpRequest یا API جدید fetch درخواست HTTP از مرورگر ارسال می‌شود.',
            'PHP در سمت سرور درخواست را می‌گیرد، داده را آماده می‌کند و پاسخ می‌دهد؛ PHP و JavaScript دو نقش جدا دارند.',
            'پاسخ می‌تواند متن ساده، HTML، JSON یا XML باشد؛ نوع درست را با هدر Content-Type مشخص کنید.',
            'درخواست‌های هم‌منشأ (Same-Origin) محدودیت امنیتی دارند؛ برای دامنهٔ دیگر باید CORS یا پروکسی سمت سرور تنظیم شود.',
            'همیشه وضعیت پاسخ (response.ok یا status) و خطای شبکه را بررسی کنید و هنگام درج داده در HTML از textContent یا escape استفاده نمایید.',
            'AJAX جایگزین اعتبارسنجی سمت سرور نیست؛ هر endpoint باید ورودی و مجوز کاربر را خودش بررسی کند.'
        ],
        table: {
            headers: ['بخش', 'نقش', 'نمونه'],
            rows: [
                ['مرورگر', 'ارسال درخواست', 'fetch("api.php?name=Sara")'],
                ['PHP', 'پردازش و پاسخ', 'echo "Hello, " . $name'],
                ['XMLHttpRequest', 'روش قدیمی‌تر', 'xhr.open("GET", url)'],
                ['fetch', 'روش مدرن', 'fetch(url).then(...)'],
                ['JSON', 'قالب رایج داده', 'Content-Type: application/json'],
                ['پاسخ', 'به‌روزرسانی صفحه', 'element.textContent = data']
            ]
        },
        code: {
            caption: 'صفحهٔ سادهٔ AJAX و endpoint PHP',
            lang: 'php',
            source: String.raw`<?php
// server.php
if (isset($_GET["name"])) {
    header("Content-Type: text/plain; charset=UTF-8");
    echo "Hello, " . htmlspecialchars($_GET["name"], ENT_QUOTES, "UTF-8");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>AJAX Intro</title>
</head>
<body>
    <button id="load">Load greeting</button>
    <p id="result">Waiting...</p>

    <script>
        document.getElementById("load").addEventListener("click", function () {
            fetch("server.php?name=Sara")
                .then(function (response) {
                    if (!response.ok) throw new Error("Request failed");
                    return response.text();
                })
                .then(function (text) {
                    document.getElementById("result").textContent = text;
                })
                .catch(function () {
                    document.getElementById("result").textContent = "Error";
                });
        });
    </script>
</body>
</html>`
        },
        extra: {
            caption: 'پس از کلیک روی دکمه',
            lang: 'text',
            source: String.raw`Hello, Sara`
        },
        tip: 'در پاسخ‌های PHP که فقط داده برمی‌گردانند معمولاً بهتر است پس از echo خروجی را با exit متوقف کنید تا HTML یا کد اضافه‌ای به پاسخ AJAX اضافه نشود.'
    },
    {
        id: 'php-ajax-php',
        num: '76',
        title: 'AJAX PHP',
        group: 'PHP AJAX',
        summary: 'در تعامل AJAX با PHP، یک endpoint سمت سرور ورودی را از GET یا POST می‌گیرد و پاسخ را معمولاً به‌صورت JSON برمی‌گرداند. PHP می‌تواند داده را اعتبارسنجی کند، به پایگاه‌داده یا فایل دسترسی داشته باشد و پاسخ ساخت‌یافته بفرستد.',
        points: [
            'در endpoint ابتدا هدر Content-Type: application/json; charset=UTF-8 را تنظیم کنید.',
            'ورودی را از $_GET یا $_POST بگیرید و با filter_var یا بررسی نوع اعتبارسنجی کنید.',
            'پاسخ را با json_encode در یک آرایه بسازید؛ آرایه را می‌توان به‌عنوان شیء یا آرایه در JavaScript خواند.',
            'در صورت خطا کد وضعیت مناسب مانند http_response_code(400) یا 500 برگردانید و پیام خطای ساخت‌یافته بدهید.',
            'در JavaScript متد response.json() بدنهٔ JSON را تجزیه می‌کند و باید منتظر آن ماند.',
            'برای ارسال POST با fetch از متد، هدر Content-Type و body استفاده کنید.',
            'خروجی PHP را با htmlspecialchars در DOM قرار دهید یا از textContent استفاده کنید تا XSS رخ ندهد.'
        ],
        table: {
            headers: ['سرور (PHP)', 'کلاینت (JS)', 'کار'],
            rows: [
                ['$_GET["q"]', 'fetch("api.php?q=php")', 'خواندن پارامتر'],
                ['json_encode($data)', 'response.json()', 'تبدیل JSON'],
                ['http_response_code(400)', 'response.ok', 'بررسی خطا'],
                ['$_POST["name"]', 'fetch(url, {method: "POST"})', 'ارسال داده'],
                ['Content-Type: application/json', 'headers', 'نوع بدنه'],
                ['exit', 'پایان پاسخ', 'جلوگیری از خروجی اضافه']
            ]
        },
        code: {
            caption: 'endpoint JSON و خواندن آن با fetch',
            lang: 'php',
            source: String.raw`<?php
// api.php: پاسخ JSON برای درخواست‌های AJAX
header("Content-Type: application/json; charset=UTF-8");

$name = trim($_GET["name"] ?? "");
if ($name === "") {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Name is required"]);
    exit;
}

echo json_encode([
    "ok" => true,
    "message" => "Hello, " . htmlspecialchars($name, ENT_QUOTES, "UTF-8"),
    "length" => mb_strlen($name),
]);
exit;

// نمونهٔ کد سمت کلاینت (index.html):
// fetch("api.php?name=" + encodeURIComponent("Sara"))
//   .then(function (r) { return r.json(); })
//   .then(function (data) { document.getElementById("out").textContent = data.message; });
?>`
        },
        extra: {
            caption: 'پاسخ JSON برای ?name=Sara',
            lang: 'json',
            source: String.raw`{"ok":true,"message":"Hello, Sara","length":4}`
        },
        tip: 'داده را همیشه با encodeURIComponent در آدرس قرار دهید و در PHP با htmlspecialchars هنگام نمایش در HTML محافظت کنید؛ این دو کار از خطای آدرس و XSS جلوگیری می‌کنند.'
    },
    {
        id: 'php-ajax-database',
        num: '77',
        title: 'AJAX Database',
        group: 'PHP AJAX',
        summary: 'یکی از کاربردهای رایج AJAX، خواندن داده از MySQL و نمایش آن بدون بارگذاری مجدد صفحه است. PHP کوئری را با prepared statement اجرا می‌کند، نتیجه را به JSON تبدیل می‌کند و JavaScript آن را در صفحه نشان می‌دهد.',
        points: [
            'endpoint PHP اتصال به پایگاه‌داده را با mysqli یا PDO برقرار می‌کند و خطای اتصال را مدیریت می‌نماید.',
            'ورودی کاربر را با prepared statement و bind_param به کوئری بفرستید تا تزریق SQL ممکن نشود.',
            'خروجی را در آرایه‌ای از اشیای انجمنی بریزید و با json_encode برگردانید.',
            'ستون‌ها را صریح انتخاب کنید و داده‌های حساس مانند رمز عبور را هرگز در پاسخ قرار ندهید.',
            'در JavaScript با fetch پاسخ JSON را بگیرید و برای هر ردیف یک عنصر DOM با textContent بسازید.',
            'خطاهای پایگاه‌داده را در لاگ سرور ثبت کنید و به کاربر پیام عمومی برگردانید.',
            'برای تعداد زیاد رکورد، LIMIT و صفحه‌بندی را در endpoint اعمال کنید.'
        ],
        table: {
            headers: ['لایه', 'کار', 'نکته'],
            rows: [
                ['PHP', 'اتصال و کوئری', 'prepared statement'],
                ['PHP', 'ساخت آرایه', 'fetch_assoc در حلقه'],
                ['PHP', 'JSON', 'json_encode($rows)'],
                ['JS', 'درخواست', 'fetch("api.php?id=1")'],
                ['JS', 'نمایش', 'createElement و textContent'],
                ['امنیت', 'عدم افشا', 'حذف ستون‌های حساس']
            ]
        },
        code: {
            caption: 'خواندن کاربر از MySQL و برگرداندن JSON',
            lang: 'php',
            source: String.raw`<?php
// user.php: برگرداندن اطلاعات عمومی یک کاربر به صورت JSON
header("Content-Type: application/json; charset=UTF-8");

$conn = new mysqli("localhost", "root", "", "php_course");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["ok" => false, "error" => "Database error"]);
    exit;
}
$conn->set_charset("utf8mb4");

$id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);
if (!$id || $id < 1) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Invalid id"]);
    exit;
}

$stmt = $conn->prepare("SELECT id, name, email FROM users WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if ($user === null) {
    http_response_code(404);
    echo json_encode(["ok" => false, "error" => "User not found"]);
} else {
    echo json_encode(["ok" => true, "user" => $user], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();
exit;
?>`
        },
        extra: {
            caption: 'پاسخ نمونه برای ?id=1',
            lang: 'json',
            source: String.raw`{"ok":true,"user":{"id":1,"name":"Sara","email":"sara.new@example.com"}}`
        },
        tip: 'اگر endpoint اطلاعات کاربران را برمی‌گرداند، احراز هویت و مجوز را سمت سرور بررسی کنید؛ پنهان کردن دکمه یا فیلد در JavaScript هیچ امنیتی ایجاد نمی‌کند.'
    },
    {
        id: 'php-ajax-xml',
        num: '78',
        title: 'AJAX XML',
        group: 'PHP AJAX',
        summary: 'پیش از رایج شدن JSON، AJAX معمولاً داده را به‌صورت XML منتقل می‌کرد. PHP می‌تواند XML را با DOMDocument یا SimpleXML بسازد و مرورگر پاسخ را با responseXML و متدهای DOM پردازش کند.',
        points: [
            'هدر Content-Type: application/xml; charset=UTF-8 را برای پاسخ XML تنظیم کنید.',
            'DOMDocument ساخت XML با گره‌ها و ویژگی‌ها را ساده می‌کند و با saveXML خروجی می‌گیرید.',
            'در JavaScript از XMLHttpRequest و ویژگی responseXML یا fetch با response.text() و DOMParser استفاده کنید.',
            'گره‌ها را با getElementsByTagName یا querySelectorAll در Document XML بخوانید و مقدار nodeValue را بگیرید.',
            'برای جلوگیری از XSS، متن گره‌ها را با textContent در صفحه قرار دهید.',
            'XML برای داده‌های تودرتو و مستندات مناسب است، اما JSON سبک‌تر و ساده‌تر است.',
            'اگر ورودی کاربر در XML قرار می‌گیرد، از htmlspecialchars یا createTextNode استفاده کنید تا ساختار XML خراب نشود.'
        ],
        table: {
            headers: ['سمت', 'ابزار', 'نکته'],
            rows: [
                ['PHP', 'DOMDocument', 'createElement و appendChild'],
                ['PHP', 'saveXML', 'خروجی XML'],
                ['PHP', 'Content-Type: application/xml', 'نوع پاسخ'],
                ['JS', 'XMLHttpRequest', 'responseXML'],
                ['JS', 'DOMParser', 'parseFromString'],
                ['DOM', 'querySelectorAll', 'خواندن گره‌ها']
            ]
        },
        code: {
            caption: 'ساخت XML در PHP و خواندن آن در JavaScript',
            lang: 'php',
            source: String.raw`<?php
// books.php: ارسال لیست کتاب‌ها به صورت XML
header("Content-Type: application/xml; charset=UTF-8");

$books = [
    ["id" => 1, "title" => "PHP Basics"],
    ["id" => 2, "title" => "MySQL Guide"],
];

$dom = new DOMDocument("1.0", "UTF-8");
$dom->formatOutput = true;
$root = $dom->createElement("books");
$dom->appendChild($root);

foreach ($books as $book) {
    $item = $dom->createElement("book");
    $item->setAttribute("id", (string) $book["id"]);
    $title = $dom->createElement("title");
    $title->appendChild($dom->createTextNode($book["title"]));
    $item->appendChild($title);
    $root->appendChild($item);
}

echo $dom->saveXML();
exit;

// نمونهٔ کد JavaScript:
// var xhr = new XMLHttpRequest();
// xhr.open("GET", "books.php");
// xhr.onload = function () {
//   var books = xhr.responseXML.getElementsByTagName("book");
//   for (var i = 0; i < books.length; i++) {
//     console.log(books[i].getAttribute("id"), books[i].getElementsByTagName("title")[0].textContent);
//   }
// };
// xhr.send();
?>`
        },
        extra: {
            caption: 'پاسخ XML',
            lang: 'xml',
            source: String.raw`<?xml version="1.0" encoding="UTF-8"?>
<books>
  <book id="1">
    <title>PHP Basics</title>
  </book>
  <book id="2">
    <title>MySQL Guide</title>
  </book>
</books>`
        },
        tip: 'در پروژه‌های جدید JSON را ترجیح دهید؛ اگر XML مصرف می‌کنید، وجود هدر Content-Type صحیح و ساختار امن بدون الحاق مستقیم رشته را بررسی کنید.'
    },
    {
        id: 'php-ajax-live-search',
        num: '79',
        title: 'AJAX Live Search',
        group: 'PHP AJAX',
        summary: 'جستجوی زنده در حین تایپ کاربر نتایج را از سرور می‌گیرد و نمایش می‌دهد. برای جلوگیری از ارسال درخواست برای هر کلید و کاهش بار سرور، از تأخیر کوتاه (debounce) و لغو درخواست‌های قبلی استفاده می‌شود.',
        points: [
            'به رویداد input گوش دهید و مقدار جستجو را با trim بررسی کنید.',
            'با debounce مثلاً 250 میلی‌ثانیه صبر کنید تا کاربر تایپ را متوقف کند.',
            'درخواست را با encodeURIComponent در query string بفرستید و در PHP با $_GET بخوانید.',
            'endpoint جستجو را در PHP با فیلتر کردن آرایه یا کوئری prepared انجام دهید و نتایج را به JSON برگردانید.',
            'برای جلوگیری از نمایش نتایج قدیمی، با AbortController درخواست قبلی را لغو کنید یا شناسهٔ درخواست را بررسی نمایید.',
            'متن نتایج را با textContent بنویسید و از innerHTML با دادهٔ سرور استفاده نکنید.',
            'برای جستجوی واقعی، محدودیت تعداد نتایج و اعتبارسنجی طول ورودی را در سرور اعمال کنید.'
        ],
        table: {
            headers: ['مرحله', 'ابزار', 'هدف'],
            rows: [
                ['تایپ کاربر', 'input event', 'شروع جستجو'],
                ['تأخیر', 'setTimeout', 'کاهش درخواست‌ها'],
                ['لغو قبلی', 'AbortController', 'جلوگیری از نتیجهٔ قدیمی'],
                ['درخواست', 'fetch("search.php?q=...")', 'گرفتن نتایج'],
                ['سرور', 'stripos / LIKE', 'فیلتر کردن'],
                ['نمایش', 'textContent', 'امنیت XSS']
            ]
        },
        code: {
            caption: 'endpoint جستجوی زنده و کد کلاینت',
            lang: 'php',
            source: String.raw`<?php
// search.php: جستجو در فهرست محصولات
header("Content-Type: application/json; charset=UTF-8");

$q = trim($_GET["q"] ?? "");
if (mb_strlen($q) < 2) {
    echo json_encode(["results" => []]);
    exit;
}

$products = ["Keyboard", "Mouse", "Monitor", "Microphone", "Laptop", "Printer"];
$matches = [];
foreach ($products as $product) {
    if (stripos($product, $q) !== false) {
        $matches[] = $product;
    }
}
echo json_encode(["results" => array_slice($matches, 0, 5)]);
exit;

// نمونهٔ کلاینت:
// var timer;
// var controller;
// input.addEventListener("input", function () {
//   clearTimeout(timer);
//   timer = setTimeout(function () {
//     if (controller) controller.abort();
//     controller = new AbortController();
//     fetch("search.php?q=" + encodeURIComponent(input.value), {signal: controller.signal})
//       .then(function (r) { return r.json(); })
//       .then(function (data) { render(data.results); })
//       .catch(function () {});
//   }, 250);
// });
?>`
        },
        extra: {
            caption: 'پاسخ JSON برای ?q=mo',
            lang: 'json',
            source: String.raw`{"results":["Mouse","Monitor"]}`
        },
        tip: 'جستجوی زنده را بدون محدودیت طول و تعداد درخواست روی endpoint عمومی قرار ندهید؛ حداقل طول، debounce و rate limiting از مصرف بی‌رویه منابع جلوگیری می‌کند.'
    },
    {
        id: 'php-ajax-poll',
        num: '80',
        title: 'AJAX Poll',
        group: 'PHP AJAX',
        summary: 'نظرسنجی AJAX نتیجهٔ رأی کاربر را بدون رفرش صفحه ثبت و نمایش می‌دهد. PHP رأی را اعتبارسنجی و ذخیره می‌کند و آمار به‌روز را برمی‌گرداند؛ JavaScript نتیجه را در صفحه نشان می‌دهد.',
        points: [
            'گزینه‌ها را در سرور با فهرست سفید بررسی کنید تا فقط مقدارهای مجاز پذیرفته شوند.',
            'آمار را در فایل JSON یا پایگاه‌داده ذخیره کنید؛ برای نوشتن فایل از flock یا تراکنش استفاده نمایید.',
            'برای جلوگیری از رأی تکراری، در محیط واقعی رأی کاربر را با نشست، IP یا حساب کاربری محدود کنید.',
            'پاسخ JSON شامل تعداد هر گزینه و مجموع کل آرا باشد تا درصدها در کلاینت محاسبه شوند.',
            'در JavaScript پس از fetch متد response.json() را بخوانید و نوار یا متن درصدها را با textContent/style به‌روزرسانی کنید.',
            'دکمه‌ها را هنگام ارسال غیرفعال کنید تا درخواست تکراری تصادفی ارسال نشود.',
            'همیشه خطای شبکه و پاسخ ناموفق را مدیریت کنید و امکان تلاش دوبارهٔ کاربر را فراهم نمایید.'
        ],
        table: {
            headers: ['بخش', 'کار', 'نکته'],
            rows: [
                ['فرم رأی', 'انتخاب گزینه', 'radio یا button'],
                ['PHP', 'اعتبارسنجی گزینه', 'فهرست سفید'],
                ['ذخیره', 'فایل JSON یا MySQL', 'قفل/تراکنش'],
                ['پاسخ', 'json_encode', 'نتایج و مجموع'],
                ['JS', 'fetch و response.json()', 'به‌روزرسانی DOM'],
                ['امنیت', 'محدودیت رأی', 'session/حساب کاربری']
            ]
        },
        code: {
            caption: 'endpoint نظرسنجی با ذخیرهٔ JSON و کد AJAX',
            lang: 'php',
            source: String.raw`<?php
// poll.php: ثبت رأی و برگرداندن آمار
header("Content-Type: application/json; charset=UTF-8");

$file = __DIR__ . "/poll.json";
$options = ["PHP" => 0, "Python" => 0, "JavaScript" => 0];

$fp = fopen($file, "c+");
if ($fp === false) {
    http_response_code(500);
    echo json_encode(["ok" => false]);
    exit;
}
flock($fp, LOCK_EX);
$raw = stream_get_contents($fp);
$votes = json_decode($raw ?: "", true);
if (!is_array($votes)) {
    $votes = $options;
}
foreach ($options as $name => $zero) {
    $votes[$name] = (int) ($votes[$name] ?? 0);
}

$choice = $_POST["choice"] ?? "";
if ($choice !== "" && array_key_exists($choice, $votes)) {
    $votes[$choice]++;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($votes));
    fflush($fp);
    $ok = true;
} else {
    $ok = false;
}
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(["ok" => $ok, "votes" => $votes, "total" => array_sum($votes)]);
exit;

// نمونهٔ کلاینت:
// fetch("poll.php", {
//   method: "POST",
//   headers: {"Content-Type": "application/x-www-form-urlencoded"},
//   body: "choice=" + encodeURIComponent("PHP")
// }).then(function (r) { return r.json(); })
//   .then(function (data) { console.log(data.votes, data.total); });
?>`
        },
        extra: {
            caption: 'پاسخ پس از رأی به PHP',
            lang: 'json',
            source: String.raw`{"ok":true,"votes":{"PHP":1,"Python":0,"JavaScript":0},"total":1}`
        },
        tip: 'ذخیرهٔ رأی در فایل برای تمرین خوب است، اما در سایت عمومی از پایگاه‌داده و محدودیت رأی بر اساس کاربر یا نشست استفاده کنید تا نتایج قابل دستکاری نباشند.'
    }
);
