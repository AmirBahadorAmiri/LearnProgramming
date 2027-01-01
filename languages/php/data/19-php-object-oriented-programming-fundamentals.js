(function () {
    const add = phpGroup("19. PHP Object-Oriented Programming Fundamentals");

    add(421,
        "Introduction to OOP",
        "این درس به موضوع «Introduction to OOP» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Introduction to OOP: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Introduction to OOP: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 421: Introduction to OOP\nclass User {\n    public string $name = 'Sara';\n    public function greet(): string { return 'Hello ' . $this->name; }\n}\necho (new User())->greet();",
        "خروجی نمونه:\nHello Sara\nنکته: نمونهٔ درس «Introduction to OOP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(422,
        "Object-Oriented Programming Concepts",
        "این درس به موضوع «Object-Oriented Programming Concepts» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object-Oriented Programming Concepts: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object-Oriented Programming Concepts: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 422: Object-Oriented Programming Concepts\nclass Book {\n    public function __construct(public string $title) {}\n    public function getTitle(): string { return $this->title; }\n}\n$book = new Book('PHP Guide');\necho $book->getTitle();",
        "خروجی نمونه:\nPHP Guide\nنکته: نمونهٔ درس «Object-Oriented Programming Concepts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(423,
        "Classes and Objects",
        "این درس به موضوع «Classes and Objects» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Classes and Objects: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Classes and Objects: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 423: Classes and Objects\nclass Car {\n    public string $color = 'red';\n    public function drive(): string { return 'Driving'; }\n}\n$car = new Car();\necho $car->color . ' / ' . $car->drive();",
        "خروجی نمونه:\nred / Driving\nنکته: نمونهٔ درس «Classes and Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(424,
        "Class Declaration",
        "این درس به موضوع «Class Declaration» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Class Declaration: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Class Declaration: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 424: Class Declaration\nclass Person {\n    public string $name = 'Sara';\n}\necho (new Person())->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Class Declaration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(425,
        "Creating Objects",
        "این درس به موضوع «Creating Objects» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Creating Objects: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Creating Objects: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 425: Creating Objects\nclass Message {\n    public string $text = 'Hello';\n}\n$message = new Message();\necho $message->text;",
        "خروجی نمونه:\nHello\nنکته: نمونهٔ درس «Creating Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(426,
        "Object Instantiation",
        "این درس به موضوع «Object Instantiation» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object Instantiation: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object Instantiation: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 426: Object Instantiation\nclass Point {\n    public function __construct(public int $x, public int $y) {}\n}\n$point = new Point(3, 4);\necho \"($point->x, $point->y)\";",
        "خروجی نمونه:\n(3, 4)\nنکته: نمونهٔ درس «Object Instantiation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(427,
        "Class Properties",
        "این درس به موضوع «Class Properties» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Class Properties: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Class Properties: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 427: Class Properties\nclass Product {\n    public string $name = 'Book';\n    public int $price = 20;\n}\n$product = new Product();\necho $product->name . ': ' . $product->price;",
        "خروجی نمونه:\nBook: 20\nنکته: نمونهٔ درس «Class Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(428,
        "Class Methods",
        "این درس به موضوع «Class Methods» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Class Methods: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Class Methods: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 428: Class Methods\nclass Calculator {\n    public function add(int $a, int $b): int { return $a + $b; }\n}\necho (new Calculator())->add(4, 5);",
        "خروجی نمونه:\n9\nنکته: نمونهٔ درس «Class Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(429,
        "Object State",
        "این درس به موضوع «Object State» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object State: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object State: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 429: Object State\nclass Counter {\n    public int $count = 0;\n    public function increment(): void { $this->count++; }\n}\n$counter = new Counter();\n$counter->increment();\n$counter->increment();\necho $counter->count;",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Object State» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(430,
        "Object Behavior",
        "این درس به موضوع «Object Behavior» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object Behavior: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object Behavior: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 430: Object Behavior\nclass Greeter {\n    public function greet(string $name): string { return 'Hi ' . $name; }\n}\necho (new Greeter())->greet('PHP');",
        "خروجی نمونه:\nHi PHP\nنکته: نمونهٔ درس «Object Behavior» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(431,
        "Object Identity",
        "این درس به موضوع «Object Identity» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object Identity: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object Identity: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 431: Object Identity\n$a = new stdClass();\n$b = $a;\necho ($a === $b) ? 'same object' : 'different objects';",
        "خروجی نمونه:\nsame object\nنکته: نمونهٔ درس «Object Identity» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(432,
        "Object Equality",
        "این درس به موضوع «Object Equality» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object Equality: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object Equality: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 432: Object Equality\n$a = new stdClass(); $a->x = 1;\n$b = new stdClass(); $b->x = 1;\necho ($a == $b ? 'equal values' : 'not equal') . ' / ' . ($a === $b ? 'same' : 'different identity');",
        "خروجی نمونه:\nequal values / different identity\nنکته: نمونهٔ درس «Object Equality» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(433,
        "$this Keyword",
        "این درس به موضوع «$this Keyword» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["$this Keyword: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "$this Keyword: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 433: $this Keyword\nclass User {\n    private string $name = 'Sara';\n    public function name(): string { return $this->name; }\n}\necho (new User())->name();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «$this Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(434,
        "Object References",
        "این درس به موضوع «Object References» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Object References: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Object References: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 434: Object References\n$a = new stdClass();\n$a->value = 1;\n$b = $a;\n$b->value = 2;\necho $a->value;",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Object References» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(435,
        "Class Constants",
        "این درس به موضوع «Class Constants» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Class Constants: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Class Constants: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 435: Class Constants\nclass Config {\n    public const VERSION = '1.0';\n}\necho Config::VERSION;",
        "خروجی نمونه:\n1.0\nنکته: نمونهٔ درس «Class Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(436,
        "Instance Properties",
        "این درس به موضوع «Instance Properties» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Instance Properties: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Instance Properties: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 436: Instance Properties\nclass User {\n    public string $name = 'Ali';\n}\n$first = new User();\n$second = new User();\n$first->name = 'Sara';\necho $first->name . ' / ' . $second->name;",
        "خروجی نمونه:\nSara / Ali\nنکته: نمونهٔ درس «Instance Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(437,
        "Instance Methods",
        "این درس به موضوع «Instance Methods» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Instance Methods: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Instance Methods: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 437: Instance Methods\nclass Math {\n    public function square(int $n): int { return $n * $n; }\n}\necho (new Math())->square(6);",
        "خروجی نمونه:\n36\nنکته: نمونهٔ درس «Instance Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(438,
        "Static Members",
        "این درس به موضوع «Static Members» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["Static Members: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "Static Members: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 438: Static Members\nclass Counter {\n    public static int $count = 0;\n    public static function increment(): void { self::$count++; }\n}\nCounter::increment();\nCounter::increment();\necho Counter::$count;",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Static Members» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(439,
        "OOP Visibility",
        "این درس به موضوع «OOP Visibility» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["OOP Visibility: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "OOP Visibility: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 439: OOP Visibility\nclass Account {\n    public function balance(): int { return $this->balance; }\n    private int $balance = 100;\n}\necho (new Account())->balance();",
        "خروجی نمونه:\n100\nنکته: نمونهٔ درس «OOP Visibility» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

    add(440,
        "OOP Design Principles",
        "این درس به موضوع «OOP Design Principles» در بخش مبانی شیءگرایی PHP می‌پردازد. مفاهیم OOP، کلاس و شیء، تعریف کلاس، ایجاد نمونه، ویژگی‌ها و متدها، وضعیت و رفتار، هویت و برابری، $this، مرجع شیء، ثابت کلاس و سطح دسترسی را یاد می‌گیرید.",
        ["OOP Design Principles: مسئولیت کلاس و وضعیت آن را قبل از کدنویسی روشن کنید.", "OOP Design Principles: تفاوت مقایسهٔ شیء با == و === و اثر مرجع بودن شیءها را در نظر بگیرید.", "تمرین کاربردی: یک کلاس با ویژگی و متد بسازید، دو نمونه ایجاد کنید و وضعیت و رفتار آن‌ها را مقایسه نمایید."],
        "<?php\n// PHP lesson 440: OOP Design Principles\nclass Email {\n    public function __construct(private string $address) {}\n    public function isValid(): bool { return filter_var($this->address, FILTER_VALIDATE_EMAIL) !== false; }\n}\necho (new Email('user@example.com'))->isValid() ? 'valid' : 'invalid';",
        "خروجی نمونه:\nvalid\nنکته: نمونهٔ درس «OOP Design Principles» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "جزئیات داخلی کلاس را با private و protected پنهان کنید و از کلاس‌های بزرگ پرهیز نمایید.",
        "php");

})();
