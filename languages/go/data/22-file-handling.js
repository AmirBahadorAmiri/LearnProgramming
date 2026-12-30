(function () {
    const add = goGroup("Go File Handling");

    add(627, "Go File Handling", "در این درس «Go File Handling» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Go File Handling: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Go File Handling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Go File Handling\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(628, "Files and Directories", "در این درس «Files and Directories» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Files and Directories: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Files and Directories» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Files and Directories\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(629, "os.Open", "در این درس «os.Open» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.Open: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.Open» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.Open\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(630, "os.Create", "در این درس «os.Create» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.Create: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.Create» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.Create\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(631, "os.ReadFile", "در این درس «os.ReadFile» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.ReadFile: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.ReadFile» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.ReadFile\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(632, "os.WriteFile", "در این درس «os.WriteFile» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.WriteFile: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.WriteFile» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.WriteFile\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(633, "os.Remove", "در این درس «os.Remove» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.Remove: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.Remove» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.Remove\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(634, "os.Rename", "در این درس «os.Rename» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.Rename: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.Rename» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.Rename\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(635, "os.Stat", "در این درس «os.Stat» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["os.Stat: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «os.Stat» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// os.Stat\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(636, "File Permissions", "در این درس «File Permissions» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["File Permissions: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «File Permissions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// File Permissions\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(637, "File Modes", "در این درس «File Modes» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["File Modes: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «File Modes» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// File Modes\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(638, "File Information", "در این درس «File Information» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["File Information: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «File Information» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// File Information\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, err := os.CreateTemp(\"\", \"go-demo-*.txt\")\n    if err != nil { panic(err) }\n    name := f.Name()\n    f.WriteString(\"hello\")\n    f.Close()\n    data, _ := os.ReadFile(name)\n    info, _ := os.Stat(name)\n    fmt.Println(string(data), info.Size())\n    os.Remove(name)\n}",
        "hello 5",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(639, "Reading Files", "در این درس «Reading Files» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Reading Files: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Reading Files» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Reading Files\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(640, "Writing Files", "در این درس «Writing Files» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Writing Files: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Writing Files» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Writing Files\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(641, "Appending to Files", "در این درس «Appending to Files» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Appending to Files: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Appending to Files» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Appending to Files\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(642, "Buffered File I/O", "در این درس «Buffered File I/O» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Buffered File I/O: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Buffered File I/O» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Buffered File I/O\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(643, "bufio.Reader", "در این درس «bufio.Reader» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["bufio.Reader: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «bufio.Reader» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// bufio.Reader\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(644, "bufio.Writer", "در این درس «bufio.Writer» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["bufio.Writer: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «bufio.Writer» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// bufio.Writer\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    f, _ := os.CreateTemp(\"\", \"go-buf-*.txt\")\n    defer os.Remove(f.Name())\n    w := bufio.NewWriter(f)\n    w.WriteString(\"line1\\nline2\\n\")\n    w.Flush()\n    f.Seek(0, 0)\n    r := bufio.NewReader(f)\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n    f.Close()\n}",
        "line1",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(645, "io.Reader", "در این درس «io.Reader» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["io.Reader: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «io.Reader» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// io.Reader\npackage main\n\nimport (\n    \"fmt\"\n    \"io\"\n    \"strings\"\n)\n\nfunc main() {\n    r := strings.NewReader(\"go lang\")\n    data, _ := io.ReadAll(r)\n    fmt.Println(string(data), len(data))\n}",
        "go lang 7",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(646, "io.Writer", "در این درس «io.Writer» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["io.Writer: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «io.Writer» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// io.Writer\npackage main\n\nimport (\n    \"fmt\"\n    \"io\"\n    \"strings\"\n)\n\nfunc main() {\n    r := strings.NewReader(\"go lang\")\n    data, _ := io.ReadAll(r)\n    fmt.Println(string(data), len(data))\n}",
        "go lang 7",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(647, "io.ReadAll", "در این درس «io.ReadAll» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["io.ReadAll: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «io.ReadAll» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// io.ReadAll\npackage main\n\nimport (\n    \"fmt\"\n    \"io\"\n    \"strings\"\n)\n\nfunc main() {\n    r := strings.NewReader(\"go lang\")\n    data, _ := io.ReadAll(r)\n    fmt.Println(string(data), len(data))\n}",
        "go lang 7",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(648, "io.Copy", "در این درس «io.Copy» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["io.Copy: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «io.Copy» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// io.Copy\npackage main\n\nimport (\n    \"fmt\"\n    \"io\"\n    \"strings\"\n)\n\nfunc main() {\n    r := strings.NewReader(\"go lang\")\n    data, _ := io.ReadAll(r)\n    fmt.Println(string(data), len(data))\n}",
        "go lang 7",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(649, "File Paths", "در این درس «File Paths» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["File Paths: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «File Paths» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// File Paths\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(650, "filepath.Join", "در این درس «filepath.Join» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["filepath.Join: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «filepath.Join» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// filepath.Join\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(651, "filepath.Walk", "در این درس «filepath.Walk» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["filepath.Walk: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «filepath.Walk» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// filepath.Walk\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(652, "filepath.WalkDir", "در این درس «filepath.WalkDir» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["filepath.WalkDir: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «filepath.WalkDir» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// filepath.WalkDir\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(653, "Directory Creation", "در این درس «Directory Creation» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Directory Creation: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Directory Creation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Directory Creation\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(654, "Directory Traversal", "در این درس «Directory Traversal» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Directory Traversal: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Directory Traversal» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Directory Traversal\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(655, "Temporary Files", "در این درس «Temporary Files» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Temporary Files: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Temporary Files» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Temporary Files\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(656, "Temporary Directories", "در این درس «Temporary Directories» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["Temporary Directories: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «Temporary Directories» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// Temporary Directories\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(657, "File Embedding", "در این درس «File Embedding» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["File Embedding: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «File Embedding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// File Embedding\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(658, "The embed Package", "در این درس «The embed Package» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["The embed Package: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «The embed Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// The embed Package\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

    add(659, "File Handling Errors", "در این درس «File Handling Errors» را در Go بررسی می‌کنیم. این بخش خواندن و نوشتن فایل، مجوزها، مسیرها، Walk، فایل موقت، embed و مدیریت خطا را توضیح می‌دهد.",
        ["File Handling Errors: برای کارهای ساده از os.ReadFile/os.WriteFile و برای فایل‌های بزرگ یا خط‌به‌خط از bufio و io استفاده کنید.","مثال «File Handling Errors» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","فایل‌ها و directoryها را با defer Close ببندید و خطاهای مسیر و مجوز را بررسی کنید."],
        "// File Handling Errors\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    p := filepath.Join(\"data\", \"logs\", \"app.log\")\n    dir, file := filepath.Split(p)\n    fmt.Println(filepath.ToSlash(p))\n    fmt.Println(filepath.ToSlash(dir), file)\n}",
        "data/logs/app.log\ndata/logs/ app.log",
        "از filepath.Join و filepath.WalkDir برای سازگاری مسیرها در سیستم‌عامل‌های مختلف استفاده کنید.");

})();
