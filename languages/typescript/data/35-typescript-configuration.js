(function () {
    const add = typescriptGroup("35. TypeScript Configuration");

    add(726,
        "Introduction to tsconfig.json",
        "Introduction to tsconfig.json: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["Introduction to tsconfig.json: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "Introduction to tsconfig.json: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to tsconfig.json\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"ESNext\",\n    \"strict\": true\n  }\n}",
        "tsconfig.json configures TypeScript compilation",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «Introduction to tsconfig.json» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(727,
        "Creating tsconfig.json",
        "Creating tsconfig.json: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["Creating tsconfig.json: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "Creating tsconfig.json: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating tsconfig.json\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"ESNext\",\n    \"strict\": true\n  }\n}",
        "tsconfig.json created",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «Creating tsconfig.json» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(728,
        "Compiler Configuration",
        "Compiler Configuration: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["Compiler Configuration: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "Compiler Configuration: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiler Configuration\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"strict\": true,\n    \"sourceMap\": true\n  }\n}",
        "compiler configuration ready",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «Compiler Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(729,
        "Root Files",
        "Root Files: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["Root Files: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "Root Files: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Root Files\n// tsconfig.json\n{\n  \"files\": [\n    \"src/index.ts\"\n  ],\n  \"include\": [\n    \"src/**/*\"\n  ]\n}",
        "root files configured",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «Root Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(730,
        "files",
        "files: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["files: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "files: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// files\n// tsconfig.json\n{\n  \"files\": [\n    \"src/index.ts\"\n  ]\n}",
        "files = [src/index.ts]",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(731,
        "include",
        "include: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["include: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "include: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// include\n// tsconfig.json\n{\n  \"include\": [\n    \"src/**/*\"\n  ]\n}",
        "include = [src/**/*]",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «include» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(732,
        "exclude",
        "exclude: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["exclude: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "exclude: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// exclude\n// tsconfig.json\n{\n  \"exclude\": [\n    \"node_modules\",\n    \"dist\"\n  ]\n}",
        "exclude = [node_modules,dist]",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «exclude» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(733,
        "extends",
        "extends: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["extends: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "extends: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// extends\n// tsconfig.json\n{\n  \"extends\": \"./tsconfig.base.json\"\n}",
        "extends = ./tsconfig.base.json",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «extends» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(734,
        "references",
        "references: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["references: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "references: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// references\n// tsconfig.json\n{\n  \"references\": [\n    {\n      \"path\": \"./packages/app\"\n    }\n  ]\n}",
        "references = [{path:./packages/app}]",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «references» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(735,
        "compilerOptions",
        "compilerOptions: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["compilerOptions: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "compilerOptions: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// compilerOptions\n// tsconfig.json\n{\n  \"compilerOptions\": {}\n}",
        "compilerOptions configured",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «compilerOptions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(736,
        "target",
        "target: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["target: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "target: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// target\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\"\n  }\n}",
        "target = ES2022",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «target» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(737,
        "module",
        "module: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["module: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "module: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// module\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"module\": \"ESNext\"\n  }\n}",
        "module = ESNext",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «module» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(738,
        "moduleResolution",
        "moduleResolution: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["moduleResolution: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "moduleResolution: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// moduleResolution\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"moduleResolution\": \"Bundler\"\n  }\n}",
        "moduleResolution = Bundler",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «moduleResolution» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(739,
        "lib",
        "lib: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["lib: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "lib: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// lib\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"lib\": [\n      \"ES2022\",\n      \"DOM\"\n    ]\n  }\n}",
        "lib = ES2022,DOM",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «lib» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(740,
        "types",
        "types: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["types: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "types: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// types\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"types\": [\n      \"node\"\n    ]\n  }\n}",
        "types = node",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(741,
        "typeRoots",
        "typeRoots: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["typeRoots: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "typeRoots: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// typeRoots\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"typeRoots\": [\n      \"./node_modules/@types\"\n    ]\n  }\n}",
        "typeRoots = ./node_modules/@types",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «typeRoots» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(742,
        "rootDir",
        "rootDir: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["rootDir: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "rootDir: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// rootDir\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"rootDir\": \"src\"\n  }\n}",
        "rootDir = src",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «rootDir» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(743,
        "outDir",
        "outDir: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["outDir: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "outDir: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// outDir\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"outDir\": \"dist\"\n  }\n}",
        "outDir = dist",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «outDir» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(744,
        "declaration",
        "declaration: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["declaration: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "declaration: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// declaration\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"declaration\": true\n  }\n}",
        "declaration = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(745,
        "declarationMap",
        "declarationMap: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["declarationMap: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "declarationMap: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// declarationMap\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"declarationMap\": true\n  }\n}",
        "declarationMap = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «declarationMap» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(746,
        "sourceMap",
        "sourceMap: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["sourceMap: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "sourceMap: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// sourceMap\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"sourceMap\": true\n  }\n}",
        "sourceMap = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «sourceMap» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(747,
        "noEmit",
        "noEmit: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noEmit: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noEmit: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noEmit\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noEmit\": true\n  }\n}",
        "noEmit = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noEmit» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(748,
        "noEmitOnError",
        "noEmitOnError: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noEmitOnError: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noEmitOnError: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noEmitOnError\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noEmitOnError\": true\n  }\n}",
        "noEmitOnError = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noEmitOnError» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(749,
        "allowJs",
        "allowJs: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["allowJs: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "allowJs: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// allowJs\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"allowJs\": true\n  }\n}",
        "allowJs = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «allowJs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(750,
        "checkJs",
        "checkJs: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["checkJs: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "checkJs: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// checkJs\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"checkJs\": true\n  }\n}",
        "checkJs = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «checkJs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(751,
        "strict",
        "strict: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["strict: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "strict: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// strict\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"strict\": true\n  }\n}",
        "strict = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «strict» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(752,
        "strictNullChecks",
        "strictNullChecks: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["strictNullChecks: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "strictNullChecks: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// strictNullChecks\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"strictNullChecks\": true\n  }\n}",
        "strictNullChecks = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «strictNullChecks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(753,
        "strictFunctionTypes",
        "strictFunctionTypes: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["strictFunctionTypes: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "strictFunctionTypes: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// strictFunctionTypes\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"strictFunctionTypes\": true\n  }\n}",
        "strictFunctionTypes = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «strictFunctionTypes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(754,
        "strictBindCallApply",
        "strictBindCallApply: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["strictBindCallApply: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "strictBindCallApply: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// strictBindCallApply\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"strictBindCallApply\": true\n  }\n}",
        "strictBindCallApply = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «strictBindCallApply» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(755,
        "strictPropertyInitialization",
        "strictPropertyInitialization: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["strictPropertyInitialization: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "strictPropertyInitialization: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// strictPropertyInitialization\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"strictPropertyInitialization\": true\n  }\n}",
        "strictPropertyInitialization = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «strictPropertyInitialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(756,
        "noImplicitAny",
        "noImplicitAny: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noImplicitAny: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noImplicitAny: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noImplicitAny\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noImplicitAny\": true\n  }\n}",
        "noImplicitAny = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noImplicitAny» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(757,
        "noImplicitThis",
        "noImplicitThis: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noImplicitThis: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noImplicitThis: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noImplicitThis\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noImplicitThis\": true\n  }\n}",
        "noImplicitThis = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noImplicitThis» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(758,
        "noImplicitReturns",
        "noImplicitReturns: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noImplicitReturns: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noImplicitReturns: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noImplicitReturns\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noImplicitReturns\": true\n  }\n}",
        "noImplicitReturns = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noImplicitReturns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(759,
        "noFallthroughCasesInSwitch",
        "noFallthroughCasesInSwitch: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noFallthroughCasesInSwitch: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noFallthroughCasesInSwitch: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noFallthroughCasesInSwitch\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noFallthroughCasesInSwitch\": true\n  }\n}",
        "noFallthroughCasesInSwitch = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noFallthroughCasesInSwitch» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(760,
        "noUnusedLocals",
        "noUnusedLocals: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noUnusedLocals: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noUnusedLocals: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noUnusedLocals\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noUnusedLocals\": true\n  }\n}",
        "noUnusedLocals = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noUnusedLocals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(761,
        "noUnusedParameters",
        "noUnusedParameters: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noUnusedParameters: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noUnusedParameters: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noUnusedParameters\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noUnusedParameters\": true\n  }\n}",
        "noUnusedParameters = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noUnusedParameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(762,
        "exactOptionalPropertyTypes",
        "exactOptionalPropertyTypes: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["exactOptionalPropertyTypes: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "exactOptionalPropertyTypes: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// exactOptionalPropertyTypes\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"exactOptionalPropertyTypes\": true\n  }\n}",
        "exactOptionalPropertyTypes = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «exactOptionalPropertyTypes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(763,
        "noUncheckedIndexedAccess",
        "noUncheckedIndexedAccess: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["noUncheckedIndexedAccess: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "noUncheckedIndexedAccess: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// noUncheckedIndexedAccess\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"noUncheckedIndexedAccess\": true\n  }\n}",
        "noUncheckedIndexedAccess = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «noUncheckedIndexedAccess» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(764,
        "esModuleInterop",
        "esModuleInterop: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["esModuleInterop: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "esModuleInterop: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// esModuleInterop\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"esModuleInterop\": true\n  }\n}",
        "esModuleInterop = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «esModuleInterop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(765,
        "allowSyntheticDefaultImports",
        "allowSyntheticDefaultImports: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["allowSyntheticDefaultImports: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "allowSyntheticDefaultImports: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// allowSyntheticDefaultImports\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"allowSyntheticDefaultImports\": true\n  }\n}",
        "allowSyntheticDefaultImports = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «allowSyntheticDefaultImports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(766,
        "resolveJsonModule",
        "resolveJsonModule: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["resolveJsonModule: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "resolveJsonModule: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// resolveJsonModule\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"resolveJsonModule\": true\n  }\n}",
        "resolveJsonModule = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «resolveJsonModule» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(767,
        "isolatedModules",
        "isolatedModules: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["isolatedModules: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "isolatedModules: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// isolatedModules\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"isolatedModules\": true\n  }\n}",
        "isolatedModules = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «isolatedModules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(768,
        "verbatimModuleSyntax",
        "verbatimModuleSyntax: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["verbatimModuleSyntax: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "verbatimModuleSyntax: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// verbatimModuleSyntax\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"verbatimModuleSyntax\": true\n  }\n}",
        "verbatimModuleSyntax = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «verbatimModuleSyntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(769,
        "skipLibCheck",
        "skipLibCheck: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["skipLibCheck: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "skipLibCheck: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// skipLibCheck\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"skipLibCheck\": true\n  }\n}",
        "skipLibCheck = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «skipLibCheck» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(770,
        "incremental",
        "incremental: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["incremental: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "incremental: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// incremental\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"incremental\": true\n  }\n}",
        "incremental = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «incremental» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(771,
        "composite",
        "composite: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["composite: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "composite: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// composite\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"composite\": true\n  }\n}",
        "composite = true",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «composite» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(772,
        "tsBuildInfoFile",
        "tsBuildInfoFile: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["tsBuildInfoFile: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "tsBuildInfoFile: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// tsBuildInfoFile\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"tsBuildInfoFile\": \".tsbuildinfo\"\n  }\n}",
        "tsBuildInfoFile = .tsbuildinfo",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «tsBuildInfoFile» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(773,
        "TSConfig Best Practices",
        "TSConfig Best Practices: tsconfig.json پیکربندی کامپایلر TypeScript را تعیین می‌کند و انتخاب دقیق گزینه‌ها بر ایمنی نوع، خروجی و سرعت ساخت اثر می‌گذارد.",
        ["TSConfig Best Practices: گزینه‌های target، module، moduleResolution، lib، rootDir و outDir مسیر و شکل خروجی را کنترل می‌کنند و include/exclude/files دامنهٔ پروژه را مشخص می‌کنند.", "TSConfig Best Practices: گزینه‌های strict خانوادهٔ بررسی‌های نوعی را فعال می‌کنند؛ sourceMap، declaration، incremental و project references کیفیت و سرعت ساخت را مدیریت می‌کنند.", "این درس بخشی از «35. TypeScript Configuration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TSConfig Best Practices\n// tsconfig.json\n{\n  \"compilerOptions\": {\n    \"strict\": true,\n    \"skipLibCheck\": true,\n    \"sourceMap\": true\n  }\n}",
        "strict config enabled",
        "از یک tsconfig پایه با strict true شروع کن و گزینه‌ها را فقط با دلیل روشن تغییر بده. (تمرین «TSConfig Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
