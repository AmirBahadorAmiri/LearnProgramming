(function () {
    const add = phpGroup("20. PHP Classes, Properties and Constructors");

    add(441,
        "Class Constructors",
        "این درس به موضوع «Class Constructors» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Class Constructors: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Class Constructors: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 441: Class Constructors\nclass User {\n    public string $name;\n    public function __construct(string $name) { $this->name = $name; }\n}\necho (new User('Sara'))->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Class Constructors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(442,
        "__construct()",
        "این درس به موضوع «__construct()» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["__construct(): نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "__construct(): promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 442: __construct()\nclass Box {\n    public function __construct(public string $content = 'empty') {}\n}\necho (new Box('PHP'))->content;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «__construct()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(443,
        "Constructor Parameters",
        "این درس به موضوع «Constructor Parameters» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Constructor Parameters: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Constructor Parameters: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 443: Constructor Parameters\nclass Point {\n    public function __construct(public int $x, public int $y) {}\n}\n$p = new Point(2, 5);\necho $p->x + $p->y;",
        "خروجی نمونه:\n7\nنکته: نمونهٔ درس «Constructor Parameters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(444,
        "Constructor Property Promotion",
        "این درس به موضوع «Constructor Property Promotion» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Constructor Property Promotion: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Constructor Property Promotion: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 444: Constructor Property Promotion\nclass User {\n    public function __construct(private string $name, private int $age) {}\n    public function info(): string { return \"$this->name ($this->age)\"; }\n}\necho (new User('Sara', 25))->info();",
        "خروجی نمونه:\nSara (25)\nنکته: نمونهٔ درس «Constructor Property Promotion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(445,
        "Default Property Values",
        "این درس به موضوع «Default Property Values» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Default Property Values: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Default Property Values: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 445: Default Property Values\nclass Settings {\n    public string $theme = 'light';\n    public int $limit = 10;\n}\n$s = new Settings();\necho $s->theme . ' / ' . $s->limit;",
        "خروجی نمونه:\nlight / 10\nنکته: نمونهٔ درس «Default Property Values» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(446,
        "Typed Properties",
        "این درس به موضوع «Typed Properties» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Typed Properties: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Typed Properties: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 446: Typed Properties\nclass User {\n    public string $name = 'Sara';\n    public int $age = 25;\n}\n$user = new User();\necho gettype($user->name) . ' / ' . gettype($user->age);",
        "خروجی نمونه:\nstring / integer\nنکته: نمونهٔ درس «Typed Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(447,
        "Readonly Properties",
        "این درس به موضوع «Readonly Properties» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Readonly Properties: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Readonly Properties: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 447: Readonly Properties\nclass User {\n    public function __construct(public readonly string $name) {}\n}\n$user = new User('Sara');\necho $user->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Readonly Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(448,
        "Property Initialization",
        "این درس به موضوع «Property Initialization» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Property Initialization: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Property Initialization: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 448: Property Initialization\nclass Item {\n    public string $name;\n    public function __construct() { $this->name = 'Initialized'; }\n}\necho (new Item())->name;",
        "خروجی نمونه:\nInitialized\nنکته: نمونهٔ درس «Property Initialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(449,
        "Property Defaults",
        "این درس به موضوع «Property Defaults» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Property Defaults: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Property Defaults: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 449: Property Defaults\nclass Config {\n    public string $host = 'localhost';\n    public int $port = 80;\n}\necho (new Config())->host . ':' . (new Config())->port;",
        "خروجی نمونه:\nlocalhost:80\nنکته: نمونهٔ درس «Property Defaults» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(450,
        "Property Access",
        "این درس به موضوع «Property Access» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Property Access: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Property Access: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 450: Property Access\nclass User {\n    public string $name = 'Sara';\n}\n$user = new User();\n$user->name = 'Ali';\necho $user->name;",
        "خروجی نمونه:\nAli\nنکته: نمونهٔ درس «Property Access» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(451,
        "Property Visibility",
        "این درس به موضوع «Property Visibility» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Property Visibility: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Property Visibility: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 451: Property Visibility\nclass User {\n    public string $name = 'Sara';\n    protected int $age = 25;\n    private string $role = 'admin';\n    public function summary(): string { return \"$this->name, $this->age, $this->role\"; }\n}\necho (new User())->summary();",
        "خروجی نمونه:\nSara, 25, admin\nنکته: نمونهٔ درس «Property Visibility» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(452,
        "Public Properties",
        "این درس به موضوع «Public Properties» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Public Properties: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Public Properties: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 452: Public Properties\nclass User {\n    public string $name = 'Sara';\n}\n$user = new User();\n$user->name = 'Mina';\necho $user->name;",
        "خروجی نمونه:\nMina\nنکته: نمونهٔ درس «Public Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(453,
        "Protected Properties",
        "این درس به موضوع «Protected Properties» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Protected Properties: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Protected Properties: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 453: Protected Properties\nclass Person {\n    protected string $name = 'Sara';\n}\nclass Student extends Person {\n    public function name(): string { return $this->name; }\n}\necho (new Student())->name();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Protected Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(454,
        "Private Properties",
        "این درس به موضوع «Private Properties» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Private Properties: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Private Properties: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 454: Private Properties\nclass Account {\n    private int $balance = 100;\n    public function balance(): int { return $this->balance; }\n}\necho (new Account())->balance();",
        "خروجی نمونه:\n100\nنکته: نمونهٔ درس «Private Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(455,
        "Getters and Setters",
        "این درس به موضوع «Getters and Setters» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Getters and Setters: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Getters and Setters: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 455: Getters and Setters\nclass User {\n    private string $name = '';\n    public function setName(string $name): void { $this->name = trim($name); }\n    public function getName(): string { return $this->name; }\n}\n$user = new User();\n$user->setName(' Sara ');\necho $user->getName();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Getters and Setters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(456,
        "Magic Getter",
        "این درس به موضوع «Magic Getter» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Magic Getter: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Magic Getter: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 456: Magic Getter\nclass Config {\n    private array $data = ['theme' => 'dark'];\n    public function __get(string $name): mixed { return $this->data[$name] ?? null; }\n}\necho (new Config())->theme;",
        "خروجی نمونه:\ndark\nنکته: نمونهٔ درس «Magic Getter» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(457,
        "Magic Setter",
        "این درس به موضوع «Magic Setter» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Magic Setter: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Magic Setter: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 457: Magic Setter\nclass Bag {\n    private array $data = [];\n    public function __set(string $name, mixed $value): void { $this->data[$name] = $value; }\n    public function get(string $name): mixed { return $this->data[$name] ?? null; }\n}\n$bag = new Bag();\n$bag->color = 'blue';\necho $bag->get('color');",
        "خروجی نمونه:\nblue\nنکته: نمونهٔ درس «Magic Setter» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(458,
        "Property Hooks",
        "این درس به موضوع «Property Hooks» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Property Hooks: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Property Hooks: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 458: Property Hooks\nclass User {\n    public string $fullName {\n        get => $this->first . ' ' . $this->last;\n    }\n    public function __construct(public string $first, public string $last) {}\n}\necho (new User('Sara', 'Ahmadi'))->fullName;",
        "خروجی نمونه:\nSara Ahmadi\nنکته: نمونهٔ درس «Property Hooks» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(459,
        "Asymmetric Property Visibility",
        "این درس به موضوع «Asymmetric Property Visibility» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Asymmetric Property Visibility: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Asymmetric Property Visibility: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 459: Asymmetric Property Visibility\nclass User {\n    public string $name = 'Sara';\n    protected int $age = 25;\n    private string $role = 'admin';\n    public function summary(): string { return \"$this->name, $this->age, $this->role\"; }\n}\necho (new User())->summary();",
        "خروجی نمونه:\nSara, 25, admin\nنکته: نمونهٔ درس «Asymmetric Property Visibility» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(460,
        "Class Destructors",
        "این درس به موضوع «Class Destructors» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Class Destructors: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Class Destructors: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 460: Class Destructors\nclass Temp {\n    public function __destruct() { echo 'destroyed'; }\n}\n$temp = new Temp();\nunset($temp);\necho ' after';",
        "خروجی نمونه:\ndestroyed after\nنکته: نمونهٔ درس «Class Destructors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(461,
        "__destruct()",
        "این درس به موضوع «__destruct()» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["__destruct(): نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "__destruct(): promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 461: __destruct()\nclass Resource {\n    public function __destruct() { echo 'closed'; }\n}\n$r = new Resource();\nunset($r);",
        "خروجی نمونه:\nclosed\nنکته: نمونهٔ درس «__destruct()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(462,
        "Object Cloning",
        "این درس به موضوع «Object Cloning» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Object Cloning: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Object Cloning: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 462: Object Cloning\n$original = new stdClass(); $original->name = 'Sara';\n$copy = clone $original;\n$copy->name = 'Ali';\necho $original->name . ' / ' . $copy->name;",
        "خروجی نمونه:\nSara / Ali\nنکته: نمونهٔ درس «Object Cloning» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(463,
        "clone Keyword",
        "این درس به موضوع «clone Keyword» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["clone Keyword: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "clone Keyword: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 463: clone Keyword\nclass User { public function __construct(public string $name) {} }\n$a = new User('Sara');\n$b = clone $a;\n$b->name = 'Mina';\necho $a->name . ' / ' . $b->name;",
        "خروجی نمونه:\nSara / Mina\nنکته: نمونهٔ درس «clone Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(464,
        "__clone()",
        "این درس به موضوع «__clone()» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["__clone(): نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "__clone(): promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 464: __clone()\nclass Id { public function __clone() { $this->id = 2; } public int $id = 1; }\n$a = new Id();\n$b = clone $a;\necho $a->id . ' / ' . $b->id;",
        "خروجی نمونه:\n1 / 2\nنکته: نمونهٔ درس «__clone()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(465,
        "Object Comparison",
        "این درس به موضوع «Object Comparison» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Object Comparison: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Object Comparison: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 465: Object Comparison\n$a = new stdClass(); $a->x = 1;\n$b = new stdClass(); $b->x = 1;\necho ($a == $b ? 'equal' : 'not equal') . ' / ' . ($a === $b ? 'identical' : 'not identical');",
        "خروجی نمونه:\nequal / not identical\nنکته: نمونهٔ درس «Object Comparison» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(466,
        "Object Serialization",
        "این درس به موضوع «Object Serialization» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Object Serialization: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Object Serialization: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 466: Object Serialization\nclass User { public function __construct(public string $name, public int $age) {} }\n$restored = unserialize(serialize(new User('Sara', 25)));\necho $restored->name . ' / ' . $restored->age;",
        "خروجی نمونه:\nSara / 25\nنکته: نمونهٔ درس «Object Serialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(467,
        "Object Lifecycle",
        "این درس به موضوع «Object Lifecycle» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Object Lifecycle: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Object Lifecycle: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 467: Object Lifecycle\nclass Lifecycle {\n    public function __construct() { echo 'created' . PHP_EOL; }\n    public function __destruct() { echo 'destroyed'; }\n}\n$obj = new Lifecycle();\nunset($obj);",
        "خروجی نمونه:\ncreated\ndestroyed\nنکته: نمونهٔ درس «Object Lifecycle» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(468,
        "Anonymous Classes",
        "این درس به موضوع «Anonymous Classes» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Anonymous Classes: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Anonymous Classes: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 468: Anonymous Classes\n$greeter = new class {\n    public function greet(): string { return 'Hello from anonymous class'; }\n};\necho $greeter->greet();",
        "خروجی نمونه:\nHello from anonymous class\nنکته: نمونهٔ درس «Anonymous Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(469,
        "Final Classes",
        "این درس به موضوع «Final Classes» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Final Classes: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Final Classes: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 469: Final Classes\nfinal class Config {\n    public const VERSION = '1.0';\n}\necho Config::VERSION;",
        "خروجی نمونه:\n1.0\nنکته: نمونهٔ درس «Final Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

    add(470,
        "Readonly Classes",
        "این درس به موضوع «Readonly Classes» در بخش کلاس، ویژگی و سازنده می‌پردازد. سازنده و __construct، پارامترها، constructor property promotion، مقدار پیش‌فرض و نوع ویژگی، readonly، دسترسی و getter/setter، magic get/set، property hooks، asymmetric visibility، destructor، clone و anonymous و final و readonly class را یاد می‌گیرید.",
        ["Readonly Classes: نحوهٔ مقداردهی و چرخهٔ عمر شیء را قبل از طراحی کلاس مشخص کنید.", "Readonly Classes: promotion و readonly کد را کوتاه می‌کنند اما قوانین سازگاری و مقداردهی را باید رعایت کنید.", "تمرین کاربردی: یک کلاس با سازندهٔ promoted، ویژگی readonly و متد دسترسی بسازید و clone و تخریب آن را نمایش دهید."],
        "<?php\n// PHP lesson 470: Readonly Classes\nreadonly class Point {\n    public function __construct(public int $x, public int $y) {}\n}\n$point = new Point(1, 2);\necho $point->x + $point->y;",
        "خروجی نمونه:\n3\nنکته: نمونهٔ درس «Readonly Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تا حد امکان ویژگی‌ها را خصوصی و تغییرناپذیر نگه دارید و منطق اعتبارسنجی را در سازنده یا متدهای کنترل‌شده قرار دهید.",
        "php");

})();
