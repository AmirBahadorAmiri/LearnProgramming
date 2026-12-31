(function () {
    const add = typescriptGroup("04. Variables and Constants");

    add(51,
        "Variable Declarations",
        "Variable Declarations: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Variable Declarations: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Variable Declarations: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variable Declarations\nfunction demo() {\n  var message = \"function scoped\";\n  if (true) {\n    var message = \"changed\";\n  }\n  console.log(message);\n}\ndemo();",
        "changed",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Variable Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(52,
        "var",
        "var: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["var: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "var: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// var\nfunction demo() {\n  var message = \"function scoped\";\n  if (true) {\n    var message = \"changed\";\n  }\n  console.log(message);\n}\ndemo();",
        "changed",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «var» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(53,
        "let",
        "let: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["let: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "let: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// let\nlet counter = 0;\ncounter = 5;\nconsole.log(counter);",
        "5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «let» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(54,
        "const",
        "const: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["const: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "const: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// const\nconst pi = 3.14;\n// pi = 3.15 would be an error\nconsole.log(pi);",
        "3.14",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «const» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(55,
        "Variable Declaration Types",
        "Variable Declaration Types: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Variable Declaration Types: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Variable Declaration Types: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variable Declaration Types\nconst title: string = \"TypeScript\";\nconst version = 5;\nconsole.log(title, version);",
        "TypeScript 5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Variable Declaration Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(56,
        "Explicit Type Annotations",
        "Explicit Type Annotations: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Explicit Type Annotations: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Explicit Type Annotations: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Explicit Type Annotations\nconst title: string = \"TypeScript\";\nconst version = 5;\nconsole.log(title, version);",
        "TypeScript 5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Explicit Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(57,
        "Type Inference",
        "Type Inference: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Type Inference: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Type Inference: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Inference\nconst title: string = \"TypeScript\";\nconst version = 5;\nconsole.log(title, version);",
        "TypeScript 5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(58,
        "Type Annotation vs Type Inference",
        "Type Annotation vs Type Inference: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Type Annotation vs Type Inference: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Type Annotation vs Type Inference: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Annotation vs Type Inference\nconst title: string = \"TypeScript\";\nconst version = 5;\nconsole.log(title, version);",
        "TypeScript 5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Type Annotation vs Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(59,
        "Variable Initialization",
        "Variable Initialization: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Variable Initialization: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Variable Initialization: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variable Initialization\nlet counter = 0;\ncounter = 5;\nconsole.log(counter);",
        "5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Variable Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(60,
        "Variable Reassignment",
        "Variable Reassignment: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Variable Reassignment: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Variable Reassignment: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variable Reassignment\nlet counter = 0;\ncounter = 5;\nconsole.log(counter);",
        "5",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Variable Reassignment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(61,
        "Multiple Variable Declarations",
        "Multiple Variable Declarations: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Multiple Variable Declarations: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Multiple Variable Declarations: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Variable Declarations\nlet a = 1, b = 2;\nconst c = 3;\nconsole.log(a + b + c);",
        "6",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Multiple Variable Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(62,
        "Scope",
        "Scope: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Scope: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Scope: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Scope\nconst value = \"global\";\nfunction show() {\n  const value = \"function\";\n  if (true) {\n    const value = \"block\";\n    console.log(value);\n  }\n  console.log(value);\n}\nshow();\nconsole.log(value);",
        "block\nfunction\nglobal",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(63,
        "Global Scope",
        "Global Scope: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Global Scope: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Global Scope: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Global Scope\nconst value = \"global\";\nfunction show() {\n  const value = \"function\";\n  if (true) {\n    const value = \"block\";\n    console.log(value);\n  }\n  console.log(value);\n}\nshow();\nconsole.log(value);",
        "block\nfunction\nglobal",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Global Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(64,
        "Function Scope",
        "Function Scope: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Function Scope: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Function Scope: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Scope\nconst value = \"global\";\nfunction show() {\n  const value = \"function\";\n  if (true) {\n    const value = \"block\";\n    console.log(value);\n  }\n  console.log(value);\n}\nshow();\nconsole.log(value);",
        "block\nfunction\nglobal",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Function Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(65,
        "Block Scope",
        "Block Scope: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Block Scope: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Block Scope: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Block Scope\nconst value = \"global\";\nfunction show() {\n  const value = \"function\";\n  if (true) {\n    const value = \"block\";\n    console.log(value);\n  }\n  console.log(value);\n}\nshow();\nconsole.log(value);",
        "block\nfunction\nglobal",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Block Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(66,
        "Lexical Scope",
        "Lexical Scope: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Lexical Scope: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Lexical Scope: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Lexical Scope\nconst value = \"global\";\nfunction show() {\n  const value = \"function\";\n  if (true) {\n    const value = \"block\";\n    console.log(value);\n  }\n  console.log(value);\n}\nshow();\nconsole.log(value);",
        "block\nfunction\nglobal",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Lexical Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(67,
        "Hoisting",
        "Hoisting: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Hoisting: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Hoisting: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Hoisting\nconsole.log(hoisted);\nvar hoisted = \"initialized\";\nconsole.log(hoisted);",
        "undefined\ninitialized",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Hoisting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(68,
        "Temporal Dead Zone",
        "Temporal Dead Zone: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Temporal Dead Zone: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Temporal Dead Zone: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Temporal Dead Zone\n// let/const values are inaccessible before initialization\nlet ready = true;\nconsole.log(\"Outside the TDZ:\", ready);",
        "Outside the TDZ: true",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Temporal Dead Zone» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(69,
        "Readonly Variables",
        "Readonly Variables: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Readonly Variables: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Readonly Variables: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Readonly Variables\nconst pi = 3.14;\n// pi = 3.15 would be an error\nconsole.log(pi);",
        "3.14",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Readonly Variables» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(70,
        "Best Practices for Variables",
        "Best Practices for Variables: متغیرها و ثابت‌ها ستون ذخیرهٔ داده در TypeScript هستند و با var، let و const اعلام می‌شوند.",
        ["Best Practices for Variables: let مقدار تغییرپذیر و const مقدار تغییرناپذیر می‌سازد؛ var دامنهٔ تابعی دارد و در کد مدرن کمتر توصیه می‌شود.", "Best Practices for Variables: نوع متغیر می‌تواند صریح نوشته شود یا از مقدار اولیه استنتاج شود؛ قواعد scope، hoisting و temporal dead zone رفتار دسترسی را تعیین می‌کنند.", "این درس بخشی از «04. Variables and Constants» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Best Practices for Variables\nconst pi = 3.14;\n// pi = 3.15 would be an error\nconsole.log(pi);",
        "3.14",
        "تا حد امکان از const استفاده کن و فقط وقتی مقدار واقعاً تغییر می‌کند let را انتخاب کن. (تمرین «Best Practices for Variables» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
