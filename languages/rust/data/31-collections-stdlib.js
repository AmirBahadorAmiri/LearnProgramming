(function () {
    const add = rustGroup("Rust Collections and Standard Library");

    add(923, "Rust Standard Library", "Rust Standard Library یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Rust Standard Library: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Rust Standard Library با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Rust Standard Library\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(924, "std Crate", "std Crate یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["std Crate: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در std Crate با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// std Crate\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(925, "core Crate", "core Crate یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["core Crate: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در core Crate با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// core Crate\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(926, "alloc Crate", "alloc Crate یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["alloc Crate: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در alloc Crate با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// alloc Crate\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(927, "Primitive Types API", "Primitive Types API یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Primitive Types API: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Primitive Types API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Primitive Types API\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(928, "String API", "String API یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["String API: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در String API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// String API\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(929, "Vec API", "Vec API یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Vec API: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Vec API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Vec API\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(930, "Option API", "Option API یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Option API: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Option API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Option API\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(931, "Result API", "Result API یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Result API: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Result API با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Result API\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(932, "Collection Types", "Collection Types یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Collection Types: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Collection Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Collection Types\nfn main() {\n    let v = vec![1, 2, 3];\n    let s = String::from(\"rust\");\n    let o: Option<i32> = Some(5);\n    let r: Result<i32, &str> = Ok(7);\n    println!(\"{} {} {:?} {:?}\", v.len(), s.len(), o, r);\n}",
        "3 4 Some(5) Ok(7)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(933, "Sequence Collections", "Sequence Collections یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Sequence Collections: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Sequence Collections با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Sequence Collections\nuse std::collections::{VecDeque, LinkedList};\n\nfn main() {\n    let mut q = VecDeque::new();\n    q.push_back(2);\n    q.push_front(1);\n    let mut list = LinkedList::new();\n    list.push_back(\"a\");\n    println!(\"{:?} {} {:?}\", q, list.len(), q.pop_front());\n}",
        "[1, 2] 1 Some(1)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(934, "Map Collections", "Map Collections یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Map Collections: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Map Collections با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Map Collections\nuse std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};\n\nfn main() {\n    let mut bm = BTreeMap::new();\n    bm.insert(2, \"two\");\n    bm.insert(1, \"one\");\n    let bs: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    let mut hm = HashMap::new();\n    hm.insert(\"k\", 10);\n    let hs: HashSet<i32> = [1, 1, 2].into_iter().collect();\n    let mut hs: Vec<i32> = hs.into_iter().collect();\n    hs.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", bm, bs, hm, hs);\n}",
        "{1: \"one\", 2: \"two\"} {1, 2, 3} {\"k\": 10} [1, 2]",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(935, "Set Collections", "Set Collections یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Set Collections: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Set Collections با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Set Collections\nuse std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};\n\nfn main() {\n    let mut bm = BTreeMap::new();\n    bm.insert(2, \"two\");\n    bm.insert(1, \"one\");\n    let bs: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    let mut hm = HashMap::new();\n    hm.insert(\"k\", 10);\n    let hs: HashSet<i32> = [1, 1, 2].into_iter().collect();\n    let mut hs: Vec<i32> = hs.into_iter().collect();\n    hs.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", bm, bs, hm, hs);\n}",
        "{1: \"one\", 2: \"two\"} {1, 2, 3} {\"k\": 10} [1, 2]",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(936, "VecDeque", "VecDeque یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["VecDeque: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در VecDeque با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// VecDeque\nuse std::collections::{VecDeque, LinkedList};\n\nfn main() {\n    let mut q = VecDeque::new();\n    q.push_back(2);\n    q.push_front(1);\n    let mut list = LinkedList::new();\n    list.push_back(\"a\");\n    println!(\"{:?} {} {:?}\", q, list.len(), q.pop_front());\n}",
        "[1, 2] 1 Some(1)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(937, "LinkedList", "LinkedList یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["LinkedList: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در LinkedList با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// LinkedList\nuse std::collections::{VecDeque, LinkedList};\n\nfn main() {\n    let mut q = VecDeque::new();\n    q.push_back(2);\n    q.push_front(1);\n    let mut list = LinkedList::new();\n    list.push_back(\"a\");\n    println!(\"{:?} {} {:?}\", q, list.len(), q.pop_front());\n}",
        "[1, 2] 1 Some(1)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(938, "BinaryHeap", "BinaryHeap یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["BinaryHeap: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در BinaryHeap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// BinaryHeap\nuse std::collections::BinaryHeap;\n\nfn main() {\n    let mut heap = BinaryHeap::new();\n    heap.push(3);\n    heap.push(9);\n    heap.push(5);\n    println!(\"{:?}\", heap.pop());\n}",
        "Some(9)",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(939, "BTreeMap", "BTreeMap یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["BTreeMap: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در BTreeMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// BTreeMap\nuse std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};\n\nfn main() {\n    let mut bm = BTreeMap::new();\n    bm.insert(2, \"two\");\n    bm.insert(1, \"one\");\n    let bs: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    let mut hm = HashMap::new();\n    hm.insert(\"k\", 10);\n    let hs: HashSet<i32> = [1, 1, 2].into_iter().collect();\n    let mut hs: Vec<i32> = hs.into_iter().collect();\n    hs.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", bm, bs, hm, hs);\n}",
        "{1: \"one\", 2: \"two\"} {1, 2, 3} {\"k\": 10} [1, 2]",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(940, "BTreeSet", "BTreeSet یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["BTreeSet: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در BTreeSet با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// BTreeSet\nuse std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};\n\nfn main() {\n    let mut bm = BTreeMap::new();\n    bm.insert(2, \"two\");\n    bm.insert(1, \"one\");\n    let bs: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    let mut hm = HashMap::new();\n    hm.insert(\"k\", 10);\n    let hs: HashSet<i32> = [1, 1, 2].into_iter().collect();\n    let mut hs: Vec<i32> = hs.into_iter().collect();\n    hs.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", bm, bs, hm, hs);\n}",
        "{1: \"one\", 2: \"two\"} {1, 2, 3} {\"k\": 10} [1, 2]",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(941, "HashMap", "HashMap یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["HashMap: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در HashMap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// HashMap\nuse std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};\n\nfn main() {\n    let mut bm = BTreeMap::new();\n    bm.insert(2, \"two\");\n    bm.insert(1, \"one\");\n    let bs: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    let mut hm = HashMap::new();\n    hm.insert(\"k\", 10);\n    let hs: HashSet<i32> = [1, 1, 2].into_iter().collect();\n    let mut hs: Vec<i32> = hs.into_iter().collect();\n    hs.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", bm, bs, hm, hs);\n}",
        "{1: \"one\", 2: \"two\"} {1, 2, 3} {\"k\": 10} [1, 2]",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(942, "HashSet", "HashSet یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["HashSet: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در HashSet با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// HashSet\nuse std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};\n\nfn main() {\n    let mut bm = BTreeMap::new();\n    bm.insert(2, \"two\");\n    bm.insert(1, \"one\");\n    let bs: BTreeSet<i32> = [3, 1, 2].into_iter().collect();\n    let mut hm = HashMap::new();\n    hm.insert(\"k\", 10);\n    let hs: HashSet<i32> = [1, 1, 2].into_iter().collect();\n    let mut hs: Vec<i32> = hs.into_iter().collect();\n    hs.sort();\n    println!(\"{:?} {:?} {:?} {:?}\", bm, bs, hm, hs);\n}",
        "{1: \"one\", 2: \"two\"} {1, 2, 3} {\"k\": 10} [1, 2]",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(943, "Collection Iteration", "Collection Iteration یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Collection Iteration: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Collection Iteration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Collection Iteration\nuse std::collections::{BTreeSet, HashSet, VecDeque};\n\nfn main() {\n    let deque: VecDeque<i32> = vec![1, 2, 3].into_iter().collect();\n    let sorted: BTreeSet<i32> = deque.iter().copied().rev().collect();\n    let unique: HashSet<i32> = sorted.iter().copied().collect();\n    let total: i32 = unique.iter().sum();\n    println!(\"{:?} {:?} {} {}\", deque, sorted, unique.len(), total);\n}",
        "[1, 2, 3] {1, 2, 3} 3 6",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(944, "Collection Comparison", "Collection Comparison یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Collection Comparison: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Collection Comparison با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Collection Comparison\nuse std::collections::{BTreeSet, HashSet, VecDeque};\n\nfn main() {\n    let deque: VecDeque<i32> = vec![1, 2, 3].into_iter().collect();\n    let sorted: BTreeSet<i32> = deque.iter().copied().rev().collect();\n    let unique: HashSet<i32> = sorted.iter().copied().collect();\n    let total: i32 = unique.iter().sum();\n    println!(\"{:?} {:?} {} {}\", deque, sorted, unique.len(), total);\n}",
        "[1, 2, 3] {1, 2, 3} 3 6",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(945, "Collection Conversion", "Collection Conversion یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Collection Conversion: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Collection Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Collection Conversion\nuse std::collections::{BTreeSet, HashSet, VecDeque};\n\nfn main() {\n    let deque: VecDeque<i32> = vec![1, 2, 3].into_iter().collect();\n    let sorted: BTreeSet<i32> = deque.iter().copied().rev().collect();\n    let unique: HashSet<i32> = sorted.iter().copied().collect();\n    let total: i32 = unique.iter().sum();\n    println!(\"{:?} {:?} {} {}\", deque, sorted, unique.len(), total);\n}",
        "[1, 2, 3] {1, 2, 3} 3 6",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(946, "Collection Performance", "Collection Performance یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Collection Performance: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Collection Performance با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Collection Performance\nuse std::collections::{BTreeSet, HashSet, VecDeque};\n\nfn main() {\n    let deque: VecDeque<i32> = vec![1, 2, 3].into_iter().collect();\n    let sorted: BTreeSet<i32> = deque.iter().copied().rev().collect();\n    let unique: HashSet<i32> = sorted.iter().copied().collect();\n    let total: i32 = unique.iter().sum();\n    println!(\"{:?} {:?} {} {}\", deque, sorted, unique.len(), total);\n}",
        "[1, 2, 3] {1, 2, 3} 3 6",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

    add(947, "Collection Selection", "Collection Selection یکی از درس‌های دورهٔ Rust است. این بخش std، core و alloc، APIهای String/Vec/Option/Result و مجموعه‌های پشته، صف، صف اولویت و درختی را بررسی می‌کند.",
        ["Collection Selection: std روی سیستم‌عامل و تخصیص‌دهنده ساخته شده است؛ core بدون heap و alloc فقط با تخصیص کار می‌کند.","در Collection Selection با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","انتخاب مجموعه به ترتیب، هزینهٔ درج و جستجو، و نیاز به مالکیت یا ترتیب کلیدها بستگی دارد."],
        "// Collection Selection\nuse std::collections::{BTreeSet, HashSet, VecDeque};\n\nfn main() {\n    let deque: VecDeque<i32> = vec![1, 2, 3].into_iter().collect();\n    let sorted: BTreeSet<i32> = deque.iter().copied().rev().collect();\n    let unique: HashSet<i32> = sorted.iter().copied().collect();\n    let total: i32 = unique.iter().sum();\n    println!(\"{:?} {:?} {} {}\", deque, sorted, unique.len(), total);\n}",
        "[1, 2, 3] {1, 2, 3} 3 6",
        "برای اکثر کارها Vec، HashMap و BTreeMap کافی‌اند؛ VecDeque و BinaryHeap را فقط با دلیل انتخاب کنید.");

})();
