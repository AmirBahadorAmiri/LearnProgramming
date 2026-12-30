(function () {
    const add = goGroup("Go Toolchain and Development Tools");

    add(753, "Go Toolchain", "در این درس «Go Toolchain» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Toolchain: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Toolchain» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Toolchain\n// Package demo shows documentation comments.\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go doc fmt.Println\")\n}",
        "go doc fmt.Println",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(754, "go Command", "در این درس «go Command» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go Command: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go Command» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go Command\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(755, "go run", "در این درس «go run» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go run: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go run» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go run\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(756, "go build", "در این درس «go build» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go build: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go build» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go build\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(757, "go install", "در این درس «go install» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go install: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go install» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go install\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(758, "go test", "در این درس «go test» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go test: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go test» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go test\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(759, "go vet", "در این درس «go vet» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go vet: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go vet» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go vet\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"static analysis catches bugs early\")\n}",
        "static analysis catches bugs early",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(760, "go fmt", "در این درس «go fmt» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go fmt: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go fmt» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go fmt\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gofmt formats Go source\")\n}",
        "gofmt formats Go source",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(761, "go doc", "در این درس «go doc» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go doc: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go doc» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go doc\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(762, "go list", "در این درس «go list» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go list: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go list» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go list\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(763, "go env", "در این درس «go env» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go env: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go env» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go env\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(764, "go version", "در این درس «go version» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go version: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go version» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go version\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(765, "go clean", "در این درس «go clean» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go clean: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go clean» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go clean\n// دستورهای پرکاربرد:\n// go run .\n// go build -o app .\n// go test ./...\n// go vet ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go toolchain\")\n}",
        "go toolchain",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(766, "go generate", "در این درس «go generate» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go generate: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go generate» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go generate\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(767, "go tool", "در این درس «go tool» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go tool: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go tool» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go tool\n// Package demo shows documentation comments.\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go doc fmt.Println\")\n}",
        "go doc fmt.Println",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(768, "go work", "در این درس «go work» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go work: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go work» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go work\n// Package demo shows documentation comments.\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go doc fmt.Println\")\n}",
        "go doc fmt.Println",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(769, "Go Compiler", "در این درس «Go Compiler» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Compiler: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Compiler» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Compiler\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(770, "Go Assembler", "در این درس «Go Assembler» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Assembler: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Assembler» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Assembler\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(771, "Go Linker", "در این درس «Go Linker» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Linker: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Linker» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Linker\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(772, "Go Build Flags", "در این درس «Go Build Flags» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Build Flags: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Build Flags» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Build Flags\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(773, "Build Constraints", "در این درس «Build Constraints» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Build Constraints: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Build Constraints» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Build Constraints\n// برای کراس کامپایل:\n// GOOS=linux GOARCH=amd64 go build -o app-linux .\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"cross compile\")\n}",
        "cross compile",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(774, "Build Tags", "در این درس «Build Tags» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Build Tags: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Build Tags» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Build Tags\n// برای کراس کامپایل:\n// GOOS=linux GOARCH=amd64 go build -o app-linux .\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"cross compile\")\n}",
        "cross compile",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(775, "Cross Compilation", "در این درس «Cross Compilation» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Cross Compilation: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Cross Compilation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Cross Compilation\n// برای کراس کامپایل:\n// GOOS=linux GOARCH=amd64 go build -o app-linux .\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"cross compile\")\n}",
        "cross compile",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(776, "GOOS", "در این درس «GOOS» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["GOOS: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «GOOS» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// GOOS\n// برای کراس کامپایل:\n// GOOS=linux GOARCH=amd64 go build -o app-linux .\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"cross compile\")\n}",
        "cross compile",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(777, "GOARCH", "در این درس «GOARCH» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["GOARCH: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «GOARCH» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// GOARCH\n// برای کراس کامپایل:\n// GOOS=linux GOARCH=amd64 go build -o app-linux .\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"cross compile\")\n}",
        "cross compile",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(778, "Go Debugging", "در این درس «Go Debugging» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Debugging: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Debugging» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Debugging\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gopls and dlv\")\n}",
        "gopls and dlv",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(779, "Delve Debugger", "در این درس «Delve Debugger» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Delve Debugger: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Delve Debugger» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Delve Debugger\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gopls and dlv\")\n}",
        "gopls and dlv",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(780, "Debugging with VS Code", "در این درس «Debugging with VS Code» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Debugging with VS Code: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Debugging with VS Code» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Debugging with VS Code\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gopls and dlv\")\n}",
        "gopls and dlv",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(781, "Debugging with GoLand", "در این درس «Debugging with GoLand» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Debugging with GoLand: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Debugging with GoLand» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Debugging with GoLand\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gopls and dlv\")\n}",
        "gopls and dlv",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(782, "Go Language Server", "در این درس «Go Language Server» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Language Server: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Language Server» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Language Server\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gopls and dlv\")\n}",
        "gopls and dlv",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(783, "gopls", "در این درس «gopls» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["gopls: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «gopls» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// gopls\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gopls and dlv\")\n}",
        "gopls and dlv",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(784, "Code Formatting", "در این درس «Code Formatting» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Code Formatting: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Code Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Code Formatting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"gofmt formats Go source\")\n}",
        "gofmt formats Go source",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(785, "Static Analysis", "در این درس «Static Analysis» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Static Analysis: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Static Analysis» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Static Analysis\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"static analysis catches bugs early\")\n}",
        "static analysis catches bugs early",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(786, "go vet", "در این درس «go vet» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go vet: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go vet» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go vet\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"static analysis catches bugs early\")\n}",
        "static analysis catches bugs early",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(787, "Staticcheck", "در این درس «Staticcheck» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Staticcheck: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Staticcheck» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Staticcheck\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"static analysis catches bugs early\")\n}",
        "static analysis catches bugs early",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(788, "Linting", "در این درس «Linting» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Linting: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Linting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Linting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"static analysis catches bugs early\")\n}",
        "static analysis catches bugs early",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(789, "golangci-lint", "در این درس «golangci-lint» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["golangci-lint: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «golangci-lint» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// golangci-lint\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"static analysis catches bugs early\")\n}",
        "static analysis catches bugs early",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(790, "Code Generation", "در این درس «Code Generation» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Code Generation: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Code Generation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Code Generation\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(791, "go generate", "در این درس «go generate» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["go generate: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «go generate» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// go generate\n//go:generate echo generate\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build and generate\")\n}",
        "build and generate",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(792, "Go Documentation", "در این درس «Go Documentation» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Documentation: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Documentation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Documentation\n// Package demo shows documentation comments.\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go doc fmt.Println\")\n}",
        "go doc fmt.Println",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(793, "Go Doc Comments", "در این درس «Go Doc Comments» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Go Doc Comments: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Go Doc Comments» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Go Doc Comments\n// Package demo shows documentation comments.\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go doc fmt.Println\")\n}",
        "go doc fmt.Println",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

    add(794, "Package Documentation", "در این درس «Package Documentation» را در Go بررسی می‌کنیم. این بخش دستورهای go، build/run/test/vet/fmt/doc، toolchain، debugger، gopls، lint و تولید کد را توضیح می‌دهد.",
        ["Package Documentation: دستورهای go چرخهٔ توسعه را یکپارچه می‌کنند و ابزارهایی مثل gofmt/go vet کیفیت را خودکار می‌سنجند.","مثال «Package Documentation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای عیب‌یابی از Delve و VS Code/GoLand و برای ویرایش هوشمند از gopls استفاده کنید."],
        "// Package Documentation\n// Package demo shows documentation comments.\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"go doc fmt.Println\")\n}",
        "go doc fmt.Println",
        "go vet و golangci-lint را در CI اجرا کنید و build tagها را برای کدهای وابسته به سیستم‌عامل به کار ببرید.");

})();
