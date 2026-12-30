(function () {
    const add = goGroup("Go Output and Formatting");

    add(69, "Go Output", "در این درس «Go Output» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Go Output: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Go Output» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Go Output\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Print(\"A\")\n    fmt.Print(\"B\")\n    fmt.Println()\n    fmt.Println(\"A\", \"B\")\n}",
        "AB\nA B",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(70, "fmt Package", "در این درس «fmt Package» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt Package: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt Package\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Print(\"A\")\n    fmt.Print(\"B\")\n    fmt.Println()\n    fmt.Println(\"A\", \"B\")\n}",
        "AB\nA B",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(71, "fmt.Print", "در این درس «fmt.Print» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt.Print: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt.Print» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt.Print\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Print(\"A\")\n    fmt.Print(\"B\")\n    fmt.Println()\n    fmt.Println(\"A\", \"B\")\n}",
        "AB\nA B",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(72, "fmt.Println", "در این درس «fmt.Println» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt.Println: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt.Println» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt.Println\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Print(\"A\")\n    fmt.Print(\"B\")\n    fmt.Println()\n    fmt.Println(\"A\", \"B\")\n}",
        "AB\nA B",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(73, "fmt.Printf", "در این درس «fmt.Printf» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt.Printf: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt.Printf» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt.Printf\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Printf(\"%s has %d items\\n\", \"cart\", 3)\n    fmt.Printf(\"|%06d| %.2f\\n\", 42, 3.14159)\n}",
        "cart has 3 items\n|000042| 3.14",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(74, "Formatting Verbs", "در این درس «Formatting Verbs» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Formatting Verbs: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Formatting Verbs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Formatting Verbs\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Printf(\"%s has %d items\\n\", \"cart\", 3)\n    fmt.Printf(\"|%06d| %.2f\\n\", 42, 3.14159)\n}",
        "cart has 3 items\n|000042| 3.14",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(75, "General Formatting Verbs", "در این درس «General Formatting Verbs» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["General Formatting Verbs: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «General Formatting Verbs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// General Formatting Verbs\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p = 10\n    fmt.Printf(\"v=%v f=%.1f s=%q t=%t\\n\", 7, 2.26, \"go\", true)\n    fmt.Printf(\"ptr=%p\\n\", &p)\n}",
        "v=7 f=2.3 s=\"go\" t=true\nptr=0xc0000120a0",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(76, "Integer Formatting", "در این درس «Integer Formatting» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Integer Formatting: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Integer Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Integer Formatting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Printf(\"%s has %d items\\n\", \"cart\", 3)\n    fmt.Printf(\"|%06d| %.2f\\n\", 42, 3.14159)\n}",
        "cart has 3 items\n|000042| 3.14",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(77, "Floating-Point Formatting", "در این درس «Floating-Point Formatting» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Floating-Point Formatting: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Floating-Point Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Floating-Point Formatting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p = 10\n    fmt.Printf(\"v=%v f=%.1f s=%q t=%t\\n\", 7, 2.26, \"go\", true)\n    fmt.Printf(\"ptr=%p\\n\", &p)\n}",
        "v=7 f=2.3 s=\"go\" t=true\nptr=0xc0000120a0",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(78, "String Formatting", "در این درس «String Formatting» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["String Formatting: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «String Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// String Formatting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p = 10\n    fmt.Printf(\"v=%v f=%.1f s=%q t=%t\\n\", 7, 2.26, \"go\", true)\n    fmt.Printf(\"ptr=%p\\n\", &p)\n}",
        "v=7 f=2.3 s=\"go\" t=true\nptr=0xc0000120a0",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(79, "Boolean Formatting", "در این درس «Boolean Formatting» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Boolean Formatting: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Boolean Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Boolean Formatting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p = 10\n    fmt.Printf(\"v=%v f=%.1f s=%q t=%t\\n\", 7, 2.26, \"go\", true)\n    fmt.Printf(\"ptr=%p\\n\", &p)\n}",
        "v=7 f=2.3 s=\"go\" t=true\nptr=0xc0000120a0",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(80, "Pointer Formatting", "در این درس «Pointer Formatting» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Pointer Formatting: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Pointer Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Pointer Formatting\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p = 10\n    fmt.Printf(\"v=%v f=%.1f s=%q t=%t\\n\", 7, 2.26, \"go\", true)\n    fmt.Printf(\"ptr=%p\\n\", &p)\n}",
        "v=7 f=2.3 s=\"go\" t=true\nptr=0xc0000120a0",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(81, "Width and Precision", "در این درس «Width and Precision» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Width and Precision: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Width and Precision» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Width and Precision\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Printf(\"%s has %d items\\n\", \"cart\", 3)\n    fmt.Printf(\"|%06d| %.2f\\n\", 42, 3.14159)\n}",
        "cart has 3 items\n|000042| 3.14",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(82, "String Formatting Flags", "در این درس «String Formatting Flags» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["String Formatting Flags: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «String Formatting Flags» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// String Formatting Flags\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p = 10\n    fmt.Printf(\"v=%v f=%.1f s=%q t=%t\\n\", 7, 2.26, \"go\", true)\n    fmt.Printf(\"ptr=%p\\n\", &p)\n}",
        "v=7 f=2.3 s=\"go\" t=true\nptr=0xc0000120a0",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(83, "fmt.Sprintf", "در این درس «fmt.Sprintf» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt.Sprintf: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt.Sprintf» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt.Sprintf\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := fmt.Sprintf(\"%s-%d\", \"go\", 1)\n    b := fmt.Sprint(\"x\", 2)\n    c := fmt.Sprintln(\"ok\")\n    fmt.Print(a + \" \" + b + \" \" + c)\n}",
        "go-1 x2 ok",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(84, "fmt.Sprint", "در این درس «fmt.Sprint» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt.Sprint: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt.Sprint» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt.Sprint\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := fmt.Sprintf(\"%s-%d\", \"go\", 1)\n    b := fmt.Sprint(\"x\", 2)\n    c := fmt.Sprintln(\"ok\")\n    fmt.Print(a + \" \" + b + \" \" + c)\n}",
        "go-1 x2 ok",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(85, "fmt.Sprintln", "در این درس «fmt.Sprintln» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["fmt.Sprintln: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «fmt.Sprintln» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// fmt.Sprintln\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := fmt.Sprintf(\"%s-%d\", \"go\", 1)\n    b := fmt.Sprint(\"x\", 2)\n    c := fmt.Sprintln(\"ok\")\n    fmt.Print(a + \" \" + b + \" \" + c)\n}",
        "go-1 x2 ok",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(86, "Formatted Output", "در این درس «Formatted Output» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Formatted Output: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Formatted Output» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Formatted Output\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Print(\"A\")\n    fmt.Print(\"B\")\n    fmt.Println()\n    fmt.Println(\"A\", \"B\")\n}",
        "AB\nA B",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

    add(87, "Error Output", "در این درس «Error Output» را در Go بررسی می‌کنیم. این بخش چاپ خروجی با fmt، افعال قالب‌بندی، عرض و دقت و نوشتن خروجی خطا را توضیح می‌دهد.",
        ["Error Output: برای چاپ ساده Print/Println و برای قالب‌بندی دقیق Printf و Sprintf را به کار ببرید.","مثال «Error Output» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","افعال %v، %d، %f، %s، %t و %p را متناسب با نوع مقدار انتخاب کنید."],
        "// Error Output\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    fmt.Fprintln(os.Stderr, \"error message\")\n    fmt.Println(\"normal output\")\n}",
        "error message\nnormal output",
        "برای خروجی خطا از os.Stderr یا log استفاده کنید تا خروجی استاندارد آلوده نشود.");

})();
