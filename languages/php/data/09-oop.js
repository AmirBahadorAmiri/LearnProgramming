COURSE_LESSONS.push(
    {
        id: 'php-what-is-oop',
        num: '42',
        title: 'PHP What is OOP',
        group: 'PHP Object-Oriented Programming',
        summary: 'برنامه‌نویسی شیءگرا (OOP) روشی برای سازمان‌دهی کد بر اساس اشیای دنیای واقعی است. هر شیء داده‌ها (ویژگی‌ها) و رفتارها (متدها) را در کنار هم نگه می‌دارد و کلاس نقش نقشهٔ ساخت آن شیء را دارد.',
        points: [
            'کلاس (Class) قالب یا نقشه‌ای است که ویژگی‌ها و متدهای مشترک را تعریف می‌کند.',
            'شیء (Object) نمونه‌ای ساخته‌شده از کلاس است و داده‌های مستقل خود را دارد.',
            'چهار ستون اصلی OOP عبارت‌اند از کپسوله‌سازی، وراثت، چندریختی و انتزاع.',
            'کپسوله‌سازی داده‌ها را پشت متدها پنهان می‌کند و دسترسی را کنترل می‌نماید.',
            'وراثت اجازه می‌دهد کلاس جدید ویژگی‌ها و رفتارهای کلاس دیگری را به ارث ببرد.',
            'چندریختی یعنی یک متد مشترک در کلاس‌های مختلف رفتار متفاوتی داشته باشد.',
            'OOP برای پروژه‌های بزرگ و متوسط کد را خواناتر، قابل نگهداری‌تر و قابل تست‌تر می‌کند.'
        ],
        table: {
            headers: ['مفهوم', 'معنی', 'مثال'],
            rows: [
                ['Class', 'نقشهٔ ساخت', 'class Car { ... }'],
                ['Object', 'نمونهٔ ساخته‌شده', '$car = new Car("Toyota")'],
                ['Property', 'دادهٔ شیء', '$car->speed'],
                ['Method', 'رفتار شیء', '$car->accelerate(60)'],
                ['Encapsulation', 'کنترل دسترسی', 'private و public'],
                ['Inheritance', 'ارث‌بری', 'class SportsCar extends Car']
            ]
        },
        code: {
            caption: 'یک کلاس ساده و ساخت شیء',
            lang: 'php',
            source: String.raw`<?php
class Car
{
    public string $brand;
    public int $speed = 0;

    public function __construct(string $brand)
    {
        $this->brand = $brand;
    }

    public function accelerate(int $amount): void
    {
        $this->speed += $amount;
    }

    public function describe(): string
    {
        return "$this->brand is going {$this->speed} km/h";
    }
}

$car = new Car("Toyota");
$car->accelerate(60);
echo $car->describe() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Toyota is going 60 km/h`
        },
        tip: 'OOP هدف نیست، ابزار است؛ برای اسکریپت‌های کوچک ممکن است کد رویه‌ای ساده‌تر باشد، اما در پروژه‌های بزرگ کلاس‌ها مرز مسئولیت‌ها را روشن می‌کنند.'
    },
    {
        id: 'php-classes-objects',
        num: '43',
        title: 'PHP Classes/Objects',
        group: 'PHP Object-Oriented Programming',
        summary: 'با کلیدواژهٔ class یک کلاس تعریف می‌کنیم و با new از آن شیء می‌سازیم. ویژگی‌ها با $this->property در متدها قابل دسترسی‌اند و هر شیء نسخهٔ مستقل خود از ویژگی‌ها را دارد.',
        points: [
            'کلاس با class Name { ... } تعریف می‌شود و نام کلاس‌ها معمولاً با حرف بزرگ شروع می‌شود.',
            'با new ClassName() یک شیء جدید ساخته می‌شود و می‌توان برای هر شیء ویژگی‌های متفاوت تنظیم کرد.',
            'ویژگی‌ها در PHP 7.4 به بعد می‌توانند نوع مشخص داشته باشند: public string $title;',
            'داخل متدها با $this به ویژگی‌ها و متدهای همان شیء دسترسی داریم.',
            'عبارت instanceof بررسی می‌کند که یک شیء نمونهٔ کدام کلاس است.',
            'دو شیء ساخته‌شده از یک کلاس مستقل‌اند و تغییر یکی روی دیگری اثر نمی‌گذارد.',
            'چالش کد: کلاس Student با نام و نمره بسازید، دو نمونه ایجاد کنید و میانگین نمره‌ها را چاپ کنید.'
        ],
        table: {
            headers: ['عملیات', 'ساختار', 'نتیجه'],
            rows: [
                ['تعریف کلاس', 'class Book { ... }', 'نقشهٔ ساخت'],
                ['ساخت شیء', '$book = new Book();', 'نمونهٔ جدید'],
                ['دسترسی به ویژگی', '$book->title', 'خواندن یا نوشتن'],
                ['فراخوانی متد', '$book->info()', 'اجرای رفتار'],
                ['بررسی نوع', '$book instanceof Book', 'true یا false'],
                ['ویژگی نوع‌دار', 'public string $title;', 'PHP 7.4+']
            ]
        },
        code: {
            caption: 'ساخت دو شیء مستقل از یک کلاس',
            lang: 'php',
            source: String.raw`<?php
class Book
{
    public string $title;
    public string $author;
    public int $pages;

    public function info(): string
    {
        return "$this->title by $this->author ($this->pages pages)";
    }
}

$first = new Book();
$first->title = "C++ Primer";
$first->author = "Lippman";
$first->pages = 800;

$second = new Book();
$second->title = "Effective PHP";
$second->author = "Sara";
$second->pages = 320;

echo $first->info() . "\n";
echo $second->info() . "\n";

$first->pages = 900;
echo "Updated: " . $first->pages . "\n";
echo "Second pages: " . $second->pages . "\n";
echo "Same class: " . ($first instanceof Book ? "yes" : "no") . "\n";
echo "Same object: " . ($first === $second ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`C++ Primer by Lippman (800 pages)
Effective PHP by Sara (320 pages)
Updated: 900
Second pages: 320
Same class: yes
Same object: no`
        },
        tip: 'ویژگی‌هایی که در سازنده مقدار می‌گیرند را حتماً مقداردهی کنید؛ دسترسی به ویژگی نوع‌دارِ مقداردهی‌نشده خطای Fatal error می‌دهد.'
    },
    {
        id: 'php-constructor',
        num: '44',
        title: 'PHP Constructor',
        group: 'PHP Object-Oriented Programming',
        summary: 'سازنده (Constructor) متد ویژه‌ای به نام __construct است که هنگام ساخت شیء با new به‌صورت خودکار اجرا می‌شود. از آن برای مقداردهی اولیهٔ ویژگی‌ها و تضمین وضعیت معتبر شیء استفاده می‌کنیم.',
        points: [
            '__construct هنگام new ClassName() به‌صورت خودکار و پیش از دسترسی به شیء اجرا می‌شود.',
            'سازنده می‌تواند پارامتر و مقدار پیش‌فرض داشته باشد، اما مقدار بازگشتی ندارد.',
            'از PHP 8 به بعد Constructor Property Promotion امکان تعریف و مقداردهی ویژگی‌ها را در امضای سازنده کوتاه می‌کند.',
            'سازنده می‌تواند اعتبارسنجی انجام دهد و در صورت مقدار نامعتبر استثنا پرتاب کند.',
            'در کلاس فرزند می‌توان با parent::__construct(...) سازندهٔ کلاس پدر را صدا زد.',
            'سازنده را می‌توان private کرد و با متد استاتیک کارخانه‌ای شیء ساخت (الگوی Factory).',
            'چالش کد: کلاس Rectangle با عرض و ارتفاع و متدی برای مساحت و محیط بسازید.'
        ],
        table: {
            headers: ['ویژگی', 'توضیح', 'نمونه'],
            rows: [
                ['نام متد', '__construct', 'دو زیرخط در ابتدا'],
                ['زمان اجرا', 'هنگام new', 'خودکار'],
                ['مقدار بازگشتی', 'ندارد', 'بدون return مقدار'],
                ['پارامتر پیش‌فرض', 'مقدار اولیه', 'int $qty = 1'],
                ['Promotion', 'تعریف ویژگی در امضا', 'public string $name'],
                ['سازندهٔ پدر', 'فراخوانی دستی', 'parent::__construct()']
            ]
        },
        code: {
            caption: 'سازنده، مقدار پیش‌فرض و property promotion',
            lang: 'php',
            source: String.raw`<?php
class Product
{
    public string $name;
    public float $price;
    public int $quantity;

    public function __construct(string $name, float $price, int $quantity = 1)
    {
        $this->name = $name;
        $this->price = $price;
        $this->quantity = $quantity;
    }

    public function total(): float
    {
        return $this->price * $this->quantity;
    }
}

$pen = new Product("Pen", 2.5, 4);
$book = new Product("Book", 15.0);

echo $pen->name . ": " . number_format($pen->total(), 2) . "\n";
echo $book->name . ": " . number_format($book->total(), 2) . "\n";

class Point
{
    public function __construct(public int $x = 0, public int $y = 0)
    {
    }
}

$point = new Point(3, 4);
echo "Point: {$point->x}, {$point->y}\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Pen: 10.00
Book: 15.00
Point: 3, 4`
        },
        tip: 'از constructor promotion برای ویژگی‌های ساده استفاده کنید، اما منطق طولانی مقداردهی یا اعتبارسنجی را در بدنهٔ سازنده نگه دارید تا خوانایی حفظ شود.'
    },
    {
        id: 'php-destructor',
        num: '45',
        title: 'PHP Destructor',
        group: 'PHP Object-Oriented Programming',
        summary: 'مخرب (Destructor) متد ویژه‌ای به نام __destruct است که وقتی شیء دیگر ارجاعی ندارد یا اسکریپت به پایان می‌رسد اجرا می‌شود. از آن برای آزادسازی منابع مانند بستن فایل یا ثبت لاگ پایانی استفاده می‌کنیم.',
        points: [
            '__destruct وقتی اجرا می‌شود که شمارندهٔ ارجاع شیء به صفر برسد یا اسکریپت تمام شود.',
            'مخرب پارامتر نمی‌گیرد و نباید مقدار برگرداند.',
            'با unset($object) یا خروج از دامنهٔ متغیر می‌توان اجرای مخرب را زودتر فعال کرد.',
            'ترتیب اجرای مخرب‌ها در پایان اسکریپت معمولاً برعکس ترتیب ساخت شیءهاست.',
            'در PHP مخرب برای مدیریت حافظه لازم نیست، اما برای بستن منابع خارجی مفید است.',
            'از انجام کارهای سنگین یا پرتاب استثنا در مخرب خودداری کنید؛ ممکن است در زمان خاموشی اسکریپت اجرا شود.',
            'در چرخه‌های ارجاعی، مخرب ممکن است تا زمان جمع‌آوری زباله به تأخیر بیفتد.'
        ],
        table: {
            headers: ['رویداد', 'زمان اجرای __destruct', 'نکته'],
            rows: [
                ['پایان اسکریپت', 'خودکار', 'برای همهٔ شیءهای باقی‌مانده'],
                ['unset($obj)', 'شمارندهٔ ارجاع صفر شود', 'معمولاً همان لحظه'],
                ['خروج از تابع', 'متغیر محلی از بین برود', 'زودتر از پایان اسکریپت'],
                ['بازنویسی متغیر', 'مقدار قبلی رها شود', 'در صورت نبود ارجاع دیگر'],
                ['چرخهٔ ارجاعی', 'با جمع‌آوری زباله', 'زمان دقیق تضمین‌شده نیست']
            ]
        },
        code: {
            caption: 'ترتیب اجرای سازنده و مخرب',
            lang: 'php',
            source: String.raw`<?php
class Logger
{
    private string $name;

    public function __construct(string $name)
    {
        $this->name = $name;
        echo "Start: {$this->name}\n";
    }

    public function __destruct()
    {
        echo "Stop: {$this->name}\n";
    }
}

function run()
{
    $logger = new Logger("request");
    echo "Working...\n";
}

$main = new Logger("main");
run();
echo "End of script\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Start: main
Start: request
Working...
Stop: request
End of script
Stop: main`
        },
        tip: 'برای آزادسازی فوری منابع از unset یا بلوک try/finally استفاده کنید و به زمان اجرای دقیق مخرب در پایان اسکریپت تکیه نکنید.'
    },
    {
        id: 'php-access-modifiers',
        num: '46',
        title: 'PHP Access Modifiers',
        group: 'PHP Object-Oriented Programming',
        summary: 'سطح دسترسی اعضا با کلیدواژه‌های public، protected و private تعیین می‌شود. این کلیدواژه‌ها پایهٔ کپسوله‌سازی هستند و مشخص می‌کنند کدام ویژگی‌ها و متدها از بیرون کلاس یا از کلاس‌های فرزند قابل دسترسی‌اند.',
        points: [
            'public از همه‌جا قابل دسترسی است و مقدار پیش‌فرض اعضای کلاس در PHP است.',
            'protected فقط از داخل همان کلاس و کلاس‌های فرزند قابل دسترسی است.',
            'private فقط از داخل همان کلاس قابل دسترسی است و کلاس فرزند به آن دسترسی مستقیم ندارد.',
            'برای دسترسی کنترل‌شده به ویژگی‌های private از getter و setter یا متدهای منطقی استفاده کنید.',
            'ویژگی‌ها و متدها می‌توانند نوع و مقدار پیش‌فرض داشته باشند.',
            'از PHP 8.1 ویژگی readonly فقط یک بار در سازنده قابل مقداردهی است و پس از آن تغییر نمی‌کند.',
            'کپسوله‌سازی از تغییرات ناخواسته جلوگیری می‌کند و تغییر پیاده‌سازی داخلی را بدون شکستن کد بیرونی ممکن می‌سازد.'
        ],
        table: {
            headers: ['سطح دسترسی', 'داخل کلاس', 'کلاس فرزند', 'بیرون کلاس'],
            rows: [
                ['public', 'بله', 'بله', 'بله'],
                ['protected', 'بله', 'بله', 'خیر'],
                ['private', 'بله', 'خیر', 'خیر'],
                ['readonly', 'بله', 'بله', 'فقط خواندن'],
                ['default', 'public', 'public', 'public']
            ]
        },
        code: {
            caption: 'public، protected و private در عمل',
            lang: 'php',
            source: String.raw`<?php
class BankAccount
{
    private float $balance = 0.0;
    protected string $owner;

    public function __construct(string $owner, float $initial = 0)
    {
        $this->owner = $owner;
        $this->balance = $initial;
    }

    public function deposit(float $amount): void
    {
        if ($amount > 0) {
            $this->balance += $amount;
        }
    }

    public function getBalance(): float
    {
        return $this->balance;
    }

    protected function currency(): string
    {
        return "USD";
    }
}

class SavingsAccount extends BankAccount
{
    public function summary(): string
    {
        return $this->owner . ": " . number_format($this->getBalance(), 2) . " " . $this->currency();
    }
}

$account = new SavingsAccount("Sara", 100);
$account->deposit(50);
echo $account->summary() . "\n";
echo "Balance: " . number_format($account->getBalance(), 2) . "\n";
// echo $account->balance; // Fatal error: private property
echo "Direct private access would fail\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Sara: 150.00 USD
Balance: 150.00
Direct private access would fail`
        },
        tip: 'ویژگی‌ها را تا حد امکان private یا protected نگه دارید و فقط متدهای لازم را public کنید؛ سطح دسترسی هر عضوی را بر اساس کمترین نیاز انتخاب کنید.'
    },
    {
        id: 'php-inheritance',
        num: '47',
        title: 'PHP Inheritance',
        group: 'PHP Object-Oriented Programming',
        summary: 'وراثت به کلاسی اجازه می‌دهد از کلاس دیگری ارث ببرد و ویژگی‌ها و متدهای آن را بازاستفاده یا بازنویسی کند. کلاس فرزند با extends تعریف می‌شود و می‌تواند با parent:: به پیاده‌سازی کلاس پدر دسترسی داشته باشد.',
        points: [
            'PHP فقط از وراثت تک‌والدینی پشتیبانی می‌کند؛ هر کلاس فقط از یک کلاس extends می‌کند.',
            'کلاس فرزند اعضای public و protected کلاس پدر را به ارث می‌برد، اما به private دسترسی مستقیم ندارد.',
            'با تعریف متدی با همان نام در کلاس فرزند، متد پدر بازنویسی (override) می‌شود.',
            'برای فراخوانی نسخهٔ پدر از parent::methodName() استفاده می‌کنیم.',
            'کلیدواژهٔ final جلوی ارث‌بری از کلاس یا بازنویسی متد را می‌گیرد.',
            'با instanceof می‌توان بررسی کرد که شیء نمونهٔ کلاس پدر هم هست یا نه.',
            'چالش کد: کلاس Shape با متد area و کلاس‌های Rectangle و Circle را با بازنویسی پیاده‌سازی کنید.'
        ],
        table: {
            headers: ['مفهوم', 'ساختار', 'توضیح'],
            rows: [
                ['وراثت', 'class Dog extends Animal', 'یک والد'],
                ['بازنویسی', 'هم‌نام با متد پدر', 'override'],
                ['فراخوانی پدر', 'parent::speak()', 'استفاده از نسخهٔ والد'],
                ['نهایی کردن', 'final class / final function', 'قابل ارث‌بری یا بازنویسی نیست'],
                ['بررسی نوع', '$dog instanceof Animal', 'true'],
                ['چندریختی', 'متد مشترک با رفتار متفاوت', 'Dog و Cat']
            ]
        },
        code: {
            caption: 'وراثت، بازنویسی و parent::',
            lang: 'php',
            source: String.raw`<?php
class Animal
{
    public function __construct(protected string $name)
    {
    }

    public function speak(): string
    {
        return "$this->name makes a sound";
    }

    public function describe(): string
    {
        return $this->name . " says: " . $this->speak();
    }
}

class Dog extends Animal
{
    public function speak(): string
    {
        return "$this->name barks";
    }

    public function fetch(): string
    {
        return "$this->name fetches the ball";
    }
}

class Cat extends Animal
{
    public function speak(): string
    {
        return "$this->name meows";
    }
}

class Puppy extends Dog
{
    public function speak(): string
    {
        return parent::speak() . " softly";
    }
}

$dog = new Dog("Rex");
$cat = new Cat("Mia");

echo $dog->describe() . "\n";
echo $cat->describe() . "\n";
echo $dog->fetch() . "\n";
echo "Dog is Animal: " . ($dog instanceof Animal ? "yes" : "no") . "\n";
echo "Cat is Dog: " . ($cat instanceof Dog ? "yes" : "no") . "\n";
echo "Generic: " . (new Animal("Generic"))->speak() . "\n";
echo "Puppy: " . (new Puppy("Max"))->speak() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Rex says: Rex barks
Mia says: Mia meows
Rex fetches the ball
Dog is Animal: yes
Cat is Dog: no
Generic: Generic makes a sound
Puppy: Max barks softly`
        },
        tip: 'وراثت را فقط وقتی به کار ببرید که رابطهٔ «هست یک» واقعی وجود دارد؛ برای اشتراک کد بدون این رابطه، ترکیب (composition) یا trait معمولاً بهتر است.'
    },
    {
        id: 'php-oop-constants',
        num: '48',
        title: 'PHP Constants',
        group: 'PHP Object-Oriented Programming',
        summary: 'ثابت‌های کلاس مقادیری هستند که به کلاس وابسته‌اند و بدون ساخت شیء با عملگر :: قابل دسترسی‌اند. برخلاف ویژگی‌ها با $ شروع نمی‌شوند، با const تعریف می‌شوند و پس از تعریف تغییر نمی‌کنند.',
        points: [
            'ثابت کلاس با const NAME = value; در بدنهٔ کلاس تعریف می‌شود و بدون $ است.',
            'دسترسی از بیرون با ClassName::NAME و از داخل با self::NAME یا static::NAME انجام می‌شود.',
            'ثابت‌های کلاس می‌توانند سطح دسترسی public، protected یا private داشته باشند.',
            'از PHP 8.1 می‌توان ثابت را final کرد تا کلاس فرزند نتواند آن را بازنویسی کند.',
            'اینترفیس‌ها و traitها نیز می‌توانند ثابت تعریف کنند.',
            'برای دسترسی پویا به نام ثابت از constant("ClassName::NAME") استفاده می‌شود.',
            'ثابت‌های کلاس برای مقادیر پیکربندی ثابت و شناسه‌هایی که به هیچ نمونه‌ای وابسته نیستند مناسب‌اند.'
        ],
        table: {
            headers: ['محل', 'نحوهٔ تعریف', 'نحوهٔ دسترسی'],
            rows: [
                ['کلاس', 'public const VERSION = "1.0";', 'Config::VERSION'],
                ['داخل کلاس', 'const APP = "Demo";', 'self::APP'],
                ['داخل کلاس فرزند', 'ارث‌بری از والد', 'self::APP یا static::APP'],
                ['private', 'private const SECRET = 1;', 'فقط داخل همان کلاس'],
                ['final', 'final const NAME = "x";', 'قابل بازنویسی نیست'],
                ['اینترفیس', 'interface I { const X = 1; }', 'I::X']
            ]
        },
        code: {
            caption: 'ثابت‌های کلاس و دسترسی به آن‌ها',
            lang: 'php',
            source: String.raw`<?php
class Config
{
    public const APP_NAME = "LearnProgramming";
    public const VERSION = "1.0";
    protected const ENV = "production";

    public static function info(): string
    {
        return self::APP_NAME . " v" . self::VERSION . " (" . self::ENV . ")";
    }
}

class ChildConfig extends Config
{
    public function env(): string
    {
        return self::ENV;
    }
}

echo Config::APP_NAME . "\n";
echo Config::VERSION . "\n";
echo Config::info() . "\n";
echo (new ChildConfig())->env() . "\n";
echo "Class constant exists: " . (defined("Config::APP_NAME") ? "yes" : "no") . "\n";
echo "via constant(): " . constant("Config::VERSION") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`LearnProgramming
1.0
LearnProgramming v1.0 (production)
production
Class constant exists: yes
via constant(): 1.0`
        },
        tip: 'برای ثابت‌های کلاس از نام‌های بزرگ و معنادار استفاده کنید و در کلاس‌های قابل گسترش به‌جای self:: از static:: استفاده کنید تا کلاس فرزند بتواند مقدار را بازنویسی کند.'
    },
    {
        id: 'php-abstract-classes',
        num: '49',
        title: 'PHP Abstract Classes',
        group: 'PHP Object-Oriented Programming',
        summary: 'کلاس انتزاعی کلاسی است که مستقیماً نمی‌توان از آن شیء ساخت و به‌عنوان پایهٔ کلاس‌های دیگر طراحی شده است. می‌تواند متدهای انتزاعی بدون پیاده‌سازی داشته باشد که کلاس‌های فرزند موظف به پیاده‌سازی آن‌ها هستند.',
        points: [
            'کلاس انتزاعی با abstract class تعریف می‌شود و نمی‌توان با new از آن نمونه ساخت.',
            'متد انتزاعی با abstract public function name(...); اعلام می‌شود و بدنه ندارد.',
            'کلاس فرزند باید همهٔ متدهای انتزاعی والد را با سازگاری امضا پیاده‌سازی کند.',
            'کلاس انتزاعی می‌تواند سازنده، ویژگی، متدهای کامل و متدهای استاتیک داشته باشد.',
            'ترکیب متدهای انتزاعی و متدهای آماده الگوی متد قالب (Template Method) را ممکن می‌کند.',
            'اگر کلاس فرزند همهٔ متدهای انتزاعی را پیاده‌سازی نکند، خودش هم باید abstract باشد.',
            'تفاوت اصلی با اینترفیس در این است که کلاس انتزاعی می‌تواند حالت و پیاده‌سازی مشترک داشته باشد.'
        ],
        table: {
            headers: ['ویژگی', 'کلاس انتزاعی', 'اینترفیس'],
            rows: [
                ['ساخت شیء', 'ممکن نیست', 'ممکن نیست'],
                ['پیاده‌سازی متد', 'می‌تواند داشته باشد', 'خیر (فقط امضا)'],
                ['ویژگی', 'می‌تواند داشته باشد', 'ندارد'],
                ['وراثت چندگانه', 'خیر، فقط یک کلاس', 'بله، چند اینترفیس'],
                ['سازنده', 'دارد', 'ندارد'],
                ['کاربرد', 'کد مشترک + قرارداد', 'فقط قرارداد']
            ]
        },
        code: {
            caption: 'شکل‌ها با کلاس انتزاعی',
            lang: 'php',
            source: String.raw`<?php
abstract class Shape
{
    public function __construct(protected string $name)
    {
    }

    abstract public function area(): float;

    public function describe(): string
    {
        return $this->name . " area: " . number_format($this->area(), 2);
    }
}

class Rectangle extends Shape
{
    public function __construct(private float $width, private float $height)
    {
        parent::__construct("Rectangle");
    }

    public function area(): float
    {
        return $this->width * $this->height;
    }
}

class Circle extends Shape
{
    public function __construct(private float $radius)
    {
        parent::__construct("Circle");
    }

    public function area(): float
    {
        return M_PI * $this->radius ** 2;
    }
}

$shapes = [new Rectangle(4, 5), new Circle(3)];
foreach ($shapes as $shape) {
    echo $shape->describe() . "\n";
}

echo "Circle area: " . round((new Circle(3))->area(), 2) . "\n";
echo "Rectangle is Shape: " . (new Rectangle(1, 2) instanceof Shape ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Rectangle area: 20.00
Circle area: 28.27
Circle area: 28.27
Rectangle is Shape: yes`
        },
        tip: 'اگر کلاس والد فقط قرارداد می‌دهد و هیچ کد یا حالتی ندارد، اینترفیس انتخاب بهتری است؛ کلاس انتزاعی وقتی ارزش دارد که کد مشترک واقعی وجود داشته باشد.'
    },
    {
        id: 'php-interfaces',
        num: '50',
        title: 'PHP Interfaces',
        group: 'PHP Object-Oriented Programming',
        summary: 'اینترفیس قراردادی است که کلاس پیاده‌ساز موظف به رعایت آن است. اینترفیس فقط امضای متدهای public و ثابت‌ها را تعریف می‌کند و یک کلاس می‌تواند چندین اینترفیس را هم‌زمان پیاده‌سازی کند.',
        points: [
            'اینترفیس با interface Name { ... } تعریف می‌شود و با implements در کلاس استفاده می‌گردد.',
            'همهٔ متدهای اینترفیس باید public باشند؛ متد protected یا private در اینترفیس معنا ندارد.',
            'کلاس می‌تواند چند اینترفیس را با کاما پیاده‌سازی کند: implements A, B.',
            'کلاس پیاده‌ساز باید همهٔ متدهای اینترفیس را با امضای سازگار تعریف کند.',
            'از اینترفیس نمی‌توان شیء ساخت، اما می‌توان با instanceof بررسی کرد که شیء آن قرارداد را رعایت می‌کند.',
            'اینترفیس‌ها چندریختی و تزریق وابستگی را ساده می‌کنند و تست کد را با mock آسان‌تر می‌سازند.',
            'می‌توان اینترفیس‌ها را توسعه داد: interface A extends B, C.'
        ],
        table: {
            headers: ['قابلیت', 'اینترفیس', 'کلاس'],
            rows: [
                ['تعریف', 'interface I', 'class C implements I'],
                ['متد', 'فقط امضای public', 'پیاده‌سازی کامل'],
                ['ویژگی', 'ندارد', 'دارد'],
                ['سازنده', 'ندارد', 'دارد'],
                ['تعداد پیاده‌سازی', 'چند اینترفیس', 'یک کلاس والد'],
                ['ثابت', 'دارد', 'دارد']
            ]
        },
        code: {
            caption: 'اینترفیس پرداخت و قابلیت بازگشت وجه',
            lang: 'php',
            source: String.raw`<?php
interface PaymentMethod
{
    public function pay(float $amount): string;
}

interface Refundable
{
    public function refund(float $amount): string;
}

class CreditCard implements PaymentMethod, Refundable
{
    public function __construct(private string $number)
    {
    }

    public function pay(float $amount): string
    {
        return "Paid " . number_format($amount, 2) . " with card ending " . substr($this->number, -4);
    }

    public function refund(float $amount): string
    {
        return "Refunded " . number_format($amount, 2) . " to card " . substr($this->number, -4);
    }
}

class Cash implements PaymentMethod
{
    public function pay(float $amount): string
    {
        return "Paid " . number_format($amount, 2) . " in cash";
    }
}

$methods = [new CreditCard("1234567890123456"), new Cash()];

foreach ($methods as $method) {
    echo $method->pay(25000) . "\n";
    if ($method instanceof Refundable) {
        echo $method->refund(5000) . "\n";
    }
}

echo "Cash refundable: " . (new Cash() instanceof Refundable ? "yes" : "no") . "\n";
echo "Card is PaymentMethod: " . ($methods[0] instanceof PaymentMethod ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Paid 25,000.00 with card ending 3456
Refunded 5,000.00 to card 3456
Paid 25,000.00 in cash
Cash refundable: no
Card is PaymentMethod: yes`
        },
        tip: 'نام اینترفیس را بر اساس قابلیت انتخاب کنید، مانند Refundable یا Printable، تا کد مثل یک جمله خوانده شود و وابستگی کلاس‌ها به قرارداد مشخص باشد.'
    },
    {
        id: 'php-traits',
        num: '51',
        title: 'PHP Traits',
        group: 'PHP Object-Oriented Programming',
        summary: 'Traitها قطعه‌کدهای قابل استفادهٔ مجدد هستند که متدها و ویژگی‌ها را بدون نیاز به وراثت به کلاس‌ها اضافه می‌کنند. PHP از وراثت چندگانه پشتیبانی نمی‌کند، اما یک کلاس می‌تواند چند trait را هم‌زمان استفاده کند.',
        points: [
            'trait با کلیدواژهٔ trait تعریف می‌شود و در کلاس با use TraitName; استفاده می‌گردد.',
            'یک کلاس می‌تواند چند trait را هم‌زمان با کاما استفاده کند: use Logger, Timestamps;',
            'Traitها قابل نمونه‌سازی نیستند و متدهایشان مانند کپی درون کلاس رفتار می‌کند.',
            'اگر دو trait متد هم‌نام داشته باشند، باید با insteadof مشخص کنیم کدام انتخاب شود و با as نام مستعار بسازیم.',
            'اولویت حل تضاد: متد تعریف‌شده در خود کلاس بر trait، و trait بر متد ارث‌بری‌شده از والد اولویت دارد.',
            'Traitها می‌توانند متد abstract و static و ویژگی داشته باشند و به $this دسترسی دارند.',
            'برای قابلیت‌های افقی مانند لاگ، اعتبارسنجی و Timestamps بهتر از ارث‌بری عمودیاند.'
        ],
        table: {
            headers: ['مفهوم', 'نحو', 'نکته'],
            rows: [
                ['تعریف', 'trait Logger { ... }', 'قابل نمونه‌سازی نیست'],
                ['استفاده', 'use Logger;', 'درون کلاس'],
                ['چند trait', 'use Logger, Timestamps;', 'با کاما'],
                ['حل تضاد', 'A::hello insteadof B;', 'انتخاب نسخهٔ A'],
                ['نام مستعار', 'B::hello as helloB;', 'دسترسی با نام دیگر'],
                ['اولویت', 'کلاس > trait > والد', 'ترتیب حل تضاد']
            ]
        },
        code: {
            caption: 'استفاده از trait و حل تضاد نام',
            lang: 'php',
            source: String.raw`<?php
trait Logger
{
    public function log(string $message): void
    {
        echo "[" . strtoupper($this->name) . "] $message\n";
    }
}

trait Timestamps
{
    public function createdAt(): string
    {
        return "2024-01-01 00:00:00";
    }
}

class User
{
    use Logger, Timestamps;

    public function __construct(public string $name)
    {
    }
}

class Order
{
    use Logger;

    public function __construct(public string $name)
    {
    }
}

$user = new User("sara");
$user->log("Profile updated");
echo "Created: " . $user->createdAt() . "\n";

$order = new Order("order-101");
$order->log("Payment received");

trait A
{
    public function hello(): string
    {
        return "A";
    }
}

trait B
{
    public function hello(): string
    {
        return "B";
    }
}

class Combined
{
    use A, B {
        A::hello insteadof B;
        B::hello as helloB;
    }
}

$c = new Combined();
echo "A: " . $c->hello() . ", B: " . $c->helloB() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`[SARA] Profile updated
Created: 2024-01-01 00:00:00
[ORDER-101] Payment received
A: A, B: B`
        },
        tip: 'Trait را برای قطعه‌های کوچک و افقی نگه دارید؛ اگر trait به تعداد زیادی ویژگی داخلی کلاس وابسته شد، احتمالاً بهتر است آن را به کلاس مستقل و ترکیب (composition) منتقل کنید.'
    },
    {
        id: 'php-static-methods',
        num: '52',
        title: 'PHP Static Methods',
        group: 'PHP Object-Oriented Programming',
        summary: 'متد استاتیک به شیء خاصی وابسته نیست و بدون ساخت نمونه با ClassName::method() فراخوانی می‌شود. این متدها به $this دسترسی ندارند و فقط می‌توانند از ویژگی‌ها و متدهای استاتیک استفاده کنند.',
        points: [
            'متد استاتیک با کلیدواژهٔ static تعریف می‌شود: public static function name().',
            'فراخوانی از بیرون با ClassName::method() و از داخل کلاس با self::method() انجام می‌شود.',
            'در متد استاتیک $this وجود ندارد، بنابراین نمی‌توان به ویژگی‌های غیراستاتیک دسترسی داشت.',
            'در PHP 8 فراخوانی متد غیراستاتیک به‌صورت استاتیک خطای Error می‌دهد.',
            'self:: به کلاسی که کد در آن نوشته شده اشاره می‌کند و static:: به کلاس فراخوانی‌کننده (late static binding).',
            'متدهای استاتیک برای توابع کمکی، کارخانه‌های ساخت شیء (named constructors) و شمارنده‌ها مفیدند.',
            'چالش کد: کلاس StringHelper با متد استاتیک reverseWords برای برعکس کردن ترتیب کلمات بنویسید.'
        ],
        table: {
            headers: ['مفهوم', 'نحو', 'نکته'],
            rows: [
                ['تعریف', 'public static function f()', 'بدون $this'],
                ['فراخوانی بیرون', 'Class::f()', 'بدون new'],
                ['فراخوانی داخل', 'self::f()', 'یا static::f()'],
                ['دسترسی ویژگی', 'self::$prop', 'فقط استاتیک'],
                ['Late static binding', 'static::class', 'کلاس فراخواننده'],
                ['کاربرد', 'Factory / Helper', 'مثال: fromString()']
            ]
        },
        code: {
            caption: 'متدهای استاتیک و شمارنده',
            lang: 'php',
            source: String.raw`<?php
class MathHelper
{
    public static function square(int $n): int
    {
        return $n * $n;
    }

    public static function maxOf(array $values): int
    {
        return max($values);
    }
}

echo "Square: " . MathHelper::square(6) . "\n";
echo "Max: " . MathHelper::maxOf([4, 9, 2]) . "\n";

class Counter
{
    private static int $count = 0;

    public static function increment(): int
    {
        return ++self::$count;
    }

    public static function getCount(): int
    {
        return self::$count;
    }
}

echo "Count 1: " . Counter::increment() . "\n";
echo "Count 2: " . Counter::increment() . "\n";
echo "Total: " . Counter::getCount() . "\n";

class ChildCounter extends Counter
{
    public static function parentCount(): int
    {
        return parent::getCount();
    }
}

echo "Parent ref: " . ChildCounter::parentCount() . "\n";
echo "Callable: " . (is_callable([MathHelper::class, "square"]) ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Square: 36
Max: 9
Count 1: 1
Count 2: 2
Total: 2
Parent ref: 2
Callable: yes`
        },
        tip: 'برای متدهای استاتیک بیش از حد از حالت سراسری استفاده نکنید؛ اگر متد به وضعیت شیء وابسته است آن را غیراستاتیک تعریف کنید تا تست و نگهداری آسان‌تر شود.'
    },
    {
        id: 'php-static-properties',
        num: '53',
        title: 'PHP Static Properties',
        group: 'PHP Object-Oriented Programming',
        summary: 'ویژگی استاتیک بین همهٔ نمونه‌های کلاس مشترک است و با ClassName::$property یا self::$property دسترسی پیدا می‌کند. این ویژگی‌ها برای شمارنده‌ها، تنظیمات مشترک و پیاده‌سازی الگوهایی مانند Singleton کاربرد دارند.',
        points: [
            'ویژگی استاتیک با static تعریف می‌شود: public static int $count = 0;',
            'دسترسی از بیرون با ClassName::$property و از داخل کلاس با self::$property انجام می‌شود.',
            'در دسترسی استاتیک علامت $ پیش از نام ویژگی می‌آید، برخلاف ثابت‌های کلاس.',
            'ویژگی استاتیک بین همهٔ نمونه‌ها و زیرکلاس‌ها مشترک است.',
            'ویژگی readonly نمی‌تواند static باشد.',
            'الگوی Singleton با ویژگی استاتیک نگه‌دارندهٔ نمونه و سازندهٔ private پیاده‌سازی می‌شود.',
            'استفادهٔ زیاد از حالت استاتیک تست‌پذیری را کاهش می‌دهد؛ آن را محدود به داده‌های واقعاً مشترک نگه دارید.'
        ],
        table: {
            headers: ['نوع', 'تعریف', 'دسترسی بیرون'],
            rows: [
                ['ویژگی استاتیک', 'public static int $count;', 'Class::$count'],
                ['ویژگی نمونه', 'public int $count;', '$obj->count'],
                ['ثابت کلاس', 'public const MAX = 10;', 'Class::MAX'],
                ['داخل کلاس', 'self::$count', 'بدون $ قبل از نام کلاس'],
                ['ویژگی مشترک', 'همهٔ نمونه‌ها یک مقدار', 'تغییر در همه دیده می‌شود']
            ]
        },
        code: {
            caption: 'ویژگی استاتیک و الگوی Singleton',
            lang: 'php',
            source: String.raw`<?php
class Database
{
    private static ?Database $instance = null;
    private static int $connections = 0;

    private function __construct()
    {
        self::$connections++;
    }

    public static function connect(): Database
    {
        if (self::$instance === null) {
            self::$instance = new Database();
        }
        return self::$instance;
    }

    public static function connections(): int
    {
        return self::$connections;
    }

    public function query(string $sql): string
    {
        return "Running: $sql";
    }
}

$db1 = Database::connect();
$db2 = Database::connect();

echo "Same instance: " . ($db1 === $db2 ? "yes" : "no") . "\n";
echo "Connections: " . Database::connections() . "\n";
echo $db1->query("SELECT 1") . "\n";

class Settings
{
    public static string $appName = "LearnProgramming";
    public static array $features = ["auth", "search"];
}

echo "App: " . Settings::$appName . "\n";
Settings::$appName = "LearnPHP";
echo "Updated: " . Settings::$appName . "\n";
echo "Features: " . implode(", ", Settings::$features) . "\n";
echo "Count features: " . count(Settings::$features) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Same instance: yes
Connections: 1
Running: SELECT 1
App: LearnProgramming
Updated: LearnPHP
Features: auth, search
Count features: 2`
        },
        tip: 'الگوی Singleton برای اتصال پایگاه‌داده رایج است، اما در تست‌ها می‌تواند حالت سراسری ایجاد کند؛ تزریق وابستگی را برای کدهای جدیدتر در نظر بگیرید.'
    },
    {
        id: 'php-namespaces',
        num: '54',
        title: 'PHP Namespaces',
        group: 'PHP Object-Oriented Programming',
        summary: 'فضای نام (Namespace) راهی برای گروه‌بندی کلاس‌ها، توابع و ثابت‌ها و جلوگیری از تضاد نام‌هاست. با namespace تعریف می‌شود و با use یا نام کاملاً واجد شرایط به آن دسترسی پیدا می‌کنیم.',
        points: [
            'اعلان namespace باید اولین دستور فایل باشد، به‌جز declare.',
            'نام فضای نام معمولاً با ساختار پوشه‌ها مطابق است: App\\Models\\User.',
            'با use می‌توان کلاس را وارد کرد و با as نام مستعار تعیین نمود.',
            'نام کاملاً واجد شرایط با بک‌اسلش ابتدایی مانند \\DateTime به فضای نام سراسری اشاره می‌کند.',
            'در فایل دارای namespace، کلاس‌ها و توابع بدون بک‌اسلش ابتدایی در همان فضای نام جستجو می‌شوند.',
            'استاندارد PSR-4 نگاشت فضای نام به مسیر فایل را برای بارگذاری خودکار تعریف می‌کند.',
            'می‌توان چند namespace را با آکولاد در یک فایل تعریف کرد، اما در عمل هر کلاس در فایل جداگانه بهتر است.'
        ],
        table: {
            headers: ['ساختار', 'نحو', 'توضیح'],
            rows: [
                ['تعریف', 'namespace App\\Models;', 'اول فایل'],
                ['وارد کردن', 'use App\\Models\\User;', 'نام کوتاه'],
                ['نام مستعار', 'use App\\Models\\User as U;', 'alias'],
                ['نام کامل', '\\DateTime', 'فضای سراسری'],
                ['نام کامل کلاس', 'User::class', 'برگرداندن نام کامل'],
                ['استاندارد', 'PSR-4', 'فضای نام ↔ مسیر فایل']
            ]
        },
        code: {
            caption: 'تعریف فضای نام و استفاده از آن',
            lang: 'php',
            source: String.raw`<?php
namespace App\Models {
    class User
    {
        public function __construct(public string $name)
        {
        }

        public function greet(): string
        {
            return "Hello, {$this->name}";
        }
    }
}

namespace App\Services {
    use App\Models\User;

    class UserService
    {
        public function create(string $name): string
        {
            $user = new User($name);
            return $user->greet();
        }
    }
}

namespace {
    use App\Models\User;
    use App\Services\UserService;

    $user = new User("Sara");
    echo $user->greet() . "\n";
    echo (new UserService())->create("Ali") . "\n";
    echo "Class: " . User::class . "\n";
    echo "Basename: " . basename(User::class) . "\n";

    $full = "App\\Models\\User";
    echo "Exists: " . (class_exists($full) ? "yes" : "no") . "\n";
}`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Hello, Sara
Hello, Ali
Class: App\Models\User
Basename: User
Exists: yes`
        },
        tip: 'نام فضای نام را با نام پوشه‌ها هماهنگ نگه دارید و از کامپوزر یا autoloader برای بارگذاری خودکار کلاس‌ها استفاده کنید تا نیازی به require دستی نباشد.'
    },
    {
        id: 'php-iterables',
        num: '55',
        title: 'PHP Iterables',
        group: 'PHP Object-Oriented Programming',
        summary: 'نوع iterable در PHP 7.1 معرفی شد و ترکیبی از array و Traversable است؛ یعنی هر مقداری که بتوان با foreach روی آن پیمایش کرد. Generatorها با yield مقدارها را یکی‌یکی تولید می‌کنند و در مصرف حافظه صرفه‌جویی زیادی دارند.',
        points: [
            'نوع iterable معادل array|Traversable است و در پارامتر تابع و نوع بازگشتی قابل استفاده است.',
            'هر آرایه iterable است، اما رشته (string) و عدد iterable نیستند.',
            'Generator با تابعی که yield دارد ساخته می‌شود و lazy مقدار تولید می‌کند.',
            'Generatorها حافظهٔ کل مجموعه را نمی‌گیرند و برای داده‌های بزرگ یا نامتناهی عالی‌اند.',
            'Generator از Traversable ارث می‌برد و با foreach قابل پیمایش است؛ با yield از key => value هم می‌توان استفاده کرد.',
            'پس از مصرف کامل Generator، نمی‌توان آن را دوباره از ابتدا پیمایش کرد و باید نمونهٔ جدید ساخت.',
            'کلاس‌های سفارشی با پیاده‌سازی Iterator یا IteratorAggregate نیز iterable می‌شوند.'
        ],
        table: {
            headers: ['مفهوم', 'نوع/ابزار', 'نکته'],
            rows: [
                ['iterable', 'array | Traversable', 'قابل پیمایش با foreach'],
                ['Generator', 'تابع با yield', 'تولید تنبل'],
                ['Traversable', 'اینترفیس پایه', 'Iterator و IteratorAggregate'],
                ['Iterator', 'current, key, next, rewind, valid', 'پیمایش دستی'],
                ['IteratorAggregate', 'getIterator()', 'برگرداندن Iterator'],
                ['is_iterable', 'بررسی نوع', 'true/false']
            ]
        },
        code: {
            caption: 'تابع با iterable و Generator',
            lang: 'php',
            source: String.raw`<?php
function total(iterable $items): int
{
    $sum = 0;
    foreach ($items as $item) {
        $sum += $item;
    }
    return $sum;
}

function pairs(iterable $items): iterable
{
    foreach ($items as $key => $value) {
        yield $key => $value;
    }
}

$array = [1, 2, 3];
$generator = (function () {
    yield 4;
    yield 5;
})();

echo "Array total: " . total($array) . "\n";
echo "Generator total: " . total($generator) . "\n";

$items = ["a" => 1, "b" => 2];
foreach (pairs($items) as $key => $value) {
    echo "$key=$value\n";
}

echo "Array iterable: " . (is_iterable($array) ? "yes" : "no") . "\n";
echo "Generator iterable: " . (is_iterable($generator) ? "yes" : "no") . "\n";
echo "String iterable: " . (is_iterable("abc") ? "yes" : "no") . "\n";

$gen = (function () {
    yield "A";
    yield "B";
})();
$output = [];
foreach ($gen as $value) {
    $output[] = $value;
}
echo "Generator output: " . implode(" ", $output) . "\n";
echo "Traversable: " . ($gen instanceof Traversable ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Array total: 6
Generator total: 9
a=1
b=2
Array iterable: yes
Generator iterable: yes
String iterable: no
Generator output: A B
Traversable: yes`
        },
        tip: 'وقتی خروجی یک تابع فقط برای پیمایش یک بار مصرف است یا داده‌ها بزرگ‌اند، Generator را به ساختن آرایهٔ کامل ترجیح دهید تا مصرف حافظه کاهش یابد.'
    }
);
