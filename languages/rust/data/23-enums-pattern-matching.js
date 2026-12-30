(function () {
    const add = rustGroup("Rust Enums and Pattern Matching");

    add(615, "Rust Enums", "Rust Enums یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Rust Enums: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Rust Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Rust Enums\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(616, "What is an Enum?", "What is an Enum? یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["What is an Enum?: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در What is an Enum? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// What is an Enum?\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(617, "Defining Enums", "Defining Enums یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Defining Enums: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Defining Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Defining Enums\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(618, "Enum Variants", "Enum Variants یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum Variants: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum Variants با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum Variants\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(619, "Creating Enum Values", "Creating Enum Values یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Creating Enum Values: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Creating Enum Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Creating Enum Values\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(620, "Accessing Enum Variants", "Accessing Enum Variants یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Accessing Enum Variants: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Accessing Enum Variants با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Accessing Enum Variants\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(621, "Enums with Data", "Enums with Data یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enums with Data: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enums with Data با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enums with Data\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(622, "Tuple Variants", "Tuple Variants یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Tuple Variants: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Tuple Variants با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Tuple Variants\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(623, "Struct Variants", "Struct Variants یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Struct Variants: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Struct Variants با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Struct Variants\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(624, "Enum Methods", "Enum Methods یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum Methods: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum Methods\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(625, "Enum Patterns", "Enum Patterns یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum Patterns: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum Patterns\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(626, "Matching Enum Values", "Matching Enum Values یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Matching Enum Values: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Matching Enum Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Matching Enum Values\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(627, "Enum and match", "Enum and match یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum and match: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum and match با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum and match\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(628, "Enum and if let", "Enum and if let یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum and if let: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum and if let با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum and if let\nenum State { Ready, Done }\n\nfn main() {\n    let state = State::Ready;\n    if let State::Ready = state {\n        println!(\"ready\");\n    }\n}",
        "ready",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(629, "Enum and let else", "Enum and let else یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum and let else: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum and let else با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum and let else\nenum State { Ready, Done }\n\nfn main() {\n    let state = State::Ready;\n    if let State::Ready = state {\n        println!(\"ready\");\n    }\n}",
        "ready",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(630, "Nested Enums", "Nested Enums یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Nested Enums: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Nested Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Nested Enums\nenum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nimpl Message {\n    fn describe(&self) -> String {\n        match self {\n            Message::Quit => \"quit\".to_string(),\n            Message::Move { x, y } => format!(\"move {},{}\", x, y),\n            Message::Write(text) => format!(\"write {}\", text),\n        }\n    }\n}\n\nfn main() {\n    let msgs = [Message::Quit, Message::Move { x: 1, y: 2 }, Message::Write(\"hi\".to_string())];\n    for m in &msgs {\n        println!(\"{}\", m.describe());\n    }\n}",
        "quit\nmove 1,2\nwrite hi",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(631, "Recursive Enums", "Recursive Enums یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Recursive Enums: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Recursive Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Recursive Enums\n#[derive(Debug)]\nenum Expr {\n    Num(i32),\n    Add(Box<Expr>, Box<Expr>),\n}\n\nfn main() {\n    let e = Expr::Add(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)));\n    println!(\"{:?}\", e);\n}",
        "Add(Num(2), Num(3))",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(632, "Box with Recursive Types", "Box with Recursive Types یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Box with Recursive Types: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Box with Recursive Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Box with Recursive Types\n#[derive(Debug)]\nenum Expr {\n    Num(i32),\n    Add(Box<Expr>, Box<Expr>),\n}\n\nfn main() {\n    let e = Expr::Add(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)));\n    println!(\"{:?}\", e);\n}",
        "Add(Num(2), Num(3))",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(633, "Enum Memory Layout", "Enum Memory Layout یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum Memory Layout: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum Memory Layout با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum Memory Layout\n#[derive(Debug)]\nenum Expr {\n    Num(i32),\n    Add(Box<Expr>, Box<Expr>),\n}\n\nfn main() {\n    let e = Expr::Add(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)));\n    println!(\"{:?}\", e);\n}",
        "Add(Num(2), Num(3))",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(634, "Enum vs Struct", "Enum vs Struct یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum vs Struct: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum vs Struct با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum vs Struct\n#[derive(Debug)]\nenum Expr {\n    Num(i32),\n    Add(Box<Expr>, Box<Expr>),\n}\n\nfn main() {\n    let e = Expr::Add(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)));\n    println!(\"{:?}\", e);\n}",
        "Add(Num(2), Num(3))",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(635, "Enum Best Practices", "Enum Best Practices یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Enum Best Practices: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Enum Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Enum Best Practices\n#[derive(Debug)]\nenum Expr {\n    Num(i32),\n    Add(Box<Expr>, Box<Expr>),\n}\n\nfn main() {\n    let e = Expr::Add(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)));\n    println!(\"{:?}\", e);\n}",
        "Add(Num(2), Num(3))",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(636, "Rust Option", "Rust Option یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Rust Option: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Rust Option با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Rust Option\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(637, "Option<T>", "Option<T> یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option<T>: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option<T> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option<T>\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(638, "Some Variant", "Some Variant یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Some Variant: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Some Variant با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Some Variant\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(639, "None Variant", "None Variant یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["None Variant: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در None Variant با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// None Variant\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(640, "Option Matching", "Option Matching یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option Matching: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option Matching با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option Matching\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(641, "Option with match", "Option with match یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option with match: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option with match با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option with match\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(642, "Option with if let", "Option with if let یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option with if let: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option with if let با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option with if let\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(643, "Option with while let", "Option with while let یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option with while let: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option with while let با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option with while let\nfn main() {\n    let some: Option<i32> = Some(5);\n    let none: Option<i32> = None;\n    match some {\n        Some(v) => println!(\"some = {}\", v),\n        None => println!(\"none\"),\n    }\n    if let Some(v) = none {\n        println!(\"{}\", v);\n    } else {\n        println!(\"nothing\");\n    }\n}",
        "some = 5\nnothing",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(644, "Option Methods", "Option Methods یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option Methods: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option Methods\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(645, "unwrap()", "unwrap() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["unwrap(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در unwrap() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// unwrap()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(646, "expect()", "expect() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["expect(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در expect() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// expect()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(647, "unwrap_or()", "unwrap_or() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["unwrap_or(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در unwrap_or() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// unwrap_or()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(648, "unwrap_or_else()", "unwrap_or_else() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["unwrap_or_else(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در unwrap_or_else() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// unwrap_or_else()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(649, "map()", "map() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["map(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در map() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// map()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(650, "and_then()", "and_then() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["and_then(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در and_then() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// and_then()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(651, "ok_or()", "ok_or() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["ok_or(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در ok_or() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// ok_or()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(652, "is_some()", "is_some() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["is_some(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در is_some() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// is_some()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(653, "is_none()", "is_none() یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["is_none(): Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در is_none() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// is_none()\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(654, "Option and Null Safety", "Option and Null Safety یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option and Null Safety: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option and Null Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option and Null Safety\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

    add(655, "Option Best Practices", "Option Best Practices یکی از درس‌های دورهٔ Rust است. این بخش enum، واریانت‌های داده‌دار، match، if let، let else و Option را همراه با الگوها توضیح می‌دهد.",
        ["Option Best Practices: Enum یکی از چند حالت ممکن را نمایش می‌دهد و هر واریانت می‌تواند داده همراه داشته باشد؛ match همهٔ حالت‌ها را پوشش می‌دهد.","در Option Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Option<T> جای null را می‌گیرد و با Some/None و متدهای ایمن مانند map و unwrap_or مدیریت می‌شود."],
        "// Option Best Practices\nfn main() {\n    let value: Option<i32> = Some(4);\n    let none: Option<i32> = None;\n    let doubled = value.map(|v| v * 2);\n    let fallback = none.unwrap_or(10);\n    let chained = Some(3).and_then(|v| if v > 0 { Some(v + 1) } else { None });\n    let checked: Result<i32, &str> = none.ok_or(\"missing\");\n    println!(\"{} {} {:?} {}\", doubled.unwrap_or(0), fallback, chained, checked.is_err());\n}",
        "8 10 Some(4) true",
        "به‌جای null از Option و به‌جای کدهای خطا از Result و match استفاده کنید.");

})();
