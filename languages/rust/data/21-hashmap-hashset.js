(function () {
    const add = rustGroup("Rust HashMap and HashSet");

    add(541, "Rust HashMap", "Rust HashMap یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Rust HashMap: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Rust HashMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Rust HashMap\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(542, "HashMap<K, V>", "HashMap<K, V> یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap<K, V>: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap<K, V> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap<K, V>\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(543, "Creating a HashMap", "Creating a HashMap یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Creating a HashMap: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Creating a HashMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Creating a HashMap\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(544, "HashMap::new()", "HashMap::new() یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap::new(): HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap::new() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap::new()\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(545, "Inserting Values", "Inserting Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Inserting Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Inserting Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Inserting Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(546, "Accessing Values", "Accessing Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Accessing Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Accessing Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Accessing Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(547, "get() Method", "get() Method یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["get() Method: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در get() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// get() Method\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(548, "Updating Values", "Updating Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Updating Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Updating Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Updating Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(549, "Entry API", "Entry API یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Entry API: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Entry API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Entry API\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(550, "or_insert()", "or_insert() یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["or_insert(): HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در or_insert() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// or_insert()\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(551, "or_insert_with()", "or_insert_with() یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["or_insert_with(): HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در or_insert_with() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// or_insert_with()\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(552, "Removing Values", "Removing Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Removing Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Removing Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Removing Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(553, "remove() Method", "remove() Method یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["remove() Method: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در remove() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// remove() Method\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(554, "contains_key()", "contains_key() یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["contains_key(): HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در contains_key() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// contains_key()\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(555, "HashMap Length", "HashMap Length یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Length: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Length با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Length\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(556, "HashMap Capacity", "HashMap Capacity یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Capacity: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Capacity با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Capacity\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(557, "Iterating Over HashMap", "Iterating Over HashMap یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Iterating Over HashMap: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Iterating Over HashMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Iterating Over HashMap\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(558, "HashMap Keys", "HashMap Keys یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Keys: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Keys با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Keys\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(559, "HashMap Values", "HashMap Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(560, "HashMap Key-Value Pairs", "HashMap Key-Value Pairs یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Key-Value Pairs: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Key-Value Pairs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Key-Value Pairs\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(561, "Hashing", "Hashing یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Hashing: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Hashing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Hashing\nuse std::collections::HashMap;\n\nfn main() {\n    let key = String::from(\"rust\");\n    let mut map = HashMap::new();\n    map.insert(key, 1);\n    println!(\"{}\", map.get(\"rust\").copied().unwrap_or(0));\n}",
        "1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(562, "Hash Functions", "Hash Functions یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Hash Functions: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Hash Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Hash Functions\nuse std::collections::HashMap;\n\nfn main() {\n    let key = String::from(\"rust\");\n    let mut map = HashMap::new();\n    map.insert(key, 1);\n    println!(\"{}\", map.get(\"rust\").copied().unwrap_or(0));\n}",
        "1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(563, "Custom Hashers", "Custom Hashers یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Custom Hashers: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Custom Hashers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Custom Hashers\nuse std::collections::HashMap;\n\nfn main() {\n    let key = String::from(\"rust\");\n    let mut map = HashMap::new();\n    map.insert(key, 1);\n    println!(\"{}\", map.get(\"rust\").copied().unwrap_or(0));\n}",
        "1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(564, "HashMap Ownership", "HashMap Ownership یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Ownership: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Ownership با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Ownership\nuse std::collections::HashMap;\n\nfn main() {\n    let key = String::from(\"rust\");\n    let mut map = HashMap::new();\n    map.insert(key, 1);\n    println!(\"{}\", map.get(\"rust\").copied().unwrap_or(0));\n}",
        "1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(565, "HashMap Performance", "HashMap Performance یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashMap Performance: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashMap Performance با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashMap Performance\nuse std::collections::HashMap;\n\nfn main() {\n    let key = String::from(\"rust\");\n    let mut map = HashMap::new();\n    map.insert(key, 1);\n    println!(\"{}\", map.get(\"rust\").copied().unwrap_or(0));\n}",
        "1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(566, "Rust HashSet", "Rust HashSet یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Rust HashSet: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Rust HashSet با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Rust HashSet\nuse std::collections::HashSet;\n\nfn main() {\n    let mut set = HashSet::new();\n    set.insert(\"rust\");\n    set.insert(\"go\");\n    let has_rust = set.contains(\"rust\");\n    set.remove(\"go\");\n    println!(\"{} {}\", has_rust, set.len());\n}",
        "true 1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(567, "HashSet<T>", "HashSet<T> یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashSet<T>: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashSet<T> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashSet<T>\nuse std::collections::HashSet;\n\nfn main() {\n    let mut set = HashSet::new();\n    set.insert(\"rust\");\n    set.insert(\"go\");\n    let has_rust = set.contains(\"rust\");\n    set.remove(\"go\");\n    println!(\"{} {}\", has_rust, set.len());\n}",
        "true 1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(568, "Creating a HashSet", "Creating a HashSet یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Creating a HashSet: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Creating a HashSet با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Creating a HashSet\nuse std::collections::HashSet;\n\nfn main() {\n    let mut set = HashSet::new();\n    set.insert(\"rust\");\n    set.insert(\"go\");\n    let has_rust = set.contains(\"rust\");\n    set.remove(\"go\");\n    println!(\"{} {}\", has_rust, set.len());\n}",
        "true 1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(569, "Inserting Values", "Inserting Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Inserting Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Inserting Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Inserting Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(String::from(\"Ali\"), 10);\n    scores.insert(String::from(\"Ali\"), 20);\n    scores.entry(String::from(\"Sara\")).or_insert(15);\n    let ali = scores.get(\"Ali\").copied().unwrap_or(0);\n    println!(\"{} {}\", ali, scores.len());\n}",
        "20 2",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(570, "Checking Values", "Checking Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Checking Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Checking Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Checking Values\nuse std::collections::HashSet;\n\nfn main() {\n    let mut set = HashSet::new();\n    set.insert(\"rust\");\n    set.insert(\"go\");\n    let has_rust = set.contains(\"rust\");\n    set.remove(\"go\");\n    println!(\"{} {}\", has_rust, set.len());\n}",
        "true 1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(571, "Removing Values", "Removing Values یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Removing Values: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Removing Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Removing Values\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert(\"a\", 1);\n    map.insert(\"b\", 2);\n    let mut keys: Vec<&str> = map.keys().copied().collect();\n    keys.sort();\n    let total: i32 = map.values().sum();\n    println!(\"{} {} {:?}\", map.contains_key(\"a\"), total, keys);\n    map.remove(\"a\");\n    println!(\"{}\", map.len());\n}",
        "true 3 [\"a\", \"b\"]\n1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(572, "Iterating Over HashSet", "Iterating Over HashSet یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Iterating Over HashSet: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Iterating Over HashSet با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Iterating Over HashSet\nuse std::collections::HashSet;\n\nfn main() {\n    let mut set = HashSet::new();\n    set.insert(\"rust\");\n    set.insert(\"go\");\n    let has_rust = set.contains(\"rust\");\n    set.remove(\"go\");\n    println!(\"{} {}\", has_rust, set.len());\n}",
        "true 1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(573, "Set Union", "Set Union یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Set Union: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Set Union با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Set Union\nuse std::collections::HashSet;\n\nfn main() {\n    let a: HashSet<i32> = [1, 2, 3].into_iter().collect();\n    let b: HashSet<i32> = [3, 4].into_iter().collect();\n    let mut union: Vec<i32> = a.union(&b).copied().collect();\n    union.sort();\n    let mut inter: Vec<i32> = a.intersection(&b).copied().collect();\n    inter.sort();\n    let mut diff: Vec<i32> = a.difference(&b).copied().collect();\n    diff.sort();\n    let mut sym: Vec<i32> = a.symmetric_difference(&b).copied().collect();\n    sym.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", union, inter, diff, sym);\n}",
        "[1, 2, 3, 4] [3] [1, 2] [1, 2, 4]",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(574, "Set Intersection", "Set Intersection یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Set Intersection: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Set Intersection با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Set Intersection\nuse std::collections::HashSet;\n\nfn main() {\n    let a: HashSet<i32> = [1, 2, 3].into_iter().collect();\n    let b: HashSet<i32> = [3, 4].into_iter().collect();\n    let mut union: Vec<i32> = a.union(&b).copied().collect();\n    union.sort();\n    let mut inter: Vec<i32> = a.intersection(&b).copied().collect();\n    inter.sort();\n    let mut diff: Vec<i32> = a.difference(&b).copied().collect();\n    diff.sort();\n    let mut sym: Vec<i32> = a.symmetric_difference(&b).copied().collect();\n    sym.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", union, inter, diff, sym);\n}",
        "[1, 2, 3, 4] [3] [1, 2] [1, 2, 4]",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(575, "Set Difference", "Set Difference یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Set Difference: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Set Difference با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Set Difference\nuse std::collections::HashSet;\n\nfn main() {\n    let a: HashSet<i32> = [1, 2, 3].into_iter().collect();\n    let b: HashSet<i32> = [3, 4].into_iter().collect();\n    let mut union: Vec<i32> = a.union(&b).copied().collect();\n    union.sort();\n    let mut inter: Vec<i32> = a.intersection(&b).copied().collect();\n    inter.sort();\n    let mut diff: Vec<i32> = a.difference(&b).copied().collect();\n    diff.sort();\n    let mut sym: Vec<i32> = a.symmetric_difference(&b).copied().collect();\n    sym.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", union, inter, diff, sym);\n}",
        "[1, 2, 3, 4] [3] [1, 2] [1, 2, 4]",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(576, "Set Symmetric Difference", "Set Symmetric Difference یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["Set Symmetric Difference: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در Set Symmetric Difference با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// Set Symmetric Difference\nuse std::collections::HashSet;\n\nfn main() {\n    let a: HashSet<i32> = [1, 2, 3].into_iter().collect();\n    let b: HashSet<i32> = [3, 4].into_iter().collect();\n    let mut union: Vec<i32> = a.union(&b).copied().collect();\n    union.sort();\n    let mut inter: Vec<i32> = a.intersection(&b).copied().collect();\n    inter.sort();\n    let mut diff: Vec<i32> = a.difference(&b).copied().collect();\n    diff.sort();\n    let mut sym: Vec<i32> = a.symmetric_difference(&b).copied().collect();\n    sym.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", union, inter, diff, sym);\n}",
        "[1, 2, 3, 4] [3] [1, 2] [1, 2, 4]",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(577, "HashSet Operations", "HashSet Operations یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashSet Operations: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashSet Operations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashSet Operations\nuse std::collections::HashSet;\n\nfn main() {\n    let mut set = HashSet::new();\n    set.insert(\"rust\");\n    set.insert(\"go\");\n    let has_rust = set.contains(\"rust\");\n    set.remove(\"go\");\n    println!(\"{} {}\", has_rust, set.len());\n}",
        "true 1",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(578, "HashSet vs HashMap", "HashSet vs HashMap یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["HashSet vs HashMap: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در HashSet vs HashMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// HashSet vs HashMap\nuse std::collections::HashSet;\n\nfn main() {\n    let a: HashSet<i32> = [1, 2, 3].into_iter().collect();\n    let b: HashSet<i32> = [3, 4].into_iter().collect();\n    let mut union: Vec<i32> = a.union(&b).copied().collect();\n    union.sort();\n    let mut inter: Vec<i32> = a.intersection(&b).copied().collect();\n    inter.sort();\n    let mut diff: Vec<i32> = a.difference(&b).copied().collect();\n    diff.sort();\n    let mut sym: Vec<i32> = a.symmetric_difference(&b).copied().collect();\n    sym.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", union, inter, diff, sym);\n}",
        "[1, 2, 3, 4] [3] [1, 2] [1, 2, 4]",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(579, "BTreeMap", "BTreeMap یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["BTreeMap: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در BTreeMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// BTreeMap\nuse std::collections::{BTreeMap, BTreeSet};\n\nfn main() {\n    let mut map = BTreeMap::new();\n    map.insert(2, \"two\");\n    map.insert(1, \"one\");\n    let set: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    println!(\"{:?} {:?}\", map.keys().copied().collect::<Vec<_>>(), set);\n}",
        "[1, 2] {1, 2, 3}",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

    add(580, "BTreeSet", "BTreeSet یکی از درس‌های دورهٔ Rust است. این بخش HashMap و HashSet، درج و جستجو، Entry API، پیمایش، Hashing و BTreeMap/BTreeSet را توضیح می‌دهد.",
        ["BTreeSet: HashMap<K, V> جفت کلید و مقدار را با هش مدیریت می‌کند و برای دسترسی سریع به کلیدها ساخته شده است.","در BTreeSet با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","HashSet مجموعه‌ای از کلیدهای یکتا است و عملیات اجتماع، اشتراک و تفاضل دارد؛ BTreeMap/BTreeSet ترتیب کلیدها را حفظ می‌کنند."],
        "// BTreeSet\nuse std::collections::{BTreeMap, BTreeSet};\n\nfn main() {\n    let mut map = BTreeMap::new();\n    map.insert(2, \"two\");\n    map.insert(1, \"one\");\n    let set: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    println!(\"{:?} {:?}\", map.keys().copied().collect::<Vec<_>>(), set);\n}",
        "[1, 2] {1, 2, 3}",
        "برای کلیدهای حساس از hasher امن استفاده کنید و ترتیب پایدار را از BTreeMap/BTreeSet بخواهید.");

})();
