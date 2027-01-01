(function () {
    const add = phpGroup("22. PHP Advanced Object-Oriented Features");

    add(501,
        "Static Properties",
        "این درس به موضوع «Static Properties» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Static Properties: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Static Properties: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 501: Static Properties\nclass Database\n{\n    private static ?Database $instance = null;\n    private static int $connections = 0;\n\n    private function __construct()\n    {\n        self::$connections++;\n    }\n\n    public static function connect(): Database\n    {\n        if (self::$instance === null) {\n            self::$instance = new Database();\n        }\n        return self::$instance;\n    }\n\n    public static function connections(): int\n    {\n        return self::$connections;\n    }\n\n    public function query(string $sql): string\n    {\n        return \"Running: $sql\";\n    }\n}\n\n$db1 = Database::connect();\n$db2 = Database::connect();\n\necho \"Same instance: \" . ($db1 === $db2 ? \"yes\" : \"no\") . \"\\n\";\necho \"Connections: \" . Database::connections() . \"\\n\";\necho $db1->query(\"SELECT 1\") . \"\\n\";\n\nclass Settings\n{\n    public static string $appName = \"LearnProgramming\";\n    public static array $features = [\"auth\", \"search\"];\n}\n\necho \"App: \" . Settings::$appName . \"\\n\";\nSettings::$appName = \"LearnPHP\";\necho \"Updated: \" . Settings::$appName . \"\\n\";\necho \"Features: \" . implode(\", \", Settings::$features) . \"\\n\";\necho \"Count features: \" . count(Settings::$features) . \"\\n\";\n?>",
        "Same instance: yes\nConnections: 1\nRunning: SELECT 1\nApp: LearnProgramming\nUpdated: LearnPHP\nFeatures: auth, search\nCount features: 2\nنکته: نمونهٔ درس «Static Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(502,
        "Static Methods",
        "این درس به موضوع «Static Methods» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Static Methods: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Static Methods: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 502: Static Methods\nclass MathHelper\n{\n    public static function square(int $n): int\n    {\n        return $n * $n;\n    }\n\n    public static function maxOf(array $values): int\n    {\n        return max($values);\n    }\n}\n\necho \"Square: \" . MathHelper::square(6) . \"\\n\";\necho \"Max: \" . MathHelper::maxOf([4, 9, 2]) . \"\\n\";\n\nclass Counter\n{\n    private static int $count = 0;\n\n    public static function increment(): int\n    {\n        return ++self::$count;\n    }\n\n    public static function getCount(): int\n    {\n        return self::$count;\n    }\n}\n\necho \"Count 1: \" . Counter::increment() . \"\\n\";\necho \"Count 2: \" . Counter::increment() . \"\\n\";\necho \"Total: \" . Counter::getCount() . \"\\n\";\n\nclass ChildCounter extends Counter\n{\n    public static function parentCount(): int\n    {\n        return parent::getCount();\n    }\n}\n\necho \"Parent ref: \" . ChildCounter::parentCount() . \"\\n\";\necho \"Callable: \" . (is_callable([MathHelper::class, \"square\"]) ? \"yes\" : \"no\") . \"\\n\";\n?>",
        "Square: 36\nMax: 9\nCount 1: 1\nCount 2: 2\nTotal: 2\nParent ref: 2\nCallable: yes\nنکته: نمونهٔ درس «Static Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(503,
        "Static Keyword",
        "این درس به موضوع «Static Keyword» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Static Keyword: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Static Keyword: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 503: Static Keyword\nclass Counter {\n    public static int $count = 0;\n    public static function increment(): int { return ++static::$count; }\n}\nCounter::increment();\necho Counter::increment();",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Static Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(504,
        "Static Access",
        "این درس به موضوع «Static Access» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Static Access: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Static Access: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 504: Static Access\nclass Config {\n    public static string $env = 'testing';\n}\nConfig::$env = 'production';\necho Config::$env;",
        "خروجی نمونه:\nproduction\nنکته: نمونهٔ درس «Static Access» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(505,
        "Late Static Binding",
        "این درس به موضوع «Late Static Binding» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Late Static Binding: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Late Static Binding: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 505: Late Static Binding\nclass ParentClass {\n    public static function who(): string { return static::class; }\n}\nclass ChildClass extends ParentClass {}\necho ChildClass::who();",
        "خروجی نمونه:\nChildClass\nنکته: نمونهٔ درس «Late Static Binding» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(506,
        "static Keyword",
        "این درس به موضوع «static Keyword» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["static Keyword: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "static Keyword: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 506: static Keyword\nclass Counter {\n    public static int $count = 0;\n    public static function increment(): int { return ++static::$count; }\n}\nCounter::increment();\necho Counter::increment();",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «static Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(507,
        "self Keyword",
        "این درس به موضوع «self Keyword» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["self Keyword: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "self Keyword: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 507: self Keyword\nclass A {\n    public static function className(): string { return self::class; }\n}\nclass B extends A {}\necho B::className();",
        "خروجی نمونه:\nA\nنکته: نمونهٔ درس «self Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(508,
        "parent Keyword",
        "این درس به موضوع «parent Keyword» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["parent Keyword: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "parent Keyword: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 508: parent Keyword\nclass A { public const NAME = 'A'; }\nclass B extends A {\n    public static function name(): string { return parent::NAME . 'B'; }\n}\necho B::name();",
        "خروجی نمونه:\nAB\nنکته: نمونهٔ درس «parent Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(509,
        "Class Constants",
        "این درس به موضوع «Class Constants» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Class Constants: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Class Constants: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 509: Class Constants\nclass Http {\n    public const OK = 200;\n    public const NOT_FOUND = 404;\n}\necho Http::OK . ' / ' . Http::NOT_FOUND;",
        "خروجی نمونه:\n200 / 404\nنکته: نمونهٔ درس «Class Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(510,
        "Final Class Constants",
        "این درس به موضوع «Final Class Constants» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Final Class Constants: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Final Class Constants: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 510: Final Class Constants\nclass Config {\n    final public const VERSION = '1.0';\n}\necho Config::VERSION;",
        "خروجی نمونه:\n1.0\nنکته: نمونهٔ درس «Final Class Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(511,
        "Dynamic Properties",
        "این درس به موضوع «Dynamic Properties» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Dynamic Properties: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Dynamic Properties: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 511: Dynamic Properties\n#[AllowDynamicProperties]\nclass Bag {}\n$bag = new Bag();\n$bag->color = 'blue';\necho $bag->color;",
        "خروجی نمونه:\nblue\nنکته: نمونهٔ درس «Dynamic Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(512,
        "Magic Methods",
        "این درس به موضوع «Magic Methods» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Magic Methods: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Magic Methods: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 512: Magic Methods\nclass Magic {\n    public function __toString(): string { return 'magic'; }\n}\necho (string) new Magic();",
        "خروجی نمونه:\nmagic\nنکته: نمونهٔ درس «Magic Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(513,
        "__call()",
        "این درس به موضوع «__call()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__call(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__call(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 513: __call()\nclass Proxy {\n    public function __call(string $name, array $args): string {\n        return $name . ':' . implode(',', $args);\n    }\n}\necho (new Proxy())->fetch('users', 10);",
        "خروجی نمونه:\nfetch:users,10\nنکته: نمونهٔ درس «__call()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(514,
        "__callStatic()",
        "این درس به موضوع «__callStatic()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__callStatic(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__callStatic(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 514: __callStatic()\nclass Facade {\n    public static function __callStatic(string $name, array $args): string {\n        return $name . '(' . implode(',', $args) . ')';\n    }\n}\necho Facade::sendEmail('Sara');",
        "خروجی نمونه:\nsendEmail(Sara)\nنکته: نمونهٔ درس «__callStatic()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(515,
        "__get()",
        "این درس به موضوع «__get()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__get(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__get(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 515: __get()\nclass Box {\n    private array $data = ['color' => 'red'];\n    public function __get(string $name): mixed { return $this->data[$name] ?? null; }\n}\necho (new Box())->color;",
        "خروجی نمونه:\nred\nنکته: نمونهٔ درس «__get()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(516,
        "__set()",
        "این درس به موضوع «__set()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__set(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__set(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 516: __set()\nclass Box {\n    private array $data = [];\n    public function __set(string $name, mixed $value): void { $this->data[$name] = $value; }\n    public function get(string $name): mixed { return $this->data[$name] ?? null; }\n}\n$box = new Box();\n$box->color = 'blue';\necho $box->get('color');",
        "خروجی نمونه:\nblue\nنکته: نمونهٔ درس «__set()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(517,
        "__isset()",
        "این درس به موضوع «__isset()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__isset(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__isset(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 517: __isset()\nclass Box {\n    private array $data = ['color' => 'red'];\n    public function __isset(string $name): bool { return isset($this->data[$name]); }\n}\nvar_dump(isset((new Box())->color));",
        "خروجی نمونه:\nbool(true)\nنکته: نمونهٔ درس «__isset()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(518,
        "__unset()",
        "این درس به موضوع «__unset()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__unset(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__unset(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 518: __unset()\nclass Box {\n    private array $data = ['color' => 'red'];\n    public function __unset(string $name): void { unset($this->data[$name]); }\n    public function has(string $name): bool { return isset($this->data[$name]); }\n}\n$box = new Box();\nunset($box->color);\nvar_dump($box->has('color'));",
        "خروجی نمونه:\nbool(false)\nنکته: نمونهٔ درس «__unset()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(519,
        "__toString()",
        "این درس به موضوع «__toString()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__toString(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__toString(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 519: __toString()\nclass User {\n    public function __toString(): string { return 'User: Sara'; }\n}\necho (string) new User();",
        "خروجی نمونه:\nUser: Sara\nنکته: نمونهٔ درس «__toString()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(520,
        "__invoke()",
        "این درس به موضوع «__invoke()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__invoke(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__invoke(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 520: __invoke()\nclass Adder {\n    public function __invoke(int $a, int $b): int { return $a + $b; }\n}\n$add = new Adder();\necho $add(3, 4);",
        "خروجی نمونه:\n7\nنکته: نمونهٔ درس «__invoke()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(521,
        "__serialize()",
        "این درس به موضوع «__serialize()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__serialize(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__serialize(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 521: __serialize()\nclass User {\n    public function __construct(public string $name) {}\n    public function __serialize(): array { return ['name' => $this->name]; }\n    public function __unserialize(array $data): void { $this->name = $data['name']; }\n}\n$restored = unserialize(serialize(new User('Sara')));\necho $restored->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «__serialize()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(522,
        "__unserialize()",
        "این درس به موضوع «__unserialize()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__unserialize(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__unserialize(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 522: __unserialize()\nclass Settings {\n    public function __construct(public string $theme = 'light') {}\n    public function __serialize(): array { return ['theme' => $this->theme]; }\n    public function __unserialize(array $data): void { $this->theme = $data['theme'] . '!'; }\n}\n$restored = unserialize(serialize(new Settings('dark')));\necho $restored->theme;",
        "خروجی نمونه:\ndark!\nنکته: نمونهٔ درس «__unserialize()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(523,
        "__debugInfo()",
        "این درس به موضوع «__debugInfo()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__debugInfo(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__debugInfo(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 523: __debugInfo()\nclass Secret {\n    public function __construct(private string $password) {}\n    public function __debugInfo(): array { return ['password' => '***']; }\n}\n$info = (new Secret('1234'))->__debugInfo();\necho $info['password'];",
        "خروجی نمونه:\n***\nنکته: نمونهٔ درس «__debugInfo()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(524,
        "__set_state()",
        "این درس به موضوع «__set_state()» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["__set_state(): برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "__set_state(): استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 524: __set_state()\nclass Point {\n    public function __construct(public int $x = 0, public int $y = 0) {}\n    public static function __set_state(array $data): self { return new self($data['x'], $data['y']); }\n}\n$point = Point::__set_state(['x' => 2, 'y' => 3]);\necho $point->x + $point->y;",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «__set_state()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

    add(525,
        "Object Cloning and References",
        "این درس به موضوع «Object Cloning and References» در بخش ویژگی‌های پیشرفته OOP می‌پردازد. ویژگی و متد استاتیک، دسترسی با self و static و parent، late static binding، ثابت‌های کلاس و final، ویژگی‌های پویا و متدهای جادویی __call، __callStatic، __get، __set، __isset، __unset، __toString، __invoke، __serialize، __unserialize، __debugInfo و __set_state را یاد می‌گیرید.",
        ["Object Cloning and References: برای هر عضو استاتیک و جادویی هدف و قرارداد آن را مشخص کنید.", "Object Cloning and References: استاتیک‌ها وضعیت مشترک دارند و متدهای جادویی باید رفتار قابل پیش‌بینی و مستند داشته باشند.", "تمرین کاربردی: یک کلاس با متد جادویی __get و __toString بسازید و نتیجهٔ چاپ و دسترسی را بررسی کنید."],
        "<?php\n// PHP lesson 525: Object Cloning and References\n$a = new stdClass(); $a->value = 1;\n$b = $a;\n$c = clone $a;\n$b->value = 2;\necho $a->value . ' / ' . ($c === $a ? 'same' : 'cloned');",
        "خروجی نمونه:\n2 / cloned\nنکته: نمونهٔ درس «Object Cloning and References» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استفاده از متدهای جادویی را محدود و مستند کنید و برای تغییرات پیچیده‌تر به متدهای صریح تکیه نمایید.",
        "php");

})();
