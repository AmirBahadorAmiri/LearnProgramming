(function () {
    const add = goGroup("Go Interfaces");

    add(379, "Go Interfaces", "در این درس «Go Interfaces» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Go Interfaces: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Go Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Go Interfaces\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(380, "Interface Types", "در این درس «Interface Types» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Types: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Types\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(381, "Interface Declaration", "در این درس «Interface Declaration» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Declaration: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Declaration\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(382, "Interface Implementation", "در این درس «Interface Implementation» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Implementation: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Implementation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Implementation\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(383, "Implicit Interface Implementation", "در این درس «Implicit Interface Implementation» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Implicit Interface Implementation: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Implicit Interface Implementation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Implicit Interface Implementation\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(384, "Interface Values", "در این درس «Interface Values» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Values: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Values\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(385, "Interface Methods", "در این درس «Interface Methods» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Methods: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Methods» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Methods\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(386, "Empty Interface", "در این درس «Empty Interface» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Empty Interface: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Empty Interface» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Empty Interface\npackage main\n\nimport \"fmt\"\n\nfunc describe(v any) string {\n    switch x := v.(type) {\n    case int:\n        return fmt.Sprint(\"int:\", x)\n    case string:\n        return \"string:\" + x\n    default:\n        return \"other\"\n    }\n}\n\nfunc main() {\n    var v any = 7\n    fmt.Println(v.(int), describe(\"go\"))\n}",
        "7 string:go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(387, "any Type", "در این درس «any Type» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["any Type: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «any Type» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// any Type\npackage main\n\nimport \"fmt\"\n\nfunc describe(v any) string {\n    switch x := v.(type) {\n    case int:\n        return fmt.Sprint(\"int:\", x)\n    case string:\n        return \"string:\" + x\n    default:\n        return \"other\"\n    }\n}\n\nfunc main() {\n    var v any = 7\n    fmt.Println(v.(int), describe(\"go\"))\n}",
        "7 string:go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(388, "Type Assertions", "در این درس «Type Assertions» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Type Assertions: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Type Assertions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Type Assertions\npackage main\n\nimport \"fmt\"\n\nfunc describe(v any) string {\n    switch x := v.(type) {\n    case int:\n        return fmt.Sprint(\"int:\", x)\n    case string:\n        return \"string:\" + x\n    default:\n        return \"other\"\n    }\n}\n\nfunc main() {\n    var v any = 7\n    fmt.Println(v.(int), describe(\"go\"))\n}",
        "7 string:go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(389, "Type Switches", "در این درس «Type Switches» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Type Switches: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Type Switches» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Type Switches\npackage main\n\nimport \"fmt\"\n\nfunc describe(v any) string {\n    switch x := v.(type) {\n    case int:\n        return fmt.Sprint(\"int:\", x)\n    case string:\n        return \"string:\" + x\n    default:\n        return \"other\"\n    }\n}\n\nfunc main() {\n    var v any = 7\n    fmt.Println(v.(int), describe(\"go\"))\n}",
        "7 string:go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(390, "Interface Composition", "در این درس «Interface Composition» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Composition: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Composition» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Composition\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    r := strings.NewReader(\"go\")\n    var b strings.Builder\n    b.WriteString(\"Go\")\n    fmt.Println(r.Len(), b.String())\n}",
        "2 Go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(391, "Embedded Interfaces", "در این درس «Embedded Interfaces» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Embedded Interfaces: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Embedded Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Embedded Interfaces\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(392, "Interface Satisfaction", "در این درس «Interface Satisfaction» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Satisfaction: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Satisfaction» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Satisfaction\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(393, "Nil Interfaces", "در این درس «Nil Interfaces» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Nil Interfaces: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Nil Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Nil Interfaces\npackage main\n\nimport \"fmt\"\n\nfunc describe(v any) string {\n    switch x := v.(type) {\n    case int:\n        return fmt.Sprint(\"int:\", x)\n    case string:\n        return \"string:\" + x\n    default:\n        return \"other\"\n    }\n}\n\nfunc main() {\n    var v any = 7\n    fmt.Println(v.(int), describe(\"go\"))\n}",
        "7 string:go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(394, "Interface Values and Nil", "در این درس «Interface Values and Nil» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Values and Nil: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Values and Nil» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Values and Nil\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(395, "Pointer and Value Receivers", "در این درس «Pointer and Value Receivers» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Pointer and Value Receivers: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Pointer and Value Receivers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Pointer and Value Receivers\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(396, "Interface as Function Parameter", "در این درس «Interface as Function Parameter» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface as Function Parameter: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface as Function Parameter» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface as Function Parameter\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(397, "Interface as Return Type", "در این درس «Interface as Return Type» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface as Return Type: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface as Return Type» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface as Return Type\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    r := strings.NewReader(\"go\")\n    var b strings.Builder\n    b.WriteString(\"Go\")\n    fmt.Println(r.Len(), b.String())\n}",
        "2 Go",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(398, "The error Interface", "در این درس «The error Interface» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["The error Interface: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «The error Interface» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// The error Interface\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(399, "Stringer Interface", "در این درس «Stringer Interface» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Stringer Interface: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Stringer Interface» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Stringer Interface\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(400, "Reader Interface", "در این درس «Reader Interface» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Reader Interface: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Reader Interface» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Reader Interface\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(401, "Writer Interface", "در این درس «Writer Interface» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Writer Interface: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Writer Interface» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Writer Interface\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(402, "Closer Interface", "در این درس «Closer Interface» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Closer Interface: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Closer Interface» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Closer Interface\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(403, "Interface Design", "در این درس «Interface Design» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Design: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Design» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Design\npackage main\n\nimport \"fmt\"\n\ntype Greeter interface { Greet() string }\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    var g Greeter = User{Name: \"Ali\"}\n    fmt.Println(g.Greet())\n}",
        "Hi Ali",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

    add(404, "Interface Best Practices", "در این درس «Interface Best Practices» را در Go بررسی می‌کنیم. این بخش interfaceها، پیاده‌سازی ضمنی، نوع any، type assertion/switch، embedding و interfaceهای استاندارد را پوشش می‌دهد.",
        ["Interface Best Practices: در Go یک نوع با پیاده‌سازی متدهای interface، به‌صورت ضمنی آن را ارضا می‌کند.","مثال «Interface Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","interface خالی any هر نوعی را می‌پذیرد؛ برای دسترسی به مقدار واقعی از type assertion یا switch استفاده کنید."],
        "// Interface Best Practices\npackage main\n\nimport \"fmt\"\n\ntype Shape interface { Area() float64 }\ntype Square struct { Side float64 }\n\nfunc (s Square) Area() float64 { return s.Side * s.Side }\n\nfunc main() {\n    var s Shape = Square{Side: 3}\n    fmt.Println(s.Area())\n}",
        "9",
        "interface را در سمت مصرف‌کننده و کوچک نگه دارید و برای nil interface مراقب typed nil باشید.");

})();
