COURSE_LESSONS.push(
    {
        id: 'php-xml-parsers',
        num: '70',
        title: 'PHP XML Parsers',
        group: 'PHP XML',
        summary: 'XML برای ذخیره و تبادل داده‌های ساخت‌یافته به کار می‌رود و PHP چندین روش برای پردازش آن دارد: SimpleXML برای کار ساده و سریع، DOMDocument برای درخت کامل و تغییر ساختار، Expat برای پردازش رویدادی و XMLReader برای فایل‌های بزرگ.',
        points: [
            'SimpleXML ساده‌ترین راه برای خواندن XML است و عناصر را به ویژگی‌های شیء تبدیل می‌کند.',
            'DOMDocument درخت کامل XML را در حافظه می‌سازد و امکان ویرایش، افزودن و جستجوی پیشرفته را می‌دهد.',
            'پردازشگر Expat رویدادمحور است و بر اساس شروع و پایان عناصر و متن callback اجرا می‌کند.',
            'XMLReader به‌صورت جریانی (streaming) می‌خواند و برای فایل‌های بسیار بزرگ مناسب است.',
            'امنیت مهم است: هنگام بارگذاری XML خارجی از LIBXML_NONET استفاده کنید و از بازکردن موجودیت‌های خارجی جلوگیری نمایید.',
            'خطاهای XML را با libxml_use_internal_errors مدیریت کنید تا هشدارهای خام به کاربر نشان داده نشود.',
            'کدگذاری UTF-8 را در اعلان XML و هنگام ذخیره مشخص کنید تا متن فارسی سالم بماند.'
        ],
        table: {
            headers: ['پردازشگر', 'مدل', 'مناسب برای'],
            rows: [
                ['SimpleXML', 'درختی و ساده', 'خواندن و تغییرات کوچک'],
                ['DOMDocument', 'درختی کامل', 'ویرایش و XPath'],
                ['Expat (xml)', 'رویدادی', 'پردازش جریانی سبک'],
                ['XMLReader', 'جریانی', 'فایل‌های بسیار بزرگ'],
                ['SimpleXMLElement', 'شیء', 'خروجی SimpleXML'],
                ['LIBXML_NONET', 'پرچم امنیتی', 'جلوگیری از دسترسی شبکه']
            ]
        },
        code: {
            caption: 'خواندن یک سند XML با SimpleXML',
            lang: 'php',
            source: String.raw`<?php
$xml = '<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
    <book category="programming">
        <title>PHP Basics</title>
        <author>Sara</author>
        <price>25.50</price>
    </book>
    <book category="database">
        <title>MySQL Guide</title>
        <author>Ali</author>
        <price>30.00</price>
    </book>
</bookstore>';

$doc = simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET);

if ($doc === false) {
    echo "Invalid XML\n";
    exit(1);
}

echo "Root: " . $doc->getName() . "\n";
echo "Books: " . count($doc->book) . "\n";
echo "First title: " . $doc->book[0]->title . "\n";
echo "Expat available: " . (function_exists("xml_parser_create") ? "yes" : "no") . "\n";
echo "DOM available: " . (class_exists("DOMDocument") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Root: bookstore
Books: 2
First title: PHP Basics
Expat available: yes
DOM available: yes`
        },
        tip: 'برای خواندن فایل XML ناشناخته یا ارسالی کاربر از LIBXML_NONET استفاده کنید و خطاهای libxml را با libxml_use_internal_errors(true) جمع کنید تا از حملات XXE و نشت اطلاعات جلوگیری شود.'
    },
    {
        id: 'php-simplexml-parser',
        num: '71',
        title: 'PHP SimpleXML Parser',
        group: 'PHP XML',
        summary: 'SimpleXML یک API سبک و خوانا برای تبدیل XML به شیءهای PHP است. هر عنصر به ویژگی شیء، هر ویژگی XML به اندیس آرایه‌ای و متن عنصر به مقدار قابل تبدیل به رشته تبدیل می‌شود و می‌توان عناصر و ویژگی‌ها را اضافه یا تغییر داد.',
        points: [
            'simplexml_load_string رشتهٔ XML و simplexml_load_file فایل XML را به شیء SimpleXMLElement تبدیل می‌کنند.',
            'نام عناصر فرزند به‌صورت ویژگی شیء قابل دسترسی است: $library->book[0]->title.',
            'ویژگی‌های XML با اندیس رشته‌ای یا متد attributes() خوانده می‌شوند: $book["id"].',
            'برای افزودن فرزند از addChild و برای افزودن ویژگی از addAttribute استفاده می‌شود.',
            'با تکرار foreach روی عناصر می‌توان همهٔ فرزندان هم‌نام را پیمایش کرد و count تعداد آن‌ها را می‌دهد.',
            'در صورت خطا simplexml_load_string مقدار false برمی‌گرداند؛ خطاها را با libxml_get_errors بخوانید.',
            'برای جلوگیری از خطر امنیتی، پرچم LIBXML_NONET را مشخص کنید و داده‌های XML را از منابع نامعتبر باز نکنید.'
        ],
        table: {
            headers: ['عملیات', 'نحو', 'نکته'],
            rows: [
                ['بارگذاری رشته', 'simplexml_load_string($xml)', 'خروجی شیء یا false'],
                ['بارگذاری فایل', 'simplexml_load_file($path)', 'مسیر معتبر'],
                ['خواندن عنصر', '$xml->book[0]->title', 'ویژگی شیء'],
                ['خواندن ویژگی', '$book["id"]', 'یا attributes()'],
                ['افزودن فرزند', '$node->addChild("title", "x")', 'برمی‌گرداند فرزند جدید'],
                ['افزودن ویژگی', '$node->addAttribute("id", "3")', 'روی عنصر'],
                ['تعداد فرزندان', 'count($xml->book)', 'شمارش عناصر']
            ]
        },
        code: {
            caption: 'خواندن، تغییر و افزودن عنصر در SimpleXML',
            lang: 'php',
            source: String.raw`<?php
$xml = <<<XML
<?xml version="1.0" encoding="UTF-8"?>
<library>
    <book id="1" available="yes">
        <title>PHP Basics</title>
        <author>Sara</author>
    </book>
    <book id="2" available="no">
        <title>MySQL Guide</title>
        <author>Ali</author>
    </book>
</library>
XML;

$library = simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET);

echo "Root: " . $library->getName() . "\n";
echo "First book: " . $library->book[0]->title . "\n";
echo "First id: " . $library->book[0]["id"] . "\n";
echo "First available: " . $library->book[0]->attributes()->available . "\n";
echo "Second author: " . $library->book[1]->author . "\n";

$library->book[0]->title = "PHP Basics 2nd Edition";
echo "Updated: " . $library->book[0]->title . "\n";

$newBook = $library->addChild("book");
$newBook->addAttribute("id", "3");
$newBook->addAttribute("available", "yes");
$newBook->addChild("title", "XML Guide");
$newBook->addChild("author", "Mina");

echo "Books now: " . count($library->book) . "\n";
echo "New title: " . $library->book[2]->title . "\n";
echo "New author: " . $library->book[2]->author . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Root: library
First book: PHP Basics
First id: 1
First available: yes
Second author: Ali
Updated: PHP Basics 2nd Edition
Books now: 3
New title: XML Guide
New author: Mina`
        },
        tip: 'SimpleXML برای خواندن و تغییرات سبک عالی است، اما برای ویرایش‌های پیچیده، ادغام اسناد یا کار با فضای نام‌های متعدد، DOMDocument کنترل بیشتری می‌دهد.'
    },
    {
        id: 'php-simplexml-get',
        num: '72',
        title: 'PHP SimpleXML - Get',
        group: 'PHP XML',
        summary: 'برای خواندن مقادیر از یک سند XML با SimpleXML کافی است عناصر و ویژگی‌ها را با نحو شیء یا اندیس آرایه‌ای صدا بزنیم. XPath هم امکان جستجوی دقیق‌تر بر اساس مسیر و شرط را فراهم می‌کند.',
        points: [
            'مقدار متن یک عنصر با $book->title یا برای تبدیل صریح به رشته با (string) $book->title به دست می‌آید.',
            'ویژگی‌های یک عنصر با $book["id"] یا $book->attributes()->id خوانده می‌شوند.',
            'برای پیمایش همهٔ عناصر هم‌نام از foreach استفاده کنید: foreach ($catalog->product as $product).',
            'متد xpath مسیر یا شرط XPath را اجرا می‌کند و آرایه‌ای از SimpleXMLElementها برمی‌گرداند.',
            'اگر عنصر فرزندی با نام مشخص دارید، با ->-> زنجیره‌ای دسترسی بگیرید: $product->tags->tag[0].',
            'تابع‌های آرایه‌ای روی مجموعهٔ SimpleXML معمولاً نیاز به تبدیل دارند؛ با iterator_to_array یا array_map("strval", ...) کار کنید.',
            'برای فضای نام‌ها از children($namespace) و attributes($namespace) استفاده کنید و پیشوند را در XPath با registerNamespace ثبت نمایید.'
        ],
        table: {
            headers: ['کار', 'نحو', 'خروجی'],
            rows: [
                ['متن عنصر', '$book->title', 'SimpleXMLElement'],
                ['تبدیل به رشته', '(string) $book->title', 'string'],
                ['ویژگی', '$book["id"]', 'SimpleXMLElement'],
                ['پیمایش', 'foreach ($xml->book as $book)', 'تک‌تک عناصر'],
                ['جستجوی XPath', '$xml->xpath("//book/title")', 'آرایه'],
                ['نوع‌ریزی آرایه', 'array_map("strval", $list)', 'آرایهٔ رشته‌ها']
            ]
        },
        code: {
            caption: 'خواندن عناصر، ویژگی‌ها و XPath',
            lang: 'php',
            source: String.raw`<?php
$xml = <<<XML
<catalog>
    <product sku="P100">
        <name>Keyboard</name>
        <price currency="USD">49.90</price>
        <tags>
            <tag>electronics</tag>
            <tag>accessories</tag>
        </tags>
    </product>
    <product sku="P200">
        <name>Mouse</name>
        <price currency="USD">19.50</price>
        <tags>
            <tag>electronics</tag>
        </tags>
    </product>
</catalog>
XML;

$catalog = simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET);

foreach ($catalog->product as $product) {
    echo $product["sku"] . ": " . $product->name . " - " . $product->price
        . " " . $product->price["currency"] . "\n";
}

echo "First tag: " . $catalog->product[0]->tags->tag[0] . "\n";
echo "Tag count: " . count($catalog->product[0]->tags->tag) . "\n";

$names = $catalog->xpath("//product/name");
echo "XPath: " . implode(", ", array_map("strval", $names)) . "\n";

$first = $catalog->product[0];
echo "Name as string: " . (string) $first->name . "\n";
echo "SKU attr: " . (string) $first->attributes()->sku . "\n";

$prices = $catalog->xpath("//product[price > 20]/name");
echo "Over 20: " . implode(", ", array_map("strval", $prices)) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`P100: Keyboard - 49.90 USD
P200: Mouse - 19.50 USD
First tag: electronics
Tag count: 2
XPath: Keyboard, Mouse
Name as string: Keyboard
SKU attr: P100
Over 20: Keyboard`
        },
        tip: 'هنگام مقایسهٔ مقادیر SimpleXML با === حواستان باشد که شیء SimpleXMLElement با رشته برابر نیست؛ اول با (string) به رشته تبدیل کنید.'
    },
    {
        id: 'php-xml-expat',
        num: '73',
        title: 'PHP XML Expat Parser',
        group: 'PHP XML',
        summary: 'پردازشگر Expat یک تجزیه‌کنندهٔ رویدادمحور (Event-driven) است که XML را به‌صورت جریان می‌خواند و هنگام رسیدن به شروع عنصر، متن و پایان عنصر توابع callback را صدا می‌زند. این روش حافظهٔ کمی مصرف می‌کند و برای داده‌های بزرگ یا پردازش جریانی مناسب است.',
        points: [
            'xml_parser_create یک منبع پردازشگر می‌سازد و xml_parser_free آن را آزاد می‌کند.',
            'xml_set_element_handler دو تابع برای رویداد شروع و پایان عنصر ثبت می‌کند.',
            'xml_set_character_data_handler متن بین تگ‌ها را در callback تحویل می‌دهد؛ متن ممکن است در چند قطعه برسد.',
            'xml_parse داده را تجزیه می‌کند و در پایان یا خطا مقدار true یا false برمی‌گرداند.',
            'با XML_OPTION_CASE_FOLDING می‌توان تبدیل خودکار نام عناصر به حروف بزرگ را غیرفعال کرد.',
            'برای گزارش خطا از xml_get_error_code، xml_error_string و xml_get_current_line_number استفاده کنید.',
            'Expat برخلاف SimpleXML و DOM درخت نمی‌سازد، پس خودتان باید داده‌های مورد نیاز را هنگام رویدادها جمع‌آوری کنید.'
        ],
        table: {
            headers: ['تابع', 'نقش', 'نکته'],
            rows: [
                ['xml_parser_create', 'ساخت پردازشگر', 'کدگذاری پیش‌فرض UTF-8'],
                ['xml_set_element_handler', 'شروع/پایان عنصر', 'دو callback'],
                ['xml_set_character_data_handler', 'متن عنصر', 'ممکن است تکه‌تکه باشد'],
                ['xml_parse', 'تجزیه', 'true در موفقیت'],
                ['xml_get_error_code', 'کد خطا', 'همراه با خط'],
                ['xml_parser_free', 'آزادسازی', 'در پایان'],
                ['XML_OPTION_CASE_FOLDING', 'تبدیل حروف', '0 برای غیرفعال']
            ]
        },
        code: {
            caption: 'پردازش رویدادی XML با Expat',
            lang: 'php',
            source: String.raw`<?php
$xml = '<?xml version="1.0" encoding="UTF-8"?>
<catalog>
    <book id="1"><title>PHP Basics</title></book>
    <book id="2"><title>MySQL Guide</title></book>
</catalog>';

$parser = xml_parser_create();
xml_parser_set_option($parser, XML_OPTION_CASE_FOLDING, 0);

$currentId = "";
$titleText = "";
$inTitle = false;
$books = [];

xml_set_element_handler(
    $parser,
    function ($parser, $name, $attrs) use (&$currentId, &$titleText, &$inTitle) {
        if ($name === "book") {
            $currentId = $attrs["id"] ?? "";
        } elseif ($name === "title") {
            $inTitle = true;
            $titleText = "";
        }
    },
    function ($parser, $name) use (&$currentId, &$titleText, &$inTitle, &$books) {
        if ($name === "title" && $inTitle) {
            $inTitle = false;
            $books[] = $currentId . ": " . trim($titleText);
        }
    }
);

xml_set_character_data_handler(
    $parser,
    function ($parser, $data) use (&$inTitle, &$titleText) {
        if ($inTitle) {
            $titleText .= $data;
        }
    }
);

$ok = xml_parse($parser, $xml, true);
if (!$ok) {
    echo "Parse error: " . xml_error_string(xml_get_error_code($parser)) . "\n";
}
xml_parser_free($parser);

echo "Parsed: " . ($ok ? "yes" : "no") . "\n";
foreach ($books as $book) {
    echo $book . "\n";
}
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Parsed: yes
1: PHP Basics
2: MySQL Guide`
        },
        tip: 'در Expat متن هر عنصر ممکن است به چند callback تقسیم شود؛ همان‌طور که در مثال با جمع‌کردن $titleText انجام شده، متن را تا پایان عنصر جمع کنید و به اولین تکه اکتفا نکنید.'
    },
    {
        id: 'php-xml-dom',
        num: '74',
        title: 'PHP DOM Parser',
        group: 'PHP XML',
        summary: 'DOMDocument یک نمایش درختی کامل از سند XML در حافظه می‌سازد و امکان پیمایش، جستجو، افزودن و حذف گره‌ها و خروجی گرفتن دوباره را فراهم می‌کند. DOM برای ویرایش ساختاری XML و کار با XPath قدرتمندترین گزینه در PHP است.',
        points: [
            'DOMDocument با new DOMDocument("1.0", "UTF-8") ساخته می‌شود و loadXML یا load فایل را می‌خواند.',
            'پس از بارگذاری، documentElement ریشهٔ سند است و getElementsByTagName عناصر هم‌نام را برمی‌گرداند.',
            'متد getAttribute و setAttribute برای خواندن و نوشتن ویژگی‌ها و createElement و createTextNode برای ساخت گره استفاده می‌شوند.',
            'appendChild و removeChild ساختار درخت را تغییر می‌دهند و saveXML یا saveHTML خروجی می‌سازند.',
            'DOMXPath امکان جستجوی پیشرفته با مسیر، شرط و توابع XPath را می‌دهد.',
            'با LIBXML_NONET از بارگذاری شبکه‌ای جلوگیری کنید و خطای بارگذاری را بررسی نمایید.',
            'DOM حافظهٔ بیشتری از SimpleXML و Expat مصرف می‌کند، اما کنترل کامل روی ساختار سند دارد.'
        ],
        table: {
            headers: ['متد', 'کار', 'نمونه'],
            rows: [
                ['loadXML', 'بارگذاری رشته', 'loadXML($xml, LIBXML_NONET)'],
                ['getElementsByTagName', 'جستجو با نام', 'book'],
                ['getAttribute', 'خواندن ویژگی', 'id'],
                ['createElement', 'ساخت عنصر', 'createElement("title", "x")'],
                ['appendChild', 'افزودن فرزند', '$book->appendChild($title)'],
                ['saveXML', 'خروجی XML', 'رشتهٔ XML'],
                ['DOMXPath', 'جستجوی XPath', '$xpath->query("//book")']
            ]
        },
        code: {
            caption: 'پیمایش، افزودن و XPath با DOMDocument',
            lang: 'php',
            source: String.raw`<?php
$xml = '<?xml version="1.0" encoding="UTF-8"?>
<library>
    <book id="1"><title>PHP Basics</title></book>
    <book id="2"><title>MySQL Guide</title></book>
</library>';

$dom = new DOMDocument("1.0", "UTF-8");
$dom->preserveWhiteSpace = false;
$dom->formatOutput = true;

if (!$dom->loadXML($xml, LIBXML_NONET)) {
    echo "Invalid XML\n";
    exit(1);
}

$books = $dom->getElementsByTagName("book");
echo "Books: " . $books->length . "\n";

foreach ($books as $book) {
    $title = $book->getElementsByTagName("title")->item(0)->nodeValue;
    echo $book->getAttribute("id") . ": $title\n";
}

$newBook = $dom->createElement("book");
$newBook->setAttribute("id", "3");
$title = $dom->createElement("title", "XML Guide");
$newBook->appendChild($title);
$dom->documentElement->appendChild($newBook);

echo "After add: " . $dom->getElementsByTagName("book")->length . "\n";
echo "New title: " . $dom->getElementsByTagName("book")->item(2)
    ->getElementsByTagName("title")->item(0)->nodeValue . "\n";

$xpath = new DOMXPath($dom);
$found = $xpath->query('//book[@id="2"]/title');
echo "XPath: " . $found->item(0)->nodeValue . "\n";
echo "Saved length > 0: " . (strlen($dom->saveXML()) > 0 ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Books: 2
1: PHP Basics
2: MySQL Guide
After add: 3
New title: XML Guide
XPath: MySQL Guide
Saved length > 0: yes`
        },
        tip: 'برای خواندن فایل‌های XML بزرگ که فقط یک بار پیمایش می‌شوند XMLReader یا Expat کم‌مصرف‌تر است؛ DOM را وقتی به ویرایش کامل درخت نیاز دارید انتخاب کنید.'
    }
);
