(function () {
    const add = typescriptGroup("36. TypeScript Compiler and Tooling");

    add(774,
        "TypeScript Compiler Architecture",
        "TypeScript Compiler Architecture: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["TypeScript Compiler Architecture: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "TypeScript Compiler Architecture: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Compiler Architecture\nimport ts from \"typescript\";\nconst source = \"const value: number = 1;\";\nconst result = ts.transpileModule(source, {\n  compilerOptions: { target: ts.ScriptTarget.ES2020 }\n});\nconsole.log(result.outputText.trim());",
        "const value = 1;",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «TypeScript Compiler Architecture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(775,
        "TypeScript Compiler API",
        "TypeScript Compiler API: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["TypeScript Compiler API: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "TypeScript Compiler API: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Compiler API\nimport ts from \"typescript\";\nconst source = \"const value: number = 1;\";\nconst result = ts.transpileModule(source, {\n  compilerOptions: { target: ts.ScriptTarget.ES2020 }\n});\nconsole.log(result.outputText.trim());",
        "const value = 1;",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «TypeScript Compiler API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(776,
        "TypeScript Compiler Options",
        "TypeScript Compiler Options: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["TypeScript Compiler Options: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "TypeScript Compiler Options: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Compiler Options\nimport ts from \"typescript\";\nconst source = \"const value: number = 1;\";\nconst result = ts.transpileModule(source, {\n  compilerOptions: { target: ts.ScriptTarget.ES2020 }\n});\nconsole.log(result.outputText.trim());",
        "const value = 1;",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «TypeScript Compiler Options» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(777,
        "Command-Line Interface",
        "Command-Line Interface: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Command-Line Interface: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Command-Line Interface: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Command-Line Interface\n// tsc index.ts\n// tsc --project tsconfig.json\nconsole.log(\"tsc compiled the project\");",
        "tsc compiled the project",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Command-Line Interface» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(778,
        "tsc Commands",
        "tsc Commands: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["tsc Commands: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "tsc Commands: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// tsc Commands\n// tsc index.ts\n// tsc --project tsconfig.json\nconsole.log(\"tsc compiled the project\");",
        "tsc compiled the project",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «tsc Commands» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(779,
        "Compiling Single Files",
        "Compiling Single Files: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Compiling Single Files: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Compiling Single Files: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiling Single Files\n// tsc index.ts\n// tsc --project tsconfig.json\nconsole.log(\"tsc compiled the project\");",
        "tsc compiled the project",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Compiling Single Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(780,
        "Compiling Projects",
        "Compiling Projects: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Compiling Projects: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Compiling Projects: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiling Projects\n// tsc index.ts\n// tsc --project tsconfig.json\nconsole.log(\"tsc compiled the project\");",
        "tsc compiled the project",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Compiling Projects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(781,
        "Watch Mode",
        "Watch Mode: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Watch Mode: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Watch Mode: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Watch Mode\n// tsc --watch\nconsole.log(\"watching for changes\");",
        "watching for changes",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Watch Mode» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(782,
        "Build Mode",
        "Build Mode: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Build Mode: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Build Mode: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Build Mode\n// tsc --build\nconsole.log(\"project references built in order\");",
        "project references built in order",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Build Mode» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(783,
        "Incremental Compilation",
        "Incremental Compilation: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Incremental Compilation: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Incremental Compilation: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Incremental Compilation\n// tsc --build\nconsole.log(\"project references built in order\");",
        "project references built in order",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Incremental Compilation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(784,
        "Project References",
        "Project References: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Project References: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Project References: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Project References\n// tsc --build\nconsole.log(\"project references built in order\");",
        "project references built in order",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Project References» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(785,
        "Build Dependencies",
        "Build Dependencies: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Build Dependencies: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Build Dependencies: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Build Dependencies\n// tsc --build\nconsole.log(\"project references built in order\");",
        "project references built in order",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Build Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(786,
        "Declaration Generation",
        "Declaration Generation: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Declaration Generation: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Declaration Generation: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration Generation\n// tsc --declaration --sourceMap\nconsole.log(\"index.d.ts and index.js.map generated\");",
        "index.d.ts and index.js.map generated",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Declaration Generation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(787,
        "Source Maps",
        "Source Maps: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Source Maps: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Source Maps: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Source Maps\n// tsc --declaration --sourceMap\nconsole.log(\"index.d.ts and index.js.map generated\");",
        "index.d.ts and index.js.map generated",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Source Maps» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(788,
        "Compiler Diagnostics",
        "Compiler Diagnostics: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Compiler Diagnostics: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Compiler Diagnostics: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiler Diagnostics\n// tsc reports TS2322 for assigning string to number\nconst message = \"Compile-time diagnostics report type errors\";\nconsole.log(message);",
        "Compile-time diagnostics report type errors",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Compiler Diagnostics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(789,
        "Compiler Errors",
        "Compiler Errors: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Compiler Errors: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Compiler Errors: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiler Errors\n// tsc reports TS2322 for assigning string to number\nconst message = \"Compile-time diagnostics report type errors\";\nconsole.log(message);",
        "Compile-time diagnostics report type errors",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Compiler Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(790,
        "Compiler Performance",
        "Compiler Performance: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Compiler Performance: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Compiler Performance: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiler Performance\nconsole.log(\"Use incremental builds and skipLibCheck for faster compilation\");",
        "Use incremental builds and skipLibCheck for faster compilation",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Compiler Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(791,
        "TypeScript Language Service",
        "TypeScript Language Service: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["TypeScript Language Service: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "TypeScript Language Service: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Language Service\n// Language Service provides completions, diagnostics and hover info\nconst editor = \"VS Code\";\nconsole.log(editor, \"uses TypeScript Language Service\");",
        "VS Code uses TypeScript Language Service",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «TypeScript Language Service» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(792,
        "Language Server Protocol",
        "Language Server Protocol: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Language Server Protocol: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Language Server Protocol: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Language Server Protocol\n// Language Service provides completions, diagnostics and hover info\nconst editor = \"VS Code\";\nconsole.log(editor, \"uses TypeScript Language Service\");",
        "VS Code uses TypeScript Language Service",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Language Server Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(793,
        "Editor Integration",
        "Editor Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Editor Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Editor Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Editor Integration\n// Language Service provides completions, diagnostics and hover info\nconst editor = \"VS Code\";\nconsole.log(editor, \"uses TypeScript Language Service\");",
        "VS Code uses TypeScript Language Service",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Editor Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(794,
        "Visual Studio Code Integration",
        "Visual Studio Code Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Visual Studio Code Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Visual Studio Code Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Visual Studio Code Integration\n// Language Service provides completions, diagnostics and hover info\nconst editor = \"VS Code\";\nconsole.log(editor, \"uses TypeScript Language Service\");",
        "VS Code uses TypeScript Language Service",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Visual Studio Code Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(795,
        "TypeScript Playground",
        "TypeScript Playground: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["TypeScript Playground: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "TypeScript Playground: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Playground\nconst playground: string = \"TypeScript Playground\";\nconsole.log(playground, \"runs in the browser\");",
        "TypeScript Playground runs in the browser",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «TypeScript Playground» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(796,
        "Build Tool Integration",
        "Build Tool Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Build Tool Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Build Tool Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Build Tool Integration\nconsole.log(\"Type checking can run separately from bundling\");",
        "Type checking can run separately from bundling",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Build Tool Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(797,
        "Webpack Integration",
        "Webpack Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Webpack Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Webpack Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Webpack Integration\n// webpack.config.js: { test: /\\.tsx?$/, loader: \"ts-loader\" }\nconsole.log(\"Webpack compiles TypeScript with ts-loader\");",
        "Webpack compiles TypeScript with ts-loader",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Webpack Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(798,
        "Vite Integration",
        "Vite Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Vite Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Vite Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vite Integration\n// vite.config.ts\nexport default { server: { port: 5173 } };\nconsole.log(\"Vite runs TypeScript directly\");",
        "Vite runs TypeScript directly",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Vite Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(799,
        "Rollup Integration",
        "Rollup Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Rollup Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Rollup Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Rollup Integration\n// rollup.config.js with @rollup/plugin-typescript\nconsole.log(\"Rollup bundles TypeScript\");",
        "Rollup bundles TypeScript",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Rollup Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(800,
        "esbuild Integration",
        "esbuild Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["esbuild Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "esbuild Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// esbuild Integration\n// esbuild app.ts --bundle --outfile=dist/app.js\nconsole.log(\"esbuild transpiles TypeScript\");",
        "esbuild transpiles TypeScript",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «esbuild Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(801,
        "Babel Integration",
        "Babel Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Babel Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Babel Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Babel Integration\n// @babel/preset-typescript strips types\nconsole.log(\"Babel removes TypeScript types\");",
        "Babel removes TypeScript types",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Babel Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(802,
        "SWC Integration",
        "SWC Integration: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["SWC Integration: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "SWC Integration: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SWC Integration\n// swc compiles TypeScript to JavaScript\nconsole.log(\"SWC fast compilation\");",
        "SWC fast compilation",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «SWC Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(803,
        "Bundlers and TypeScript",
        "Bundlers and TypeScript: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["Bundlers and TypeScript: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "Bundlers and TypeScript: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bundlers and TypeScript\nconsole.log(\"bundle ready\");",
        "bundle ready",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «Bundlers and TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(804,
        "TypeScript Tooling Best Practices",
        "TypeScript Tooling Best Practices: ابزارهای TypeScript از کامپایلر tsc و Language Service تا Playground و یکپارچگی با bundlerها را شامل می‌شوند.",
        ["TypeScript Tooling Best Practices: tsc فایل‌ها و پروژه‌ها را کامپایل می‌کند؛ watch، build، incremental و project references چرخهٔ ساخت را سریع‌تر می‌کنند.", "TypeScript Tooling Best Practices: Compiler API و Language Service امکان تحلیل کد را برای ابزارها فراهم می‌کنند و Webpack، Vite، Rollup، esbuild، Babel و SWC TypeScript را پردازش می‌کنند.", "این درس بخشی از «36. TypeScript Compiler and Tooling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Tooling Best Practices\nconsole.log(\"Use one tsconfig and type-check separately from bundling\");",
        "Use one tsconfig and type-check separately from bundling",
        "برای بررسی نوع از tsc --noEmit و برای ساخت از bundler استفاده کن تا هر ابزار کار خودش را انجام دهد. (تمرین «TypeScript Tooling Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
