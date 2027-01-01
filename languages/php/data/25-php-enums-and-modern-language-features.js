(function () {
    const add = phpGroup("25. PHP Enums and Modern Language Features");

    add(571,
        "Introduction to Enumerations",
        "این درس به موضوع «Introduction to Enumerations» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Introduction to Enumerations: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Introduction to Enumerations: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 571: Introduction to Enumerations\nenum Direction { case Up; case Down; }\necho Direction::Up->name;",
        "خروجی نمونه:\nUp\nنکته: نمونهٔ درس «Introduction to Enumerations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(572,
        "Enum Declaration",
        "این درس به موضوع «Enum Declaration» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Enum Declaration: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Enum Declaration: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 572: Enum Declaration\nenum Color { case Red; case Blue; }\n$color = Color::Blue;\necho $color->name;",
        "خروجی نمونه:\nBlue\nنکته: نمونهٔ درس «Enum Declaration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(573,
        "Pure Enums",
        "این درس به موضوع «Pure Enums» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Pure Enums: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Pure Enums: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 573: Pure Enums\nenum Answer { case Yes; case No; }\n$answers = Answer::cases();\necho count($answers) . ': ' . $answers[0]->name;",
        "خروجی نمونه:\n2: Yes\nنکته: نمونهٔ درس «Pure Enums» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(574,
        "Backed Enums",
        "این درس به موضوع «Backed Enums» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Backed Enums: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Backed Enums: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 574: Backed Enums\nenum Role: string { case Admin = 'admin'; case User = 'user'; }\necho Role::from('admin')->name;",
        "خروجی نمونه:\nAdmin\nنکته: نمونهٔ درس «Backed Enums» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(575,
        "String-Backed Enums",
        "این درس به موضوع «String-Backed Enums» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["String-Backed Enums: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "String-Backed Enums: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 575: String-Backed Enums\nenum Status: string { case Active = 'active'; case Inactive = 'inactive'; }\necho Status::Inactive->value;",
        "خروجی نمونه:\ninactive\nنکته: نمونهٔ درس «String-Backed Enums» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(576,
        "Integer-Backed Enums",
        "این درس به موضوع «Integer-Backed Enums» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Integer-Backed Enums: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Integer-Backed Enums: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 576: Integer-Backed Enums\nenum Priority: int { case Low = 1; case High = 3; }\necho Priority::High->value;",
        "خروجی نمونه:\n3\nنکته: نمونهٔ درس «Integer-Backed Enums» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(577,
        "Enum Cases",
        "این درس به موضوع «Enum Cases» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Enum Cases: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Enum Cases: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 577: Enum Cases\nenum Level { case Low; case Medium; case High; }\nforeach (Level::cases() as $level) {\n    echo $level->name . ' ';\n}",
        "خروجی نمونه:\nLow Medium High \nنکته: نمونهٔ درس «Enum Cases» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(578,
        "Enum Methods",
        "این درس به موضوع «Enum Methods» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Enum Methods: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Enum Methods: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 578: Enum Methods\nenum Status: string {\n    case Active = 'active';\n    case Inactive = 'inactive';\n    public function label(): string { return ucfirst($this->value); }\n}\necho Status::Active->label();",
        "خروجی نمونه:\nActive\nنکته: نمونهٔ درس «Enum Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(579,
        "Enum Constants",
        "این درس به موضوع «Enum Constants» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Enum Constants: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Enum Constants: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 579: Enum Constants\nenum Status: string {\n    case Active = 'active';\n    public const DEFAULT = self::Active;\n}\necho Status::DEFAULT->value;",
        "خروجی نمونه:\nactive\nنکته: نمونهٔ درس «Enum Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(580,
        "Enum Interfaces",
        "این درس به موضوع «Enum Interfaces» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Enum Interfaces: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Enum Interfaces: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 580: Enum Interfaces\ninterface HasLabel { public function label(): string; }\nenum Status: string implements HasLabel {\n    case On = 'on';\n    public function label(): string { return 'Status: ' . $this->value; }\n}\necho Status::On->label();",
        "خروجی نمونه:\nStatus: on\nنکته: نمونهٔ درس «Enum Interfaces» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(581,
        "Enum Traits",
        "این درس به موضوع «Enum Traits» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Enum Traits: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Enum Traits: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 581: Enum Traits\ntrait LabelTrait { public function label(): string { return strtoupper($this->name); } }\nenum Status { use LabelTrait; case On; }\necho Status::On->label();",
        "خروجی نمونه:\nON\nنکته: نمونهٔ درس «Enum Traits» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(582,
        "cases() Method",
        "این درس به موضوع «cases() Method» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["cases() Method: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "cases() Method: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 582: cases() Method\nenum Color { case Red; case Green; case Blue; }\necho implode(', ', array_map(fn($c) => $c->name, Color::cases()));",
        "خروجی نمونه:\nRed, Green, Blue\nنکته: نمونهٔ درس «cases() Method» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(583,
        "from() Method",
        "این درس به موضوع «from() Method» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["from() Method: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "from() Method: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 583: from() Method\nenum Status: string { case Active = 'active'; }\necho Status::from('active')->name;",
        "خروجی نمونه:\nActive\nنکته: نمونهٔ درس «from() Method» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(584,
        "tryFrom() Method",
        "این درس به موضوع «tryFrom() Method» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["tryFrom() Method: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "tryFrom() Method: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 584: tryFrom() Method\nenum Status: string { case Active = 'active'; }\necho Status::from('active')->name;",
        "خروجی نمونه:\nActive\nنکته: نمونهٔ درس «tryFrom() Method» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(585,
        "Attributes",
        "این درس به موضوع «Attributes» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Attributes: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Attributes: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 585: Attributes\n#[Attribute] class Marker {}\n#[Marker]\nfunction run(): string { return 'ok'; }\necho count((new ReflectionFunction('run'))->getAttributes()) . ' attribute';",
        "خروجی نمونه:\n1 attribute\nنکته: نمونهٔ درس «Attributes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(586,
        "Attribute Classes",
        "این درس به موضوع «Attribute Classes» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Attribute Classes: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Attribute Classes: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 586: Attribute Classes\n#[Attribute]\nclass Label {\n    public function __construct(public string $text) {}\n}\n#[Label('demo')]\nclass Item {}\n$attribute = (new ReflectionClass(Item::class))->getAttributes(Label::class)[0];\necho $attribute->newInstance()->text;",
        "خروجی نمونه:\ndemo\nنکته: نمونهٔ درس «Attribute Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(587,
        "Attribute Targets",
        "این درس به موضوع «Attribute Targets» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Attribute Targets: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Attribute Targets: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 587: Attribute Targets\n#[Attribute(Attribute::TARGET_METHOD)]\nclass Route { public function __construct(public string $path) {} }\nclass Controller {\n    #[Route('/home')]\n    public function home(): string { return 'home'; }\n}\n$attr = (new ReflectionMethod(Controller::class, 'home'))->getAttributes(Route::class)[0];\necho $attr->newInstance()->path;",
        "خروجی نمونه:\n/home\nنکته: نمونهٔ درس «Attribute Targets» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(588,
        "Attribute Arguments",
        "این درس به موضوع «Attribute Arguments» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Attribute Arguments: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Attribute Arguments: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 588: Attribute Arguments\n#[Attribute]\nclass Info { public function __construct(public string $name, public int $level = 1) {} }\n#[Info('PHP', level: 3)]\nclass Demo {}\n$info = (new ReflectionClass(Demo::class))->getAttributes(Info::class)[0]->newInstance();\necho $info->name . ':' . $info->level;",
        "خروجی نمونه:\nPHP:3\nنکته: نمونهٔ درس «Attribute Arguments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(589,
        "Reflection Attributes",
        "این درس به موضوع «Reflection Attributes» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Reflection Attributes: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Reflection Attributes: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 589: Reflection Attributes\n#[Attribute] class Tag { public function __construct(public string $name) {} }\n#[Tag('php')]\nclass Article {}\nforeach ((new ReflectionClass(Article::class))->getAttributes() as $attr) {\n    echo $attr->newInstance()->name;\n}",
        "خروجی نمونه:\nphp\nنکته: نمونهٔ درس «Reflection Attributes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(590,
        "Named Arguments",
        "این درس به موضوع «Named Arguments» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Named Arguments: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Named Arguments: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 590: Named Arguments\nfunction create(string $name, int $qty = 1): string { return \"$qty x $name\"; }\necho create(qty: 2, name: 'book');",
        "خروجی نمونه:\n2 x book\nنکته: نمونهٔ درس «Named Arguments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(591,
        "Match Expressions",
        "این درس به موضوع «Match Expressions» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Match Expressions: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Match Expressions: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 591: Match Expressions\nenum Status { case On; case Off; }\necho match (Status::On) {\n    Status::On => 'Enabled',\n    Status::Off => 'Disabled',\n};",
        "خروجی نمونه:\nEnabled\nنکته: نمونهٔ درس «Match Expressions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(592,
        "Nullsafe Operator",
        "این درس به موضوع «Nullsafe Operator» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Nullsafe Operator: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Nullsafe Operator: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 592: Nullsafe Operator\n$user = (object) ['name' => 'Sara'];\necho $user?->name ?? 'Guest';\n$empty = null;\necho ' / ' . ($empty?->name ?? 'Guest');",
        "خروجی نمونه:\nSara / Guest\nنکته: نمونهٔ درس «Nullsafe Operator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(593,
        "Null Coalescing Operator",
        "این درس به موضوع «Null Coalescing Operator» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Null Coalescing Operator: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Null Coalescing Operator: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 593: Null Coalescing Operator\n$config = [];\necho $config['theme'] ?? 'default';",
        "خروجی نمونه:\ndefault\nنکته: نمونهٔ درس «Null Coalescing Operator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(594,
        "Constructor Property Promotion",
        "این درس به موضوع «Constructor Property Promotion» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Constructor Property Promotion: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Constructor Property Promotion: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 594: Constructor Property Promotion\nclass User {\n    public function __construct(public string $name, private int $age) {}\n    public function age(): int { return $this->age; }\n}\n$user = new User('Sara', 25);\necho $user->name . ' / ' . $user->age();",
        "خروجی نمونه:\nSara / 25\nنکته: نمونهٔ درس «Constructor Property Promotion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(595,
        "Readonly Properties",
        "این درس به موضوع «Readonly Properties» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Readonly Properties: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Readonly Properties: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 595: Readonly Properties\nclass Point {\n    public function __construct(public readonly int $x, public readonly int $y) {}\n}\n$p = new Point(2, 3);\necho $p->x + $p->y;",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «Readonly Properties» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(596,
        "Readonly Classes",
        "این درس به موضوع «Readonly Classes» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Readonly Classes: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Readonly Classes: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 596: Readonly Classes\nreadonly class User {\n    public function __construct(public string $name) {}\n}\necho (new User('Sara'))->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Readonly Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(597,
        "First-Class Callable Syntax",
        "این درس به موضوع «First-Class Callable Syntax» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["First-Class Callable Syntax: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "First-Class Callable Syntax: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 597: First-Class Callable Syntax\n$upper = strtoupper(...);\necho $upper('php');",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «First-Class Callable Syntax» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(598,
        "Fiber Support",
        "این درس به موضوع «Fiber Support» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Fiber Support: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Fiber Support: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 598: Fiber Support\n$fiber = new Fiber(function (): string {\n    $value = Fiber::suspend('paused');\n    return 'resumed:' . $value;\n});\necho $fiber->start() . PHP_EOL;\n$fiber->resume('ok');\necho $fiber->getReturn();",
        "خروجی نمونه:\npaused\nresumed:ok\nنکته: نمونهٔ درس «Fiber Support» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(599,
        "Property Hooks",
        "این درس به موضوع «Property Hooks» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Property Hooks: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Property Hooks: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 599: Property Hooks\nclass Product {\n    public string $label {\n        get => strtoupper($this->name);\n    }\n    public function __construct(public string $name) {}\n}\necho (new Product('book'))->label;",
        "خروجی نمونه:\nBOOK\nنکته: نمونهٔ درس «Property Hooks» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

    add(600,
        "Modern PHP Language Features",
        "این درس به موضوع «Modern PHP Language Features» در بخش Enum و ویژگی‌های مدرن PHP می‌پردازد. enum خالص و backed و caseها و متدها و ثابت‌ها و interface و traitها، متدهای cases و from و tryFrom، attributeها، آرگومان‌های نام‌دار، match، nullsafe، null coalescing، constructor promotion، readonly، first-class callable، Fiber و property hooks را یاد می‌گیرید.",
        ["Modern PHP Language Features: enum یا کلاس حالت را بر اساس مجموعهٔ بستهٔ مقادیر انتخاب کنید.", "Modern PHP Language Features: در backed enum مقادیر تکراری مجاز نیست و از tryFrom برای ورودی نامطمئن استفاده کنید.", "تمرین کاربردی: یک enum رشته‌ای با متد برچسب بسازید و از match برای نمایش آن استفاده کنید."],
        "<?php\n// PHP lesson 600: Modern PHP Language Features\nenum Status: string { case Active = 'active'; }\n$value = Status::tryFrom('active');\necho match ($value) {\n    Status::Active => 'modern match + enum',\n    default => 'unknown',\n};",
        "خروجی نمونه:\nmodern match + enum\nنکته: نمونهٔ درس «Modern PHP Language Features» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Enumها را برای حالت‌های محدود و شناخته‌شده به کار ببرید و اعلان نوع را در مرزهای تابع جدی بگیرید.",
        "php");

})();
