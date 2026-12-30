(function () {
    const add = rustGroup("Rust Unsafe Programming");

    add(1165, "Unsafe Rust", "Unsafe Rust یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Rust: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Rust\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1166, "Safe Rust vs Unsafe Rust", "Safe Rust vs Unsafe Rust یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Safe Rust vs Unsafe Rust: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Safe Rust vs Unsafe Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Safe Rust vs Unsafe Rust\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1167, "unsafe Keyword", "unsafe Keyword یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["unsafe Keyword: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در unsafe Keyword با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// unsafe Keyword\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1168, "Unsafe Blocks", "Unsafe Blocks یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Blocks: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Blocks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Blocks\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1169, "Unsafe Functions", "Unsafe Functions یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Functions: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Functions\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1170, "Unsafe Traits", "Unsafe Traits یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Traits: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Traits با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Traits\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1171, "Unsafe Implementations", "Unsafe Implementations یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Implementations: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Implementations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Implementations\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1172, "Raw Pointers", "Raw Pointers یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Raw Pointers: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Raw Pointers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Raw Pointers\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1173, "Immutable Raw Pointers", "Immutable Raw Pointers یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Immutable Raw Pointers: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Immutable Raw Pointers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Immutable Raw Pointers\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1174, "Mutable Raw Pointers", "Mutable Raw Pointers یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Mutable Raw Pointers: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Mutable Raw Pointers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Mutable Raw Pointers\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1175, "Pointer Dereferencing", "Pointer Dereferencing یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Pointer Dereferencing: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Pointer Dereferencing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Pointer Dereferencing\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1176, "Pointer Arithmetic", "Pointer Arithmetic یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Pointer Arithmetic: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Pointer Arithmetic با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Pointer Arithmetic\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1177, "Pointer Casting", "Pointer Casting یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Pointer Casting: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Pointer Casting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Pointer Casting\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1178, "Pointer Validity", "Pointer Validity یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Pointer Validity: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Pointer Validity با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Pointer Validity\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1179, "Aliasing Rules", "Aliasing Rules یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Aliasing Rules: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Aliasing Rules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Aliasing Rules\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1180, "Undefined Behavior", "Undefined Behavior یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Undefined Behavior: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Undefined Behavior با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Undefined Behavior\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1181, "Uninitialized Memory", "Uninitialized Memory یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Uninitialized Memory: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Uninitialized Memory با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Uninitialized Memory\nfn main() {\n    let mut value: u32 = 0x0102;\n    let ptr = &mut value as *mut u32;\n    unsafe {\n        *ptr += 1;\n        let bytes = ptr as *const u8;\n        println!(\"{} {}\", *ptr, *bytes);\n    }\n}",
        "259 3",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1182, "Union Types", "Union Types یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Union Types: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Union Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Union Types\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1183, "Static Mutable Variables", "Static Mutable Variables یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Static Mutable Variables: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Static Mutable Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Static Mutable Variables\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1184, "Extern Blocks", "Extern Blocks یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Extern Blocks: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Extern Blocks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Extern Blocks\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1185, "FFI Safety", "FFI Safety یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["FFI Safety: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در FFI Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// FFI Safety\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1186, "Unsafe Abstractions", "Unsafe Abstractions یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Abstractions: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Abstractions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Abstractions\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1187, "Safety Contracts", "Safety Contracts یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Safety Contracts: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Safety Contracts با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Safety Contracts\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1188, "Rustonomicon", "Rustonomicon یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Rustonomicon: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Rustonomicon با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Rustonomicon\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1189, "Unsafe Code Guidelines", "Unsafe Code Guidelines یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Code Guidelines: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Code Guidelines با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Code Guidelines\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1190, "Miri", "Miri یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Miri: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Miri با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Miri\nuse std::mem::ManuallyDrop;\n\nunion Bits {\n    int: u32,\n    float: f32,\n}\n\nfn main() {\n    let b = Bits { int: 42 };\n    let raw = ManuallyDrop::new(b);\n    println!(\"{}\", unsafe { raw.int });\n    println!(\"run unsafe checks under Miri for UB detection\");\n}",
        "42\nrun unsafe checks under Miri for UB detection",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

    add(1191, "Unsafe Code Best Practices", "Unsafe Code Best Practices یکی از درس‌های دورهٔ Rust است. این بخش تفاوت Safe و Unsafe Rust، بلوک‌ها و تابع‌های unsafe، اشاره‌گرهای خام، قواعد aliasing/validity، Union، Miri و قراردادهای ایمنی را توضیح می‌دهد.",
        ["Unsafe Code Best Practices: unsafe فقط پنج قابلیت اضافه می‌کند: dereference اشاره‌گر خام، دسترسی به static mut، فراخوانی تابع unsafe، پیاده‌سازی trait unsafe و دسترسی به union؛ کتابت خطاها را تضمین نمی‌کند.","در Unsafe Code Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","هر بلوک unsafe باید یک قرارداد Safety روشن داشته باشد؛ aliasing، مقدار اولیه، مرزهای حافظه و مدل حافظه Rust باید رعایت شوند."],
        "// Unsafe Code Best Practices\n/// # Safety\n/// ptr must point to a valid i32 for the duration of the call.\nunsafe fn read(ptr: *const i32) -> i32 {\n    *ptr\n}\n\nfn main() {\n    let value = 42;\n    let result = unsafe { read(&value) };\n    println!(\"{}\", result);\n}",
        "42",
        "unsafe را در کوچک‌ترین تابع ممکن محصور کنید و قرارداد Safety را در doc comment بنویسید؛ Miri را در CI اجرا کنید.");

})();
