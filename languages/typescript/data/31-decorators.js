(function () {
    const add = typescriptGroup("31. Decorators");

    add(642,
        "Introduction to Decorators",
        "Introduction to Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Introduction to Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Introduction to Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Decorators\nfunction logged(value: Function, context: ClassDecoratorContext) {\n  console.log(\"decorated\", context.name);\n}\n@logged\nclass Service {}\nconsole.log(new Service() instanceof Service);",
        "decorated Service\ntrue",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Introduction to Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(643,
        "Decorator Syntax",
        "Decorator Syntax: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Syntax: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Syntax: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Syntax\nfunction logged(value: Function, context: ClassDecoratorContext) {\n  console.log(\"decorated\", context.name);\n}\n@logged\nclass Service {}\nconsole.log(new Service() instanceof Service);",
        "decorated Service\ntrue",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(644,
        "Decorator Support in TypeScript",
        "Decorator Support in TypeScript: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Support in TypeScript: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Support in TypeScript: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Support in TypeScript\nfunction logged(value: Function, context: ClassDecoratorContext) {\n  console.log(\"decorated\", context.name);\n}\n@logged\nclass Service {}\nconsole.log(new Service() instanceof Service);",
        "decorated Service\ntrue",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Support in TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(645,
        "Standard Decorators",
        "Standard Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Standard Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Standard Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Standard Decorators\nfunction logged(value: Function, context: ClassDecoratorContext) {\n  console.log(\"decorated\", context.name);\n}\n@logged\nclass Service {}\nconsole.log(new Service() instanceof Service);",
        "decorated Service\ntrue",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Standard Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(646,
        "Legacy Experimental Decorators",
        "Legacy Experimental Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Legacy Experimental Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Legacy Experimental Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Legacy Experimental Decorators\nfunction sealed(constructor: Function) {\n  console.log(\"sealed\", constructor.name);\n}\n@sealed\nclass Legacy {}\nconsole.log(\"legacy ready\");",
        "sealed Legacy\nlegacy ready",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Legacy Experimental Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(647,
        "Class Decorators",
        "Class Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Class Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Class Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Decorators\nfunction logged(value: Function, context: ClassDecoratorContext) {\n  console.log(\"decorated\", context.name);\n}\n@logged\nclass Service {}\nconsole.log(new Service() instanceof Service);",
        "decorated Service\ntrue",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Class Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(648,
        "Method Decorators",
        "Method Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Method Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Method Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Method Decorators\nfunction logMethod(value: (...args: any[]) => any, context: ClassMethodDecoratorContext) {\n  console.log(\"method\", String(context.name));\n}\nclass Service {\n  @logMethod\n  save(): string { return \"saved\"; }\n}\nconsole.log(new Service().save());",
        "method save\nsaved",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Method Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(649,
        "Getter and Setter Decorators",
        "Getter and Setter Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Getter and Setter Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Getter and Setter Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Getter and Setter Decorators\nfunction logAccessor(value: Function, context: ClassGetterDecoratorContext | ClassSetterDecoratorContext) {\n  console.log(context.kind, String(context.name));\n}\nclass User {\n  @logAccessor\n  get name(): string { return \"Ali\"; }\n}\nconsole.log(new User().name);",
        "getter name\nAli",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Getter and Setter Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(650,
        "Field Decorators",
        "Field Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Field Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Field Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Field Decorators\nfunction logField(value: undefined, context: ClassFieldDecoratorContext) {\n  console.log(\"field\", String(context.name));\n}\nclass User {\n  @logField\n  name = \"Ali\";\n}\nconsole.log(new User().name);",
        "field name\nAli",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Field Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(651,
        "Accessor Decorators",
        "Accessor Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Accessor Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Accessor Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessor Decorators\nfunction logAccessor(value: Function, context: ClassAccessorDecoratorContext) {\n  console.log(\"accessor\", String(context.name));\n}\nclass User {\n  @logAccessor\n  accessor name = \"Ali\";\n}\nconsole.log(new User().name);",
        "accessor name\nAli",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Accessor Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(652,
        "Parameter Decorators",
        "Parameter Decorators: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Parameter Decorators: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Parameter Decorators: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameter Decorators\nfunction logParameter(target: Object, key: string | symbol, index: number) {\n  console.log(\"param\", String(key), index);\n}\nclass Service {\n  greet(@logParameter name: string): string { return \"Hi \" + name; }\n}\nconsole.log(new Service().greet(\"Ali\"));",
        "param greet 0\nHi Ali",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Parameter Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(653,
        "Decorator Context",
        "Decorator Context: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Context: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Context: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Context\nfunction showContext(value: Function, context: ClassDecoratorContext) {\n  console.log(context.kind, String(context.name));\n}\n@showContext\nclass Service {}",
        "class Service",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Context» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(654,
        "Decorator Metadata",
        "Decorator Metadata: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Metadata: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Metadata: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Metadata\nconst roleKey = Symbol(\"role\");\nfunction setRole(value: Function, context: ClassDecoratorContext) {\n  context.metadata[roleKey] = \"admin\";\n}\n@setRole\nclass Service {}\nconsole.log((Service as any)[Symbol.metadata][roleKey]);",
        "admin",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Metadata» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(655,
        "Decorator Composition",
        "Decorator Composition: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Composition: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Composition: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Composition\nfunction tag(label: string) {\n  return (value: Function) => console.log(\"decorated with\", label);\n}\nconst composed = (ctor: Function) => {\n  tag(\"first\")(ctor);\n  tag(\"second\")(ctor);\n};\n@composed\nclass Service {}",
        "decorated with first\ndecorated with second",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(656,
        "Decorator Factories",
        "Decorator Factories: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Factories: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Factories: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Factories\nfunction prefix(label: string) {\n  return (value: Function) => console.log(label, value.name);\n}\n@prefix(\"service:\")\nclass UserService {}",
        "service: UserService",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Factories» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(657,
        "Decorator Type Definitions",
        "Decorator Type Definitions: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Type Definitions: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Type Definitions: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Type Definitions\ntype SimpleClassDecorator = (value: Function, context: ClassDecoratorContext) => void;\nconst logClass: SimpleClassDecorator = (value, context) => {\n  console.log(\"class:\", String(context.name));\n};\n@logClass\nclass App {}",
        "class: App",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(658,
        "Decorator Best Practices",
        "Decorator Best Practices: دکوراتورها در TypeScript امکان افزودن رفتار یا متادیتا به کلاس‌ها و اعضای آن‌ها را بدون تغییر منطق اصلی فراهم می‌کنند.",
        ["Decorator Best Practices: دکوراتور استاندارد با context کار می‌کند و دکوراتورهای legacy با experimentalDecorators فعال می‌شوند؛ هر دو برای class، method، field، accessor و parameter استفاده می‌شوند.", "Decorator Best Practices: Decorator factoryها دکوراتور پارامتردار می‌سازند، ترکیب دکوراتورها ترتیب اعمال را کنترل می‌کند و context اطلاعات مفیدی مانند kind و name می‌دهد.", "این درس بخشی از «31. Decorators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Best Practices\nconsole.log(\"Use decorators for cross-cutting concerns\");",
        "Use decorators for cross-cutting concerns",
        "از دکوراتور برای جنبه‌های عرضی مانند لاگ، اعتبارسنجی و ثبت‌نام استفاده کن و منطق کسب‌وکار را داخل آن پنهان نکن. (تمرین «Decorator Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
