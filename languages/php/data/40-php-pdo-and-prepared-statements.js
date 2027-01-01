(function () {
    const add = phpGroup("40. PHP PDO and Prepared Statements");

    add(946,
        "Introduction to PDO",
        "این درس به موضوع «Introduction to PDO» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["Introduction to PDO: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "Introduction to PDO: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 946: Introduction to PDO\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\necho $pdo instanceof PDO ? 'PDO ready' : 'PDO failed';",
        "خروجی نمونه:\nPDO ready\nنکته: نمونهٔ درس «Introduction to PDO» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(947,
        "PDO Connection",
        "این درس به موضوع «PDO Connection» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO Connection: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO Connection: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 947: PDO Connection\n$pdo = new PDO('sqlite::memory:');\necho $pdo instanceof PDO ? 'Connected' : 'Failed';",
        "خروجی نمونه:\nConnected\nنکته: نمونهٔ درس «PDO Connection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(948,
        "PDO DSN",
        "این درس به موضوع «PDO DSN» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO DSN: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO DSN: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 948: PDO DSN\n$dsn = 'sqlite::memory:';\n$pdo = new PDO($dsn);\necho 'DSN: ' . $dsn;",
        "خروجی نمونه:\nDSN: sqlite::memory:\nنکته: نمونهٔ درس «PDO DSN» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(949,
        "PDO Configuration",
        "این درس به موضوع «PDO Configuration» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO Configuration: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO Configuration: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 949: PDO Configuration\n$pdo = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);\necho $pdo->getAttribute(PDO::ATTR_ERRMODE) === PDO::ERRMODE_EXCEPTION ? 'Exception mode configured' : 'Other mode';",
        "خروجی نمونه:\nException mode configured\nنکته: نمونهٔ درس «PDO Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(950,
        "PDO Attributes",
        "این درس به موضوع «PDO Attributes» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO Attributes: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO Attributes: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 950: PDO Attributes\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\necho $pdo->getAttribute(PDO::ATTR_ERRMODE) === PDO::ERRMODE_EXCEPTION ? 'ERRMODE_EXCEPTION set' : 'Not set';",
        "خروجی نمونه:\nERRMODE_EXCEPTION set\nنکته: نمونهٔ درس «PDO Attributes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(951,
        "PDO::prepare()",
        "این درس به موضوع «PDO::prepare()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO::prepare(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO::prepare(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 951: PDO::prepare()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE items (name TEXT)');\n$stmt = $pdo->prepare('INSERT INTO items (name) VALUES (:name)');\n$stmt->execute(['name' => 'PHP']);\necho $pdo->query('SELECT COUNT(*) FROM items')->fetchColumn();",
        "خروجی نمونه:\n1\nنکته: نمونهٔ درس «PDO::prepare()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(952,
        "PDO::execute()",
        "این درس به موضوع «PDO::execute()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO::execute(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO::execute(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 952: PDO::execute()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE items (name TEXT)');\n$stmt = $pdo->prepare('INSERT INTO items (name) VALUES (?)');\n$result = $stmt->execute(['PHP']);\necho $result ? 'Executed' : 'Failed';",
        "خروجی نمونه:\nExecuted\nنکته: نمونهٔ درس «PDO::execute()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(953,
        "PDOStatement",
        "این درس به موضوع «PDOStatement» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDOStatement: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDOStatement: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 953: PDOStatement\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$stmt = $pdo->query('SELECT 1');\necho $stmt instanceof PDOStatement ? 'PDOStatement returned' : 'Not a statement';",
        "خروجی نمونه:\nPDOStatement returned\nنکته: نمونهٔ درس «PDOStatement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(954,
        "bindParam()",
        "این درس به موضوع «bindParam()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["bindParam(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "bindParam(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 954: bindParam()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$stmt = $pdo->prepare('INSERT INTO users (name) VALUES (:name)');\n$name = 'Sara';\n$stmt->bindParam(':name', $name);\n$stmt->execute();\necho $pdo->query('SELECT name FROM users')->fetchColumn();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «bindParam()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(955,
        "bindValue()",
        "این درس به موضوع «bindValue()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["bindValue(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "bindValue(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 955: bindValue()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$stmt = $pdo->prepare('INSERT INTO users (name) VALUES (:name)');\n$stmt->bindValue(':name', 'Ali');\n$stmt->execute();\necho $pdo->query('SELECT name FROM users')->fetchColumn();",
        "خروجی نمونه:\nAli\nنکته: نمونهٔ درس «bindValue()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(956,
        "Named Parameters",
        "این درس به موضوع «Named Parameters» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["Named Parameters: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "Named Parameters: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 956: Named Parameters\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT, age INTEGER)');\n$stmt = $pdo->prepare('INSERT INTO users (name, age) VALUES (:name, :age)');\n$stmt->execute([':name' => 'Sara', ':age' => 25]);\necho $pdo->query('SELECT name FROM users')->fetchColumn();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Named Parameters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(957,
        "Positional Parameters",
        "این درس به موضوع «Positional Parameters» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["Positional Parameters: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "Positional Parameters: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 957: Positional Parameters\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT, age INTEGER)');\n$stmt = $pdo->prepare('INSERT INTO users (name, age) VALUES (?, ?)');\n$stmt->execute(['Ali', 30]);\necho $pdo->query('SELECT name FROM users')->fetchColumn();",
        "خروجی نمونه:\nAli\nنکته: نمونهٔ درس «Positional Parameters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(958,
        "Fetching Results",
        "این درس به موضوع «Fetching Results» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["Fetching Results: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "Fetching Results: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 958: Fetching Results\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES ('Sara'), ('Ali')\");\necho implode(', ', $pdo->query('SELECT name FROM users ORDER BY name')->fetchAll(PDO::FETCH_COLUMN));",
        "خروجی نمونه:\nAli, Sara\nنکته: نمونهٔ درس «Fetching Results» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(959,
        "fetch()",
        "این درس به موضوع «fetch()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["fetch(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "fetch(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 959: fetch()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES ('Sara')\");\n$row = $pdo->query('SELECT name FROM users')->fetch(PDO::FETCH_ASSOC);\necho $row['name'];",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «fetch()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(960,
        "fetchAll()",
        "این درس به موضوع «fetchAll()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["fetchAll(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "fetchAll(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 960: fetchAll()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES ('Sara'), ('Ali')\");\n$rows = $pdo->query('SELECT name FROM users ORDER BY name')->fetchAll(PDO::FETCH_ASSOC);\necho implode(', ', array_column($rows, 'name'));",
        "خروجی نمونه:\nAli, Sara\nنکته: نمونهٔ درس «fetchAll()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(961,
        "fetchColumn()",
        "این درس به موضوع «fetchColumn()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["fetchColumn(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "fetchColumn(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 961: fetchColumn()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES ('a'), ('b'), ('c')\");\necho $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();",
        "خروجی نمونه:\n3\nنکته: نمونهٔ درس «fetchColumn()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(962,
        "rowCount()",
        "این درس به موضوع «rowCount()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["rowCount(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "rowCount(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 962: rowCount()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (id INTEGER, name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES (1, 'Sara')\");\n$stmt = $pdo->prepare('UPDATE users SET name = ? WHERE id = ?');\n$stmt->execute(['Mina', 1]);\necho $stmt->rowCount();",
        "خروجی نمونه:\n1\nنکته: نمونهٔ درس «rowCount()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(963,
        "lastInsertId()",
        "این درس به موضوع «lastInsertId()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["lastInsertId(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "lastInsertId(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 963: lastInsertId()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)');\n$pdo->exec(\"INSERT INTO users (name) VALUES ('Sara')\");\necho $pdo->lastInsertId();",
        "خروجی نمونه:\n1\nنکته: نمونهٔ درس «lastInsertId()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(964,
        "Prepared Statements",
        "این درس به موضوع «Prepared Statements» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["Prepared Statements: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "Prepared Statements: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 964: Prepared Statements\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$stmt = $pdo->prepare('INSERT INTO users (name) VALUES (?)');\nforeach (['Sara', 'Ali'] as $name) { $stmt->execute([$name]); }\necho $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Prepared Statements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(965,
        "SQL Injection Prevention",
        "این درس به موضوع «SQL Injection Prevention» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["SQL Injection Prevention: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "SQL Injection Prevention: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 965: SQL Injection Prevention\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES ('Sara')\");\n$input = \"' OR 1=1 --\";\n$stmt = $pdo->prepare('SELECT COUNT(*) FROM users WHERE name = ?');\n$stmt->execute([$input]);\necho $stmt->fetchColumn() . ' rows for injection input';",
        "خروجی نمونه:\n0 rows for injection input\nنکته: نمونهٔ درس «SQL Injection Prevention» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(966,
        "PDO Transactions",
        "این درس به موضوع «PDO Transactions» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO Transactions: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO Transactions: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 966: PDO Transactions\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE logs (message TEXT)');\n$pdo->beginTransaction();\n$pdo->exec(\"INSERT INTO logs VALUES ('saved')\");\n$pdo->commit();\necho $pdo->query('SELECT COUNT(*) FROM logs')->fetchColumn();",
        "خروجی نمونه:\n1\nنکته: نمونهٔ درس «PDO Transactions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(967,
        "beginTransaction()",
        "این درس به موضوع «beginTransaction()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["beginTransaction(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "beginTransaction(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 967: beginTransaction()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE logs (message TEXT)');\necho $pdo->beginTransaction() ? 'Transaction started' : 'Failed';\n$pdo->rollBack();",
        "خروجی نمونه:\nTransaction started\nنکته: نمونهٔ درس «beginTransaction()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(968,
        "commit()",
        "این درس به موضوع «commit()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["commit(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "commit(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 968: commit()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE logs (message TEXT)');\n$pdo->exec(\"INSERT INTO logs VALUES ('old')\");\n$pdo->beginTransaction();\n$pdo->exec(\"INSERT INTO logs VALUES ('new')\");\n$pdo->commit();\necho $pdo->query('SELECT COUNT(*) FROM logs')->fetchColumn();",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «commit()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(969,
        "rollBack()",
        "این درس به موضوع «rollBack()» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["rollBack(): DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "rollBack(): از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 969: rollBack()\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec('CREATE TABLE logs (message TEXT)');\n$pdo->exec(\"INSERT INTO logs VALUES ('old')\");\n$pdo->beginTransaction();\n$pdo->exec(\"INSERT INTO logs VALUES ('new')\");\n$pdo->rollBack();\necho $pdo->query('SELECT COUNT(*) FROM logs')->fetchColumn();",
        "خروجی نمونه:\n1\nنکته: نمونهٔ درس «rollBack()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

    add(970,
        "PDO Exception Mode",
        "این درس به موضوع «PDO Exception Mode» در بخش PDO و Prepared Statements می‌پردازد. اتصال PDO و DSN و پیکربندی و attributeها، prepare و execute و PDOStatement، bindParam و bindValue، پارامترهای نام‌دار و موقعیتی، fetch و fetchAll و fetchColumn، rowCount و lastInsertId، تراکنش‌ها و exception mode را یاد می‌گیرید.",
        ["PDO Exception Mode: DSN و گزینه‌های خطا و charset اتصال را درست تنظیم کنید.", "PDO Exception Mode: از prepared statement برای همهٔ ورودی‌ها استفاده کنید و در تراکنش‌ها rollback را در catch در نظر بگیرید.", "تمرین کاربردی: یک جدول بسازید و با پارامتر نام‌دار درج و انتخاب کنید و تراکنش را commit یا rollback نمایید."],
        "<?php\n// PHP lesson 970: PDO Exception Mode\n$pdo = new PDO('sqlite::memory:');\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\ntry {\n    $pdo->query('SELECT * FROM missing_table');\n} catch (PDOException $e) {\n    echo 'PDOException caught';}",
        "خروجی نمونه:\nPDOException caught\nنکته: نمونهٔ درس «PDO Exception Mode» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال PDO را با ATTR_ERRMODE به exception تنظیم کنید و هرگز کوئری را با الحاق رشتهٔ ورودی کاربر نسازید.",
        "php");

})();
