(function () {
    const add = goGroup("Go Slices");

    add(240, "Go Slices", "در این درس «Go Slices» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Go Slices: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Go Slices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Go Slices\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(241, "Slice Declaration", "در این درس «Slice Declaration» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Declaration: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Declaration\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(242, "Create Slice", "در این درس «Create Slice» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Create Slice: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Create Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Create Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(243, "Slice Literals", "در این درس «Slice Literals» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Literals: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Literals\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(244, "Slice Length", "در این درس «Slice Length» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Length: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Length» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Length\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(245, "Slice Capacity", "در این درس «Slice Capacity» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Capacity: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Capacity» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Capacity\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(246, "Slice Indexing", "در این درس «Slice Indexing» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Indexing: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Indexing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Indexing\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(247, "Access Slice Elements", "در این درس «Access Slice Elements» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Access Slice Elements: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Access Slice Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Access Slice Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    s := []string{\"a\", \"b\", \"c\"}\n    s[1] = \"B\"\n    for i, v := range s {\n        fmt.Println(i, v)\n    }\n}",
        "0 a\n1 B\n2 c",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(248, "Modify Slice Elements", "در این درس «Modify Slice Elements» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Modify Slice Elements: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Modify Slice Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Modify Slice Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    s := []string{\"a\", \"b\", \"c\"}\n    s[1] = \"B\"\n    for i, v := range s {\n        fmt.Println(i, v)\n    }\n}",
        "0 a\n1 B\n2 c",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(249, "Slice Expressions", "در این درس «Slice Expressions» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Expressions: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Expressions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Expressions\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{0, 1, 2, 3, 4}\n    s := a[1:4]\n    full := a[1:4:5]\n    fmt.Println(s, len(s), cap(s))\n    fmt.Println(full, len(full), cap(full))\n}",
        "[1 2 3] 3 4\n[1 2 3] 3 4",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(250, "Slice from an Array", "در این درس «Slice from an Array» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice from an Array: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice from an Array» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice from an Array\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{0, 1, 2, 3, 4}\n    s := a[1:4]\n    full := a[1:4:5]\n    fmt.Println(s, len(s), cap(s))\n    fmt.Println(full, len(full), cap(full))\n}",
        "[1 2 3] 3 4\n[1 2 3] 3 4",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(251, "Slice from Another Slice", "در این درس «Slice from Another Slice» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice from Another Slice: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice from Another Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice from Another Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{0, 1, 2, 3, 4}\n    s := a[1:4]\n    full := a[1:4:5]\n    fmt.Println(s, len(s), cap(s))\n    fmt.Println(full, len(full), cap(full))\n}",
        "[1 2 3] 3 4\n[1 2 3] 3 4",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(252, "Full Slice Expressions", "در این درس «Full Slice Expressions» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Full Slice Expressions: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Full Slice Expressions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Full Slice Expressions\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{0, 1, 2, 3, 4}\n    s := a[1:4]\n    full := a[1:4:5]\n    fmt.Println(s, len(s), cap(s))\n    fmt.Println(full, len(full), cap(full))\n}",
        "[1 2 3] 3 4\n[1 2 3] 3 4",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(253, "Modify Slice", "در این درس «Modify Slice» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Modify Slice: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Modify Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Modify Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    s := []string{\"a\", \"b\", \"c\"}\n    s[1] = \"B\"\n    for i, v := range s {\n        fmt.Println(i, v)\n    }\n}",
        "0 a\n1 B\n2 c",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(254, "Append to a Slice", "در این درس «Append to a Slice» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Append to a Slice: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Append to a Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Append to a Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    s := []int{1, 2}\n    s = append(s, 3, 4)\n    fmt.Println(s, len(s), cap(s))\n}",
        "[1 2 3 4] 4 4",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(255, "append Function", "در این درس «append Function» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["append Function: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «append Function» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// append Function\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    s := []int{1, 2}\n    s = append(s, 3, 4)\n    fmt.Println(s, len(s), cap(s))\n}",
        "[1 2 3 4] 4 4",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(256, "Copy a Slice", "در این درس «Copy a Slice» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Copy a Slice: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Copy a Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Copy a Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(257, "copy Function", "در این درس «copy Function» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["copy Function: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «copy Function» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// copy Function\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{1, 2, 3, 4}\n    b := make([]int, 3)\n    n := copy(b, a)\n    a = append(a[:1], a[2:]...)\n    fmt.Println(n, b, a)\n}",
        "3 [1 2 3] [1 3 4]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(258, "Remove Slice Elements", "در این درس «Remove Slice Elements» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Remove Slice Elements: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Remove Slice Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Remove Slice Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{1, 2, 3, 4}\n    b := make([]int, 3)\n    n := copy(b, a)\n    a = append(a[:1], a[2:]...)\n    fmt.Println(n, b, a)\n}",
        "3 [1 2 3] [1 3 4]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(259, "Slice Iteration", "در این درس «Slice Iteration» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Iteration: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Iteration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Iteration\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    s := []string{\"a\", \"b\", \"c\"}\n    s[1] = \"B\"\n    for i, v := range s {\n        fmt.Println(i, v)\n    }\n}",
        "0 a\n1 B\n2 c",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(260, "Nil Slices", "در این درس «Nil Slices» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Nil Slices: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Nil Slices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Nil Slices\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(261, "Empty Slices", "در این درس «Empty Slices» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Empty Slices: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Empty Slices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Empty Slices\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(262, "Slice Memory Layout", "در این درس «Slice Memory Layout» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Memory Layout: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Memory Layout» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Memory Layout\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    base := []int{1, 2, 3}\n    part := base[:2]\n    part[0] = 9\n    fmt.Println(base, part)\n}",
        "[9 2 3] [9 2]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(263, "Slice Backing Arrays", "در این درس «Slice Backing Arrays» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Backing Arrays: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Backing Arrays» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Backing Arrays\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    base := []int{1, 2, 3}\n    part := base[:2]\n    part[0] = 9\n    fmt.Println(base, part)\n}",
        "[9 2 3] [9 2]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(264, "Slice Reallocation", "در این درس «Slice Reallocation» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Reallocation: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Reallocation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Reallocation\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    base := []int{1, 2, 3}\n    part := base[:2]\n    part[0] = 9\n    fmt.Println(base, part)\n}",
        "[9 2 3] [9 2]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(265, "Slice Sharing", "در این درس «Slice Sharing» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Sharing: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Sharing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Sharing\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    base := []int{1, 2, 3}\n    part := base[:2]\n    part[0] = 9\n    fmt.Println(base, part)\n}",
        "[9 2 3] [9 2]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(266, "Multidimensional Slices", "در این درس «Multidimensional Slices» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Multidimensional Slices: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Multidimensional Slices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Multidimensional Slices\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{1, 2, 3, 4}\n    b := make([]int, 3)\n    n := copy(b, a)\n    a = append(a[:1], a[2:]...)\n    fmt.Println(n, b, a)\n}",
        "3 [1 2 3] [1 3 4]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(267, "Slices as Function Parameters", "در این درس «Slices as Function Parameters» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slices as Function Parameters: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slices as Function Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slices as Function Parameters\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := []int{1, 2, 3, 4}\n    b := make([]int, 3)\n    n := copy(b, a)\n    a = append(a[:1], a[2:]...)\n    fmt.Println(n, b, a)\n}",
        "3 [1 2 3] [1 3 4]",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(268, "Slices Package", "در این درس «Slices Package» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slices Package: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slices Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slices Package\npackage main\n\nimport (\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2, 2}\n    slices.Sort(s)\n    s = slices.Compact(s)\n    fmt.Println(s, slices.Contains(s, 2), slices.Equal(s, []int{1, 2, 3}))\n}",
        "[1 2 3] true true",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(269, "slices.Sort", "در این درس «slices.Sort» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["slices.Sort: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «slices.Sort» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// slices.Sort\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(270, "slices.Contains", "در این درس «slices.Contains» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["slices.Contains: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «slices.Contains» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// slices.Contains\npackage main\n\nimport (\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2, 2}\n    slices.Sort(s)\n    s = slices.Compact(s)\n    fmt.Println(s, slices.Contains(s, 2), slices.Equal(s, []int{1, 2, 3}))\n}",
        "[1 2 3] true true",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(271, "slices.Delete", "در این درس «slices.Delete» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["slices.Delete: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «slices.Delete» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// slices.Delete\npackage main\n\nimport (\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2, 2}\n    slices.Sort(s)\n    s = slices.Compact(s)\n    fmt.Println(s, slices.Contains(s, 2), slices.Equal(s, []int{1, 2, 3}))\n}",
        "[1 2 3] true true",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(272, "slices.Clone", "در این درس «slices.Clone» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["slices.Clone: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «slices.Clone» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// slices.Clone\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(273, "slices.Equal", "در این درس «slices.Equal» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["slices.Equal: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «slices.Equal» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// slices.Equal\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make([]int, 2, 5)\n    a[0] = 1\n    var b []int\n    fmt.Println(a, len(a), cap(a))\n    fmt.Println(b == nil, len(b))\n}",
        "[1 0] 2 5\ntrue 0",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(274, "slices.Compact", "در این درس «slices.Compact» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["slices.Compact: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «slices.Compact» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// slices.Compact\npackage main\n\nimport (\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2, 2}\n    slices.Sort(s)\n    s = slices.Compact(s)\n    fmt.Println(s, slices.Contains(s, 2), slices.Equal(s, []int{1, 2, 3}))\n}",
        "[1 2 3] true true",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

    add(275, "Slice Best Practices", "در این درس «Slice Best Practices» را در Go بررسی می‌کنیم. این بخش sliceها، طول و ظرفیت، append/copy، برش‌ها، آرایهٔ پشتیبان و بستهٔ slices را پوشش می‌دهد.",
        ["Slice Best Practices: slice سه بخش اشاره‌گر، طول و ظرفیت دارد و برش‌ها می‌توانند آرایهٔ پشتیبان را به اشتراک بگذارند.","مثال «Slice Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای جلوگیری از alias ناخواسته از copy یا slices.Clone استفاده کنید و nil slice را با len بررسی کنید."],
        "// Slice Best Practices\npackage main\n\nimport (\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2, 2}\n    slices.Sort(s)\n    s = slices.Compact(s)\n    fmt.Println(s, slices.Contains(s, 2), slices.Equal(s, []int{1, 2, 3}))\n}",
        "[1 2 3] true true",
        "append ممکن است آرایهٔ جدید تخصیص دهد؛ بعد از append همیشه نتیجه را دوباره به متغیر slice بدهید.");

})();
