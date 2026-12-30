(function () {
    const add = goGroup("Go Database Programming");

    add(701, "Go Database Programming", "در این درس «Go Database Programming» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Go Database Programming: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Go Database Programming» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Go Database Programming\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(702, "database/sql", "در این درس «database/sql» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["database/sql: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «database/sql» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// database/sql\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(703, "Database Drivers", "در این درس «Database Drivers» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Database Drivers: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Database Drivers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Database Drivers\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(704, "Database Connections", "در این درس «Database Connections» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Database Connections: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Database Connections» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Database Connections\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(705, "Open Database", "در این درس «Open Database» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Open Database: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Open Database» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Open Database\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(706, "Connection Pools", "در این درس «Connection Pools» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Connection Pools: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Connection Pools» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Connection Pools\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(707, "SQL Queries", "در این درس «SQL Queries» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["SQL Queries: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «SQL Queries» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// SQL Queries\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(708, "Query Execution", "در این درس «Query Execution» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Query Execution: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Query Execution» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Query Execution\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(709, "Query Rows", "در این درس «Query Rows» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Query Rows: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Query Rows» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Query Rows\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(710, "QueryRow", "در این درس «QueryRow» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["QueryRow: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «QueryRow» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// QueryRow\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(711, "Exec", "در این درس «Exec» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Exec: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Exec» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Exec\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(712, "Prepared Statements", "در این درس «Prepared Statements» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Prepared Statements: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Prepared Statements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Prepared Statements\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(713, "Transactions", "در این درس «Transactions» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Transactions: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Transactions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Transactions\npackage main\n\n// tx, err := db.Begin()\n// if err != nil { return err }\n// defer tx.Rollback()\n// _, err = tx.Exec(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\", 10, 1)\n// if err != nil { return err }\n// return tx.Commit()\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"transactions use Commit and Rollback\")\n}",
        "transactions use Commit and Rollback",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(714, "Commit and Rollback", "در این درس «Commit and Rollback» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Commit and Rollback: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Commit and Rollback» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Commit and Rollback\npackage main\n\n// tx, err := db.Begin()\n// if err != nil { return err }\n// defer tx.Rollback()\n// _, err = tx.Exec(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\", 10, 1)\n// if err != nil { return err }\n// return tx.Commit()\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"transactions use Commit and Rollback\")\n}",
        "transactions use Commit and Rollback",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(715, "SQL Parameters", "در این درس «SQL Parameters» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["SQL Parameters: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «SQL Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// SQL Parameters\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(716, "Scanning Query Results", "در این درس «Scanning Query Results» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Scanning Query Results: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Scanning Query Results» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Scanning Query Results\npackage main\n\n// نمونه با database/sql:\n// rows, err := db.Query(\"SELECT id, name FROM users WHERE active = ?\", true)\n// defer rows.Close()\n// for rows.Next() {\n//     var id int\n//     var name string\n//     rows.Scan(&id, &name)\n// }\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"use Query, QueryRow and Exec\")\n}",
        "use Query, QueryRow and Exec",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(717, "Handling SQL NULL Values", "در این درس «Handling SQL NULL Values» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Handling SQL NULL Values: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Handling SQL NULL Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Handling SQL NULL Values\npackage main\n\n// tx, err := db.Begin()\n// if err != nil { return err }\n// defer tx.Rollback()\n// _, err = tx.Exec(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\", 10, 1)\n// if err != nil { return err }\n// return tx.Commit()\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"transactions use Commit and Rollback\")\n}",
        "transactions use Commit and Rollback",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(718, "Context and Database Operations", "در این درس «Context and Database Operations» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Context and Database Operations: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Context and Database Operations» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Context and Database Operations\npackage main\n\n// tx, err := db.Begin()\n// if err != nil { return err }\n// defer tx.Rollback()\n// _, err = tx.Exec(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\", 10, 1)\n// if err != nil { return err }\n// return tx.Commit()\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"transactions use Commit and Rollback\")\n}",
        "transactions use Commit and Rollback",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(719, "Database Error Handling", "در این درس «Database Error Handling» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Database Error Handling: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Database Error Handling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Database Error Handling\npackage main\n\n// tx, err := db.Begin()\n// if err != nil { return err }\n// defer tx.Rollback()\n// _, err = tx.Exec(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\", 10, 1)\n// if err != nil { return err }\n// return tx.Commit()\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"transactions use Commit and Rollback\")\n}",
        "transactions use Commit and Rollback",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(720, "Database Testing", "در این درس «Database Testing» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Database Testing: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Database Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Database Testing\npackage main\n\n// tx, err := db.Begin()\n// if err != nil { return err }\n// defer tx.Rollback()\n// _, err = tx.Exec(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\", 10, 1)\n// if err != nil { return err }\n// return tx.Commit()\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"transactions use Commit and Rollback\")\n}",
        "transactions use Commit and Rollback",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

    add(721, "Database Best Practices", "در این درس «Database Best Practices» را در Go بررسی می‌کنیم. این بخش database/sql، driver، اتصال، Query/QueryRow/Exec، تراکنش، NULL و تست دیتابیس را توضیح می‌دهد.",
        ["Database Best Practices: database/sql خود driver ندارد؛ با import جانبی driver و sql.Open اتصال را بسازید.","مثال «Database Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","همیشه rows.Close و خطاها را بررسی کنید و برای عملیات چندمرحله‌ای از Tx استفاده کنید."],
        "// Database Best Practices\npackage main\n\n// db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/db\")\n// db.SetMaxOpenConns(10)\n// defer db.Close()\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"database/sql uses registered drivers\")\n}",
        "database/sql uses registered drivers",
        "برای جلوگیری از SQL Injection از پارامترهای پرس‌وجو (?) یا $1 استفاده کنید و connection pool را تنظیم کنید.");

})();
