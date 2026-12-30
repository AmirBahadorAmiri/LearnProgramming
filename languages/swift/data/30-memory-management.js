(function () {
    const add = swiftGroup("30. Swift Memory Management");

    add(982,
        "Swift Memory Management",
        "Swift Memory Management: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Swift Memory Management: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Swift Memory Management: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Memory Management\nclass Account {\n    let id: Int\n    init(id: Int) { self.id = id }\n}\nlet account = Account(id: 7)\nprint(account.id)",
        "7",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Swift Memory Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(983,
        "Automatic Reference Counting",
        "Automatic Reference Counting: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Automatic Reference Counting: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Automatic Reference Counting: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Automatic Reference Counting\nclass Account {\n    let id: Int\n    init(id: Int) { self.id = id }\n}\nlet account = Account(id: 7)\nprint(account.id)",
        "7",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Automatic Reference Counting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(984,
        "ARC",
        "ARC: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["ARC: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "ARC: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ARC\nclass Account {\n    let id: Int\n    init(id: Int) { self.id = id }\n}\nlet account = Account(id: 7)\nprint(account.id)",
        "7",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «ARC» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(985,
        "Reference Counting",
        "Reference Counting: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Reference Counting: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Reference Counting: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reference Counting\nclass Account {\n    let id: Int\n    init(id: Int) { self.id = id }\n}\nlet account = Account(id: 7)\nprint(account.id)",
        "7",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Reference Counting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(986,
        "Strong References",
        "Strong References: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Strong References: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Strong References: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strong References\nclass Account {\n    let id: Int\n    init(id: Int) { self.id = id }\n}\nlet account = Account(id: 7)\nprint(account.id)",
        "7",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Strong References» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(987,
        "Weak References",
        "Weak References: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Weak References: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Weak References: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Weak References\nclass Node { let value = 1 }\nclass Holder { weak var object: Node? }\nlet holder = Holder()\nvar node: Node? = Node()\nholder.object = node\nprint(holder.object != nil)\nnode = nil\nprint(holder.object == nil)",
        "true\ntrue",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Weak References» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(988,
        "weak Keyword",
        "weak Keyword: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["weak Keyword: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "weak Keyword: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// weak Keyword\nclass Node { let value = 1 }\nclass Holder { weak var object: Node? }\nlet holder = Holder()\nvar node: Node? = Node()\nholder.object = node\nprint(holder.object != nil)\nnode = nil\nprint(holder.object == nil)",
        "true\ntrue",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «weak Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(989,
        "Unowned References",
        "Unowned References: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Unowned References: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Unowned References: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unowned References\nclass Child { let value = 1 }\nclass Owner {\n    unowned let child: Child\n    init(child: Child) { self.child = child }\n}\nlet child = Child()\nprint(Owner(child: child).child.value)",
        "1",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Unowned References» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(990,
        "unowned Keyword",
        "unowned Keyword: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["unowned Keyword: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "unowned Keyword: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// unowned Keyword\nclass Child { let value = 1 }\nclass Owner {\n    unowned let child: Child\n    init(child: Child) { self.child = child }\n}\nlet child = Child()\nprint(Owner(child: child).child.value)",
        "1",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «unowned Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(991,
        "Unowned Optional References",
        "Unowned Optional References: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Unowned Optional References: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Unowned Optional References: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unowned Optional References\nclass Child2 { let value = 1 }\nclass Owner2 {\n    unowned let child: Child2?\n    init(child: Child2?) { self.child = child }\n}\nprint(Owner2(child: Child2()).child != nil)",
        "true",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Unowned Optional References» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(992,
        "Strong Reference Cycles",
        "Strong Reference Cycles: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Strong Reference Cycles: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Strong Reference Cycles: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strong Reference Cycles\nclass Parent { var child: Child? }\nclass Child { weak var parent: Parent? }\nlet parent = Parent()\nlet child = Child()\nparent.child = child\nchild.parent = parent\nprint(child.parent === parent)",
        "true",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Strong Reference Cycles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(993,
        "Retain Cycles",
        "Retain Cycles: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Retain Cycles: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Retain Cycles: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Retain Cycles\nclass Parent { var child: Child? }\nclass Child { weak var parent: Parent? }\nlet parent = Parent()\nlet child = Child()\nparent.child = child\nchild.parent = parent\nprint(child.parent === parent)",
        "true",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Retain Cycles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(994,
        "Reference Cycles Between Objects",
        "Reference Cycles Between Objects: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Reference Cycles Between Objects: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Reference Cycles Between Objects: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reference Cycles Between Objects\nclass Parent { var child: Child? }\nclass Child { weak var parent: Parent? }\nlet parent = Parent()\nlet child = Child()\nparent.child = child\nchild.parent = parent\nprint(child.parent === parent)",
        "true",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Reference Cycles Between Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(995,
        "Reference Cycles with Closures",
        "Reference Cycles with Closures: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Reference Cycles with Closures: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Reference Cycles with Closures: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reference Cycles with Closures\nclass Controller {\n    var handler: (() -> Void)?\n    func setup() {\n        handler = { [weak self] in\n            print(self != nil ? \"alive\" : \"gone\")\n        }\n    }\n}\nlet controller = Controller()\ncontroller.setup()\ncontroller.handler?()",
        "alive",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Reference Cycles with Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(996,
        "Capture Lists",
        "Capture Lists: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Capture Lists: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Capture Lists: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Capture Lists\nclass Controller {\n    var handler: (() -> Void)?\n    func setup() {\n        handler = { [weak self] in\n            print(self != nil ? \"alive\" : \"gone\")\n        }\n    }\n}\nlet controller = Controller()\ncontroller.setup()\ncontroller.handler?()",
        "alive",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Capture Lists» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(997,
        "Weak Self",
        "Weak Self: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Weak Self: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Weak Self: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Weak Self\nclass Controller {\n    var handler: (() -> Void)?\n    func setup() {\n        handler = { [weak self] in\n            print(self != nil ? \"alive\" : \"gone\")\n        }\n    }\n}\nlet controller = Controller()\ncontroller.setup()\ncontroller.handler?()",
        "alive",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Weak Self» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(998,
        "Unowned Self",
        "Unowned Self: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Unowned Self: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Unowned Self: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unowned Self\nclass Controller2 {\n    var handler: (() -> Void)?\n    func setup() {\n        handler = { [unowned self] in\n            print(\"owned\")\n        }\n    }\n}\nlet controller2 = Controller2()\ncontroller2.setup()\ncontroller2.handler?()",
        "owned",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Unowned Self» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(999,
        "Memory Leaks",
        "Memory Leaks: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Memory Leaks: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Memory Leaks: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Leaks\nclass Node2 { var next: Node2? }\nlet node2 = Node2()\nprint(type(of: node2))",
        "Node2",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Memory Leaks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1000,
        "Memory Graph Debugging",
        "Memory Graph Debugging: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Memory Graph Debugging: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Memory Graph Debugging: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Graph Debugging\nclass Node2 { var next: Node2? }\nlet node2 = Node2()\nprint(type(of: node2))",
        "Node2",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Memory Graph Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1001,
        "Object Lifetime",
        "Object Lifetime: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Object Lifetime: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Object Lifetime: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Lifetime\nclass Node2 { var next: Node2? }\nlet node2 = Node2()\nprint(type(of: node2))",
        "Node2",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Object Lifetime» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1002,
        "Deinitialization",
        "Deinitialization: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Deinitialization: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Deinitialization: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Deinitialization\nclass Resource {\n    deinit { print(\"released\") }\n}\nfunc use() {\n    let resource = Resource()\n    print(\"using\")\n    _ = resource\n}\nuse()\nprint(\"done\")",
        "using\nreleased\ndone",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Deinitialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1003,
        "Value Types and Memory",
        "Value Types and Memory: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Value Types and Memory: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Value Types and Memory: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Value Types and Memory\nvar first = [1, 2, 3]\nvar second = first\nsecond.append(4)\nprint(first.count, second.count)",
        "3 4",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Value Types and Memory» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1004,
        "Copy-on-Write",
        "Copy-on-Write: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Copy-on-Write: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Copy-on-Write: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Copy-on-Write\nvar first = [1, 2, 3]\nvar second = first\nsecond.append(4)\nprint(first.count, second.count)",
        "3 4",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Copy-on-Write» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1005,
        "Exclusivity of Access",
        "Exclusivity of Access: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Exclusivity of Access: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Exclusivity of Access: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exclusivity of Access\nfunc increment(_ value: inout Int) {\n    value += 1\n}\nvar number = 1\nincrement(&number)\nprint(number)",
        "2",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Exclusivity of Access» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1006,
        "Memory Safety",
        "Memory Safety: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Memory Safety: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Memory Safety: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Safety\nclass Box { var value = 0 }\nlet box = Box()\nbox.value = 5\nprint(box.value)",
        "5",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Memory Safety» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1007,
        "Access Conflicts",
        "Access Conflicts: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Access Conflicts: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Access Conflicts: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Conflicts\nclass Box { var value = 0 }\nlet box = Box()\nbox.value = 5\nprint(box.value)",
        "5",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Access Conflicts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1008,
        "Inout Access",
        "Inout Access: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Inout Access: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Inout Access: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Inout Access\nfunc increment(_ value: inout Int) {\n    value += 1\n}\nvar number = 1\nincrement(&number)\nprint(number)",
        "2",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Inout Access» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1009,
        "Overlapping Access",
        "Overlapping Access: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Overlapping Access: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Overlapping Access: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overlapping Access\nfunc increment(_ value: inout Int) {\n    value += 1\n}\nvar number = 1\nincrement(&number)\nprint(number)",
        "2",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Overlapping Access» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1010,
        "Memory Management Best Practices",
        "Memory Management Best Practices: Swift با ARC تعداد ارجاع‌های قوی را می‌شمارد و حافظهٔ اشیاء را آزاد می‌کند؛ weak و unowned چرخه‌های مرجع را می‌شکنند.",
        ["Memory Management Best Practices: مرجع strong مالکیت دارد، weak اختیاری و صفرشونده است و unowned فرض می‌کند شیء تا پایان عمر مرجع زنده می‌ماند.", "Memory Management Best Practices: چرخه‌های بین دو کلاس یا closureها با capture list، weak self و unowned self مدیریت می‌شوند؛ value typeها کپی مستقل دارند.", "این درس بخشی از «30. Swift Memory Management» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Management Best Practices\nclass Box { var value = 0 }\nlet box = Box()\nbox.value = 5\nprint(box.value)",
        "5",
        "در closureهایی که self را capture می‌کنند از [weak self] استفاده کن و چرخه‌های مرجع را با Memory Graph Debugger بررسی کن. (تمرین «Memory Management Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
