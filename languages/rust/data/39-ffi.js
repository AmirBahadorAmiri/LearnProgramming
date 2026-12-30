(function () {
    const add = rustGroup("Rust Foreign Function Interface");

    add(1192, "Foreign Function Interface", "Foreign Function Interface یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Foreign Function Interface: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Foreign Function Interface با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Foreign Function Interface\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1193, "FFI Overview", "FFI Overview یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["FFI Overview: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در FFI Overview با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// FFI Overview\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1194, "C Interoperability", "C Interoperability یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["C Interoperability: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در C Interoperability با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// C Interoperability\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1195, "Calling C from Rust", "Calling C from Rust یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Calling C from Rust: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Calling C from Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Calling C from Rust\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1196, "Calling Rust from C", "Calling Rust from C یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Calling Rust from C: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Calling Rust from C با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Calling Rust from C\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1197, "extern Keyword", "extern Keyword یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["extern Keyword: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در extern Keyword با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// extern Keyword\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1198, "extern \"C\"", "extern \"C\" یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["extern \"C\": extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در extern \"C\" با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// extern \"C\"\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1199, "C-Compatible Types", "C-Compatible Types یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["C-Compatible Types: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در C-Compatible Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// C-Compatible Types\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1200, "C Strings", "C Strings یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["C Strings: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در C Strings با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// C Strings\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1201, "CString", "CString یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["CString: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در CString با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// CString\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1202, "CStr", "CStr یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["CStr: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در CStr با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// CStr\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1203, "Raw Pointers in FFI", "Raw Pointers in FFI یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Raw Pointers in FFI: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Raw Pointers in FFI با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Raw Pointers in FFI\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1204, "repr(C)", "repr(C) یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["repr(C): extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در repr(C) با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// repr(C)\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1205, "Linking External Libraries", "Linking External Libraries یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Linking External Libraries: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Linking External Libraries با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Linking External Libraries\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1206, "Native Dependencies", "Native Dependencies یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Native Dependencies: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Native Dependencies با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Native Dependencies\nuse std::ffi::c_int;\n\nunsafe extern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    let value = unsafe { abs(-42) };\n    println!(\"{}\", value);\n}",
        "42",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1207, "Build Scripts for FFI", "Build Scripts for FFI یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Build Scripts for FFI: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Build Scripts for FFI با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Build Scripts for FFI\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1208, "Bindgen", "Bindgen یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["Bindgen: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در Bindgen با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// Bindgen\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1209, "cbindgen", "cbindgen یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["cbindgen: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در cbindgen با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// cbindgen\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1210, "FFI Error Handling", "FFI Error Handling یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["FFI Error Handling: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در FFI Error Handling با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// FFI Error Handling\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1211, "FFI Safety", "FFI Safety یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["FFI Safety: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در FFI Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// FFI Safety\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

    add(1212, "FFI Best Practices", "FFI Best Practices یکی از درس‌های دورهٔ Rust است. این بخش تعامل C و Rust، extern \"C\"، نوع‌های سازگار C، CString/CStr، اشاره‌گرهای خام، repr(C)، لینک کتابخانه، bindgen/cbindgen و ایمنی FFI را توضیح می‌دهد.",
        ["FFI Best Practices: extern \"C\" قرارداد فراخوانی C را مشخص می‌کند و FFI مرز unsafe است؛ داده‌ها باید با repr(C) و ABI سازگار باشند.","در FFI Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","CString رشتهٔ C با NUL انتهایی می‌سازد و CStr نمای قرض‌گرفتهٔ آن است؛ رشتهٔ Rust برای C به‌طور مستقیم امن نیست."],
        "// FFI Best Practices\nuse std::ffi::{CStr, CString};\nuse std::os::raw::c_char;\n\n#[no_mangle]\npub extern \"C\" fn rust_strlen(s: *const c_char) -> usize {\n    if s.is_null() { return 0; }\n    unsafe { CStr::from_ptr(s) }.to_bytes().len()\n}\n\nfn main() {\n    let text = CString::new(\"hello\").unwrap();\n    println!(\"{}\", rust_strlen(text.as_ptr()));\n}",
        "5",
        "تمام ورودی‌های null، طول بافر و مالکیت حافظه را در مرز FFI بررسی کنید و هر تابع unsafe را با قرارداد Safety مستند کنید.");

})();
