(function () {
    const add = goGroup("Go Packages and Modules");

    add(447, "Go Packages", "در این درس «Go Packages» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Go Packages: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Go Packages» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Go Packages\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(448, "Package Declaration", "در این درس «Package Declaration» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Package Declaration: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Package Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Package Declaration\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(449, "Package Names", "در این درس «Package Names» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Package Names: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Package Names» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Package Names\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(450, "Package Organization", "در این درس «Package Organization» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Package Organization: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Package Organization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Package Organization\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(451, "Package Imports", "در این درس «Package Imports» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Package Imports: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Package Imports» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Package Imports\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(452, "Import Paths", "در این درس «Import Paths» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Import Paths: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Import Paths» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Import Paths\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(453, "Standard Library Packages", "در این درس «Standard Library Packages» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Standard Library Packages: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Standard Library Packages» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Standard Library Packages\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, _ := strconv.Atoi(\"12\")\n    fmt.Println(n + 1)\n}",
        "13",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(454, "Third-Party Packages", "در این درس «Third-Party Packages» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Third-Party Packages: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Third-Party Packages» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Third-Party Packages\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, _ := strconv.Atoi(\"12\")\n    fmt.Println(n + 1)\n}",
        "13",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(455, "Exported Identifiers", "در این درس «Exported Identifiers» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Exported Identifiers: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Exported Identifiers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Exported Identifiers\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(456, "Unexported Identifiers", "در این درس «Unexported Identifiers» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Unexported Identifiers: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Unexported Identifiers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Unexported Identifiers\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(457, "Internal Packages", "در این درس «Internal Packages» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Internal Packages: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Internal Packages» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Internal Packages\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(458, "Package Initialization", "در این درس «Package Initialization» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Package Initialization: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Package Initialization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Package Initialization\npackage main\n\nimport \"fmt\"\n\nvar message string\n\nfunc init() {\n    message = \"initialized\"\n}\n\nfunc main() {\n    fmt.Println(message)\n}",
        "initialized",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(459, "init Function", "در این درس «init Function» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["init Function: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «init Function» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// init Function\npackage main\n\nimport \"fmt\"\n\nvar message string\n\nfunc init() {\n    message = \"initialized\"\n}\n\nfunc main() {\n    fmt.Println(message)\n}",
        "initialized",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(460, "Package-Level Variables", "در این درس «Package-Level Variables» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Package-Level Variables: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Package-Level Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Package-Level Variables\npackage main\n\nimport \"fmt\"\n\nvar message string\n\nfunc init() {\n    message = \"initialized\"\n}\n\nfunc main() {\n    fmt.Println(message)\n}",
        "initialized",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(461, "Go Modules", "در این درس «Go Modules» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Go Modules: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Go Modules» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Go Modules\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(462, "Module Declaration", "در این درس «Module Declaration» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Module Declaration: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Module Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Module Declaration\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper(\"go\"))\n}",
        "GO",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(463, "go.mod", "در این درس «go.mod» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go.mod: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go.mod» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go.mod\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(464, "go.sum", "در این درس «go.sum» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go.sum: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go.sum» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go.sum\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(465, "Module Paths", "در این درس «Module Paths» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Module Paths: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Module Paths» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Module Paths\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(466, "Module Dependencies", "در این درس «Module Dependencies» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Module Dependencies: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Module Dependencies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Module Dependencies\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(467, "Add Dependencies", "در این درس «Add Dependencies» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Add Dependencies: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Add Dependencies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Add Dependencies\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(468, "Remove Dependencies", "در این درس «Remove Dependencies» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Remove Dependencies: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Remove Dependencies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Remove Dependencies\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(469, "Update Dependencies", "در این درس «Update Dependencies» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Update Dependencies: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Update Dependencies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Update Dependencies\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(470, "go mod init", "در این درس «go mod init» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go mod init: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go mod init» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go mod init\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(471, "go mod tidy", "در این درس «go mod tidy» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go mod tidy: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go mod tidy» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go mod tidy\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(472, "go mod download", "در این درس «go mod download» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go mod download: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go mod download» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go mod download\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(473, "go mod graph", "در این درس «go mod graph» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go mod graph: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go mod graph» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go mod graph\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(474, "go mod verify", "در این درس «go mod verify» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go mod verify: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go mod verify» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go mod verify\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(475, "go get", "در این درس «go get» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go get: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go get» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go get\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(476, "go install", "در این درس «go install» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go install: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go install» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go install\n// دستورهای رایج ماژول:\n// go mod init example.com/app\n// go get example.com/pkg@v1.2.0\n// go mod tidy\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module commands\")\n}",
        "module commands",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(477, "Module Versioning", "در این درس «Module Versioning» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Module Versioning: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Module Versioning» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Module Versioning\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(478, "Semantic Import Versioning", "در این درس «Semantic Import Versioning» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Semantic Import Versioning: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Semantic Import Versioning» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Semantic Import Versioning\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(479, "Module Releases", "در این درس «Module Releases» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Module Releases: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Module Releases» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Module Releases\n// go.mod\n// module example.com/app\n// go 1.22\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"module example.com/app\")\n}",
        "module example.com/app",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(480, "Private Modules", "در این درس «Private Modules» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Private Modules: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Private Modules» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Private Modules\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(481, "Replace Directives", "در این درس «Replace Directives» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Replace Directives: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Replace Directives» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Replace Directives\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(482, "Exclude Directives", "در این درس «Exclude Directives» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Exclude Directives: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Exclude Directives» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Exclude Directives\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(483, "Retract Directives", "در این درس «Retract Directives» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Retract Directives: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Retract Directives» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Retract Directives\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(484, "Go Workspaces", "در این درس «Go Workspaces» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Go Workspaces: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Go Workspaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Go Workspaces\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(485, "go.work", "در این درس «go.work» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["go.work: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «go.work» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// go.work\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(486, "Multi-Module Workspaces", "در این درس «Multi-Module Workspaces» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Multi-Module Workspaces: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Multi-Module Workspaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Multi-Module Workspaces\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(487, "Workspace Dependencies", "در این درس «Workspace Dependencies» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Workspace Dependencies: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Workspace Dependencies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Workspace Dependencies\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(488, "Vendoring Dependencies", "در این درس «Vendoring Dependencies» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Vendoring Dependencies: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Vendoring Dependencies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Vendoring Dependencies\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

    add(489, "Vendor Directory", "در این درس «Vendor Directory» را در Go بررسی می‌کنیم. این بخش packageها، importها، init، ماژول‌ها، go.mod/go.sum، دستورهای go mod و workspace را توضیح می‌دهد.",
        ["Vendor Directory: package مرز کپسوله‌سازی است؛ شناسه‌های با حرف بزرگ exported و بقیه package-private هستند.","مثال «Vendor Directory» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","ماژول واحد نسخه‌دهی است و دستورهای go mod tidy/download/verify و go work چرخهٔ وابستگی را مدیریت می‌کنند."],
        "// Vendor Directory\n// go.work\n// go 1.22\n// use (\n//     ./app\n//     ./shared\n// )\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"workspace ready\")\n}",
        "workspace ready",
        "وابستگی‌ها را با نسخهٔ مشخص و حداقل لازم نگه دارید و go.sum را در مخزن نگه دارید.");

})();
