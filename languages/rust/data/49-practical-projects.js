(function () {
    const add = rustGroup("Rust Practical Projects");

    add(1455, "Hello World Application", "Hello World Application یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Hello World Application: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Hello World Application با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Hello World Application\nfn main() {\n    println!(\"Hello, world!\");\n    let secret = 7;\n    let guess = 7;\n    if guess == secret {\n        println!(\"correct!\");\n    }\n    let celsius = 100.0;\n    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;\n    println!(\"{:.1}C = {:.1}F\", celsius, fahrenheit);\n}",
        "Hello, world!\ncorrect!\n100.0C = 212.0F",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1456, "Number Guessing Game", "Number Guessing Game یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Number Guessing Game: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Number Guessing Game با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Number Guessing Game\nfn main() {\n    println!(\"Hello, world!\");\n    let secret = 7;\n    let guess = 7;\n    if guess == secret {\n        println!(\"correct!\");\n    }\n    let celsius = 100.0;\n    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;\n    println!(\"{:.1}C = {:.1}F\", celsius, fahrenheit);\n}",
        "Hello, world!\ncorrect!\n100.0C = 212.0F",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1457, "Calculator", "Calculator یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Calculator: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Calculator با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Calculator\nfn main() {\n    println!(\"Hello, world!\");\n    let secret = 7;\n    let guess = 7;\n    if guess == secret {\n        println!(\"correct!\");\n    }\n    let celsius = 100.0;\n    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;\n    println!(\"{:.1}C = {:.1}F\", celsius, fahrenheit);\n}",
        "Hello, world!\ncorrect!\n100.0C = 212.0F",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1458, "Unit Converter", "Unit Converter یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Unit Converter: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Unit Converter با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Unit Converter\nfn main() {\n    println!(\"Hello, world!\");\n    let secret = 7;\n    let guess = 7;\n    if guess == secret {\n        println!(\"correct!\");\n    }\n    let celsius = 100.0;\n    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;\n    println!(\"{:.1}C = {:.1}F\", celsius, fahrenheit);\n}",
        "Hello, world!\ncorrect!\n100.0C = 212.0F",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1459, "Temperature Converter", "Temperature Converter یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Temperature Converter: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Temperature Converter با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Temperature Converter\nfn main() {\n    println!(\"Hello, world!\");\n    let secret = 7;\n    let guess = 7;\n    if guess == secret {\n        println!(\"correct!\");\n    }\n    let celsius = 100.0;\n    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;\n    println!(\"{:.1}C = {:.1}F\", celsius, fahrenheit);\n}",
        "Hello, world!\ncorrect!\n100.0C = 212.0F",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1460, "To-Do List Application", "To-Do List Application یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["To-Do List Application: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در To-Do List Application با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// To-Do List Application\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1461, "Contact Management System", "Contact Management System یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Contact Management System: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Contact Management System با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Contact Management System\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1462, "Student Management System", "Student Management System یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Student Management System: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Student Management System با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Student Management System\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1463, "File Search Tool", "File Search Tool یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["File Search Tool: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در File Search Tool با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// File Search Tool\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1464, "File Organizer", "File Organizer یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["File Organizer: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در File Organizer با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// File Organizer\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1465, "Text Processing Tool", "Text Processing Tool یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Text Processing Tool: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Text Processing Tool با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Text Processing Tool\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1466, "Log Analyzer", "Log Analyzer یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Log Analyzer: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Log Analyzer با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Log Analyzer\nuse std::collections::HashMap;\n\nfn main() {\n    let mut todos = vec![\"learn Rust\", \"write tests\"];\n    todos.push(\"build CLI\");\n    let mut contacts = HashMap::new();\n    contacts.insert(\"Ali\", \"0912\");\n    let words = \"rust makes systems safe\";\n    let count = words.split_whitespace().count();\n    println!(\"todos={} contacts={} words={}\", todos.len(), contacts.len(), count);\n}",
        "todos=3 contacts=1 words=4",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1467, "JSON Parser", "JSON Parser یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["JSON Parser: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در JSON Parser با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// JSON Parser\nuse std::collections::HashMap;\n\nfn main() {\n    let mut routes: HashMap<&str, &str> = HashMap::new();\n    routes.insert(\"abc\", \"https://example.com\");\n    let csv = \"name,age\\nAli,30\";\n    let rows = csv.lines().count();\n    println!(\"{:?} rows={}\", routes.get(\"abc\"), rows);\n}",
        "Some(\"https://example.com\") rows=2",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1468, "CSV Reader", "CSV Reader یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["CSV Reader: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در CSV Reader با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// CSV Reader\nuse std::collections::HashMap;\n\nfn main() {\n    let mut routes: HashMap<&str, &str> = HashMap::new();\n    routes.insert(\"abc\", \"https://example.com\");\n    let csv = \"name,age\\nAli,30\";\n    let rows = csv.lines().count();\n    println!(\"{:?} rows={}\", routes.get(\"abc\"), rows);\n}",
        "Some(\"https://example.com\") rows=2",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1469, "Command-Line Password Generator", "Command-Line Password Generator یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Command-Line Password Generator: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Command-Line Password Generator با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Command-Line Password Generator\n// Cargo.toml: rand = \"0.8\"\nuse rand::Rng;\n\nfn main() {\n    let charset = b\"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\";\n    let mut rng = rand::thread_rng();\n    let password: String = (0..16)\n        .map(|_| charset[rng.gen_range(0..charset.len())] as char)\n        .collect();\n    println!(\"password_length={}\", password.len());\n}",
        "password_length=16",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1470, "URL Shortener", "URL Shortener یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["URL Shortener: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در URL Shortener با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// URL Shortener\nuse std::collections::HashMap;\n\nfn main() {\n    let mut routes: HashMap<&str, &str> = HashMap::new();\n    routes.insert(\"abc\", \"https://example.com\");\n    let csv = \"name,age\\nAli,30\";\n    let rows = csv.lines().count();\n    println!(\"{:?} rows={}\", routes.get(\"abc\"), rows);\n}",
        "Some(\"https://example.com\") rows=2",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1471, "HTTP Client", "HTTP Client یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["HTTP Client: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در HTTP Client با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// HTTP Client\nuse std::collections::HashMap;\n\nfn main() {\n    let mut routes: HashMap<&str, &str> = HashMap::new();\n    routes.insert(\"abc\", \"https://example.com\");\n    let csv = \"name,age\\nAli,30\";\n    let rows = csv.lines().count();\n    println!(\"{:?} rows={}\", routes.get(\"abc\"), rows);\n}",
        "Some(\"https://example.com\") rows=2",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1472, "TCP Chat Application", "TCP Chat Application یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["TCP Chat Application: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در TCP Chat Application با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// TCP Chat Application\nuse std::collections::HashMap;\n\nfn main() {\n    let mut routes: HashMap<&str, &str> = HashMap::new();\n    routes.insert(\"abc\", \"https://example.com\");\n    let csv = \"name,age\\nAli,30\";\n    let rows = csv.lines().count();\n    println!(\"{:?} rows={}\", routes.get(\"abc\"), rows);\n}",
        "Some(\"https://example.com\") rows=2",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1473, "Multi-Threaded Server", "Multi-Threaded Server یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Multi-Threaded Server: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Multi-Threaded Server با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Multi-Threaded Server\nuse std::collections::HashMap;\n\nfn main() {\n    let mut routes: HashMap<&str, &str> = HashMap::new();\n    routes.insert(\"abc\", \"https://example.com\");\n    let csv = \"name,age\\nAli,30\";\n    let rows = csv.lines().count();\n    println!(\"{:?} rows={}\", routes.get(\"abc\"), rows);\n}",
        "Some(\"https://example.com\") rows=2",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1474, "REST API", "REST API یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["REST API: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در REST API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// REST API\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1475, "Web Server", "Web Server یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Web Server: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Web Server با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Web Server\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1476, "Database Application", "Database Application یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Database Application: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Database Application با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Database Application\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1477, "Asynchronous Web Service", "Asynchronous Web Service یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Asynchronous Web Service: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Asynchronous Web Service با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Asynchronous Web Service\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1478, "WebAssembly Application", "WebAssembly Application یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["WebAssembly Application: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در WebAssembly Application با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// WebAssembly Application\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1479, "Embedded Application", "Embedded Application یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Embedded Application: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Embedded Application با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Embedded Application\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

    add(1480, "Rust Library Project", "Rust Library Project یکی از درس‌های دورهٔ Rust است. این بخش پروژه‌های عملی از Hello World و حدس عدد تا ماشین‌حساب، مدیریت وظیفه، جستجوی فایل، JSON parser، کلاینت HTTP، سرور چندرشته‌ای، REST API و WebAssembly را ارائه می‌دهد.",
        ["Rust Library Project: هر پروژه یک هدف کوچک و قابل تست دارد و مفاهیم درس‌ها را در یک برنامهٔ کامل به کار می‌گیرد.","در Rust Library Project با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ساختار پروژه را به ماژول‌های کوچک بشکنید و برای منطق اصلی تست بنویسید؛ ورودی را اعتبارسنجی و خطاها را با Result مدیریت کنید."],
        "// Rust Library Project\npub fn normalize(input: &str) -> String {\n    input.split_whitespace().collect::<Vec<_>>().join(\" \")\n}\n\nfn main() {\n    let routes = [\"/health\", \"/items\"];\n    println!(\"{} {}\", routes.len(), normalize(\"  rust   library  \"));\n}",
        "2 rust library",
        "پروژه را با cargo new شروع کنید و هر قابلیت را در گام کوچک بسازید و تست کنید؛ از کپی‌کردن کد بدون درک پرهیز کنید.");

})();
