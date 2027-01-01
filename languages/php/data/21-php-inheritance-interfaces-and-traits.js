(function () {
    const add = phpGroup("21. PHP Inheritance, Interfaces and Traits");

    add(471,
        "Introduction to Inheritance",
        "این درس به موضوع «Introduction to Inheritance» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Introduction to Inheritance: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Introduction to Inheritance: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 471: Introduction to Inheritance\nclass Animal {\n    public function speak(): string { return 'Some sound'; }\n}\nclass Dog extends Animal {\n    public function speak(): string { return 'Woof'; }\n}\necho (new Dog())->speak();",
        "خروجی نمونه:\nWoof\nنکته: نمونهٔ درس «Introduction to Inheritance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(472,
        "Parent Classes",
        "این درس به موضوع «Parent Classes» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Parent Classes: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Parent Classes: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 472: Parent Classes\nclass Vehicle {\n    public string $type = 'vehicle';\n}\nclass Car extends Vehicle {}\n$car = new Car();\necho $car->type;",
        "خروجی نمونه:\nvehicle\nنکته: نمونهٔ درس «Parent Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(473,
        "Child Classes",
        "این درس به موضوع «Child Classes» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Child Classes: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Child Classes: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 473: Child Classes\nclass User {\n    public function role(): string { return 'user'; }\n}\nclass Admin extends User {\n    public function role(): string { return 'admin'; }\n}\necho (new Admin())->role();",
        "خروجی نمونه:\nadmin\nنکته: نمونهٔ درس «Child Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(474,
        "extends Keyword",
        "این درس به موضوع «extends Keyword» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["extends Keyword: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "extends Keyword: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 474: extends Keyword\nclass Shape { public function area(): int { return 0; } }\nclass Square extends Shape {\n    public function __construct(private int $side) {}\n    public function area(): int { return $this->side ** 2; }\n}\necho (new Square(4))->area();",
        "خروجی نمونه:\n16\nنکته: نمونهٔ درس «extends Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(475,
        "Inheriting Properties",
        "این درس به موضوع «Inheriting Properties» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Inheriting Properties: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Inheriting Properties: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 475: Inheriting Properties\nclass Person { protected string $species = 'human'; }\nclass Student extends Person {\n    public function species(): string { return $this->species; }\n}\necho (new Student())->species();",
        "خروجی نمونه:\nhuman\nنکته: نمونهٔ درس «Inheriting Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(476,
        "Inheriting Methods",
        "این درس به موضوع «Inheriting Methods» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Inheriting Methods: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Inheriting Methods: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 476: Inheriting Methods\nclass Logger {\n    public function log(string $message): string { return '[LOG] ' . $message; }\n}\nclass UserService extends Logger {\n    public function create(): string { return $this->log('user created'); }\n}\necho (new UserService())->create();",
        "خروجی نمونه:\n[LOG] user created\nنکته: نمونهٔ درس «Inheriting Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(477,
        "Method Overriding",
        "این درس به موضوع «Method Overriding» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Method Overriding: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Method Overriding: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 477: Method Overriding\nclass Payment {\n    public function process(): string { return 'generic payment'; }\n}\nclass CardPayment extends Payment {\n    public function process(): string { return 'card payment'; }\n}\necho (new CardPayment())->process();",
        "خروجی نمونه:\ncard payment\nنکته: نمونهٔ درس «Method Overriding» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(478,
        "Parent Keyword",
        "این درس به موضوع «Parent Keyword» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Parent Keyword: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Parent Keyword: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 478: Parent Keyword\nclass A { public const NAME = 'A'; }\nclass B extends A {\n    public static function name(): string { return parent::NAME . '-child'; }\n}\necho B::name();",
        "خروجی نمونه:\nA-child\nنکته: نمونهٔ درس «Parent Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(479,
        "parent::",
        "این درس به موضوع «parent::» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["parent::: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "parent::: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 479: parent::\nclass Base {\n    public function greet(): string { return 'Hello'; }\n}\nclass Child extends Base {\n    public function greet(): string { return parent::greet() . ' from child'; }\n}\necho (new Child())->greet();",
        "خروجی نمونه:\nHello from child\nنکته: نمونهٔ درس «parent::» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(480,
        "Final Methods",
        "این درس به موضوع «Final Methods» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Final Methods: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Final Methods: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 480: Final Methods\nclass Base {\n    final public function id(): string { return 'fixed'; }\n}\nclass Child extends Base {}\necho (new Child())->id();",
        "خروجی نمونه:\nfixed\nنکته: نمونهٔ درس «Final Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(481,
        "Abstract Classes",
        "این درس به موضوع «Abstract Classes» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Abstract Classes: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Abstract Classes: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 481: Abstract Classes\nabstract class Shape\n{\n    public function __construct(protected string $name)\n    {\n    }\n\n    abstract public function area(): float;\n\n    public function describe(): string\n    {\n        return $this->name . \" area: \" . number_format($this->area(), 2);\n    }\n}\n\nclass Rectangle extends Shape\n{\n    public function __construct(private float $width, private float $height)\n    {\n        parent::__construct(\"Rectangle\");\n    }\n\n    public function area(): float\n    {\n        return $this->width * $this->height;\n    }\n}\n\nclass Circle extends Shape\n{\n    public function __construct(private float $radius)\n    {\n        parent::__construct(\"Circle\");\n    }\n\n    public function area(): float\n    {\n        return M_PI * $this->radius ** 2;\n    }\n}\n\n$shapes = [new Rectangle(4, 5), new Circle(3)];\nforeach ($shapes as $shape) {\n    echo $shape->describe() . \"\\n\";\n}\n\necho \"Circle area: \" . round((new Circle(3))->area(), 2) . \"\\n\";\necho \"Rectangle is Shape: \" . (new Rectangle(1, 2) instanceof Shape ? \"yes\" : \"no\") . \"\\n\";\n?>",
        "Rectangle area: 20.00\nCircle area: 28.27\nCircle area: 28.27\nRectangle is Shape: yes\nنکته: نمونهٔ درس «Abstract Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(482,
        "Abstract Methods",
        "این درس به موضوع «Abstract Methods» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Abstract Methods: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Abstract Methods: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 482: Abstract Methods\nabstract class Shape {\n    abstract public function area(): float;\n}\nclass Rectangle extends Shape {\n    public function __construct(private float $w, private float $h) {}\n    public function area(): float { return $this->w * $this->h; }\n}\necho (new Rectangle(2, 3))->area();",
        "خروجی نمونه:\n6\nنکته: نمونهٔ درس «Abstract Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(483,
        "Interfaces",
        "این درس به موضوع «Interfaces» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Interfaces: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Interfaces: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 483: Interfaces\ninterface PaymentMethod\n{\n    public function pay(float $amount): string;\n}\n\ninterface Refundable\n{\n    public function refund(float $amount): string;\n}\n\nclass CreditCard implements PaymentMethod, Refundable\n{\n    public function __construct(private string $number)\n    {\n    }\n\n    public function pay(float $amount): string\n    {\n        return \"Paid \" . number_format($amount, 2) . \" with card ending \" . substr($this->number, -4);\n    }\n\n    public function refund(float $amount): string\n    {\n        return \"Refunded \" . number_format($amount, 2) . \" to card \" . substr($this->number, -4);\n    }\n}\n\nclass Cash implements PaymentMethod\n{\n    public function pay(float $amount): string\n    {\n        return \"Paid \" . number_format($amount, 2) . \" in cash\";\n    }\n}\n\n$methods = [new CreditCard(\"1234567890123456\"), new Cash()];\n\nforeach ($methods as $method) {\n    echo $method->pay(25000) . \"\\n\";\n    if ($method instanceof Refundable) {\n        echo $method->refund(5000) . \"\\n\";\n    }\n}\n\necho \"Cash refundable: \" . (new Cash() instanceof Refundable ? \"yes\" : \"no\") . \"\\n\";\necho \"Card is PaymentMethod: \" . ($methods[0] instanceof PaymentMethod ? \"yes\" : \"no\") . \"\\n\";\n?>",
        "Paid 25,000.00 with card ending 3456\nRefunded 5,000.00 to card 3456\nPaid 25,000.00 in cash\nCash refundable: no\nCard is PaymentMethod: yes\nنکته: نمونهٔ درس «Interfaces» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(484,
        "Interface Declaration",
        "این درس به موضوع «Interface Declaration» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Interface Declaration: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Interface Declaration: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 484: Interface Declaration\ninterface Logger {\n    public function log(string $message): void;\n}\nclass EchoLogger implements Logger {\n    public function log(string $message): void { echo 'Logged: ' . $message; }\n}\n(new EchoLogger())->log('PHP');",
        "خروجی نمونه:\nLogged: PHP\nنکته: نمونهٔ درس «Interface Declaration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(485,
        "Interface Implementation",
        "این درس به موضوع «Interface Implementation» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Interface Implementation: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Interface Implementation: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 485: Interface Implementation\ninterface Printable {\n    public function print(): string;\n}\nclass Invoice implements Printable {\n    public function print(): string { return 'Invoice #1'; }\n}\necho (new Invoice())->print();",
        "خروجی نمونه:\nInvoice #1\nنکته: نمونهٔ درس «Interface Implementation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(486,
        "Multiple Interface Implementation",
        "این درس به موضوع «Multiple Interface Implementation» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Multiple Interface Implementation: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Multiple Interface Implementation: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 486: Multiple Interface Implementation\ninterface Printable {\n    public function print(): string;\n}\nclass Invoice implements Printable {\n    public function print(): string { return 'Invoice #1'; }\n}\necho (new Invoice())->print();",
        "خروجی نمونه:\nInvoice #1\nنکته: نمونهٔ درس «Multiple Interface Implementation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(487,
        "Interface Inheritance",
        "این درس به موضوع «Interface Inheritance» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Interface Inheritance: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Interface Inheritance: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 487: Interface Inheritance\ninterface Animal { public function name(): string; }\ninterface Pet extends Animal { public function owner(): string; }\nclass Dog implements Pet {\n    public function name(): string { return 'Rex'; }\n    public function owner(): string { return 'Sara'; }\n}\n$dog = new Dog();\necho $dog->name() . ' / ' . $dog->owner();",
        "خروجی نمونه:\nRex / Sara\nنکته: نمونهٔ درس «Interface Inheritance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(488,
        "Interface Constants",
        "این درس به موضوع «Interface Constants» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Interface Constants: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Interface Constants: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 488: Interface Constants\ninterface Versioned {\n    public const VERSION = '1.0';\n}\nclass App implements Versioned {}\necho App::VERSION;",
        "خروجی نمونه:\n1.0\nنکته: نمونهٔ درس «Interface Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(489,
        "Traits",
        "این درس به موضوع «Traits» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Traits: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Traits: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 489: Traits\ntrait Logger\n{\n    public function log(string $message): void\n    {\n        echo \"[\" . strtoupper($this->name) . \"] $message\\n\";\n    }\n}\n\ntrait Timestamps\n{\n    public function createdAt(): string\n    {\n        return \"2024-01-01 00:00:00\";\n    }\n}\n\nclass User\n{\n    use Logger, Timestamps;\n\n    public function __construct(public string $name)\n    {\n    }\n}\n\nclass Order\n{\n    use Logger;\n\n    public function __construct(public string $name)\n    {\n    }\n}\n\n$user = new User(\"sara\");\n$user->log(\"Profile updated\");\necho \"Created: \" . $user->createdAt() . \"\\n\";\n\n$order = new Order(\"order-101\");\n$order->log(\"Payment received\");\n\ntrait A\n{\n    public function hello(): string\n    {\n        return \"A\";\n    }\n}\n\ntrait B\n{\n    public function hello(): string\n    {\n        return \"B\";\n    }\n}\n\nclass Combined\n{\n    use A, B {\n        A::hello insteadof B;\n        B::hello as helloB;\n    }\n}\n\n$c = new Combined();\necho \"A: \" . $c->hello() . \", B: \" . $c->helloB() . \"\\n\";\n?>",
        "[SARA] Profile updated\nCreated: 2024-01-01 00:00:00\n[ORDER-101] Payment received\nA: A, B: B\nنکته: نمونهٔ درس «Traits» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(490,
        "Trait Declaration",
        "این درس به موضوع «Trait Declaration» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Trait Declaration: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Trait Declaration: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 490: Trait Declaration\ntrait Timestamp {\n    public function now(): string { return '2025-01-01'; }\n}\nclass Post { use Timestamp; }\necho (new Post())->now();",
        "خروجی نمونه:\n2025-01-01\nنکته: نمونهٔ درس «Trait Declaration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(491,
        "Trait Usage",
        "این درس به موضوع «Trait Usage» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Trait Usage: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Trait Usage: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 491: Trait Usage\ntrait Greets {\n    public function greet(): string { return 'Hello'; }\n}\nclass User { use Greets; }\necho (new User())->greet();",
        "خروجی نمونه:\nHello\nنکته: نمونهٔ درس «Trait Usage» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(492,
        "Trait Methods",
        "این درس به موضوع «Trait Methods» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Trait Methods: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Trait Methods: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 492: Trait Methods\ntrait MathTrait {\n    public function add(int $a, int $b): int { return $a + $b; }\n}\nclass Calculator { use MathTrait; }\necho (new Calculator())->add(3, 4);",
        "خروجی نمونه:\n7\nنکته: نمونهٔ درس «Trait Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(493,
        "Trait Properties",
        "این درس به موضوع «Trait Properties» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Trait Properties: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Trait Properties: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 493: Trait Properties\ntrait HasTitle {\n    public string $title = 'Untitled';\n}\nclass Page { use HasTitle; }\n$page = new Page();\necho $page->title;",
        "خروجی نمونه:\nUntitled\nنکته: نمونهٔ درس «Trait Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(494,
        "Trait Conflict Resolution",
        "این درس به موضوع «Trait Conflict Resolution» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Trait Conflict Resolution: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Trait Conflict Resolution: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 494: Trait Conflict Resolution\ntrait A { public function hello(): string { return 'A'; } }\ntrait B { public function hello(): string { return 'B'; } }\nclass C {\n    use A, B {\n        A::hello insteadof B;\n        B::hello as helloB;\n    }\n}\n$c = new C();\necho $c->hello() . ' / ' . $c->helloB();",
        "خروجی نمونه:\nA / B\nنکته: نمونهٔ درس «Trait Conflict Resolution» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(495,
        "insteadof Operator",
        "این درس به موضوع «insteadof Operator» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["insteadof Operator: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "insteadof Operator: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 495: insteadof Operator\ntrait First { public function name(): string { return 'First'; } }\ntrait Second { public function name(): string { return 'Second'; } }\nclass Combined {\n    use First, Second {\n        First::name insteadof Second;\n    }\n}\necho (new Combined())->name();",
        "خروجی نمونه:\nFirst\nنکته: نمونهٔ درس «insteadof Operator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(496,
        "as Alias",
        "این درس به موضوع «as Alias» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["as Alias: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "as Alias: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 496: as Alias\ntrait Message {\n    public function send(): string { return 'sent'; }\n}\nclass Mailer {\n    use Message { send as sendMessage; }\n}\necho (new Mailer())->sendMessage();",
        "خروجی نمونه:\nsent\nنکته: نمونهٔ درس «as Alias» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(497,
        "Multiple Traits",
        "این درس به موضوع «Multiple Traits» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Multiple Traits: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Multiple Traits: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 497: Multiple Traits\ntrait A { public function a(): string { return 'A'; } }\ntrait B { public function b(): string { return 'B'; } }\nclass C { use A, B; }\n$c = new C();\necho $c->a() . $c->b();",
        "خروجی نمونه:\nAB\nنکته: نمونهٔ درس «Multiple Traits» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(498,
        "Trait Composition",
        "این درس به موضوع «Trait Composition» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Trait Composition: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Trait Composition: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 498: Trait Composition\ntrait Logs { public function log(string $m): string { return 'log:' . $m; } }\ntrait Cache { use Logs; public function save(): string { return $this->log('saved'); } }\nclass Service { use Cache; }\necho (new Service())->save();",
        "خروجی نمونه:\nlog:saved\nنکته: نمونهٔ درس «Trait Composition» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(499,
        "Inheritance vs Composition",
        "این درس به موضوع «Inheritance vs Composition» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["Inheritance vs Composition: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "Inheritance vs Composition: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 499: Inheritance vs Composition\nclass Engine { public function start(): string { return 'engine started'; } }\nclass Car {\n    public function __construct(private Engine $engine) {}\n    public function start(): string { return $this->engine->start(); }\n}\necho (new Car(new Engine()))->start();",
        "خروجی نمونه:\nengine started\nنکته: نمونهٔ درس «Inheritance vs Composition» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

    add(500,
        "OOP Reusability",
        "این درس به موضوع «OOP Reusability» در بخش ارث‌بری، اینترفیس و Trait می‌پردازد. ارث‌بری و extends، کلاس والد و فرزند، بازنویسی متد، parent، کلاس و متد انتزاعی و final، اینترفیس‌ها و پیاده‌سازی چندگانه، traitها، حل تعارض و ترکیب را یاد می‌گیرید.",
        ["OOP Reusability: رابطهٔ is-a و قرارداد مشترک را قبل از ارث‌بری بررسی کنید.", "OOP Reusability: ترکیب را به ارث‌بری عمیق ترجیح دهید و در traitها تعارض متدها را با insteadof و as حل کنید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و رفتار مشترک را در trait قرار دهید."],
        "<?php\n// PHP lesson 500: OOP Reusability\ntrait Prices {\n    public function withTax(float $price): float { return $price * 1.1; }\n}\nclass Cart { use Prices; }\nclass Order { use Prices; }\necho (new Cart())->withTax(100) . ' / ' . (new Order())->withTax(200);",
        "خروجی نمونه:\n110 / 220\nنکته: نمونهٔ درس «OOP Reusability» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ارث‌بری برای رفتار مشترک با رابطهٔ واقعی است؛ قراردادها را با interface و قطعه‌های قابل استفادهٔ مجدد را با trait بیان کنید.",
        "php");

})();
