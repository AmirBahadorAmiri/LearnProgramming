(function () {
    const add = cppGroup("18. Scope, Storage Duration and Linkage");

    add(441,
        "Scope Rules",
        "در این درس «Scope Rules» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Scope Rules: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Scope Rules: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    int x = 1;\n    { int x = 2; std::cout << x; }\n    std::cout << x;\n}\n",
        "21",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(442,
        "Block Scope",
        "در این درس «Block Scope» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Block Scope: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Block Scope: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    { int local = 5; std::cout << local; }\n}\n",
        "5",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(443,
        "Namespace Scope",
        "در این درس «Namespace Scope» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Namespace Scope: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Namespace Scope: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nnamespace demo { int value = 8; }\nint main() { std::cout << demo::value; }\n",
        "8",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(444,
        "Class Scope",
        "در این درس «Class Scope» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Class Scope: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Class Scope: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nstruct Box { static int count; };\nint Box::count = 3;\nint main() { std::cout << Box::count; }\n",
        "3",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(445,
        "Function Scope",
        "در این درس «Function Scope» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Function Scope: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Function Scope: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nvoid f() { int local = 1; std::cout << local; }\nint main() { f(); }\n",
        "1",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(446,
        "Global Scope",
        "در این درس «Global Scope» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Global Scope: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Global Scope: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint global = 7;\nint main() { std::cout << global; }\n",
        "7",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(447,
        "Local Scope",
        "در این درس «Local Scope» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Local Scope: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Local Scope: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    int local = 4;\n    std::cout << local;\n}\n",
        "4",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(448,
        "Storage Duration",
        "در این درس «Storage Duration» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Storage Duration: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Storage Duration: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint global = 2;\nint main() { int automatic = 3; static int persistent = 4; std::cout << global + automatic + persistent; }\n",
        "9",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(449,
        "Automatic Storage Duration",
        "در این درس «Automatic Storage Duration» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Automatic Storage Duration: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Automatic Storage Duration: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "// Focus: Automatic Storage Duration\n#include <iostream>\n\nint main() {\n    int x = 1;\n    std::cout << x;\n}\n",
        "1",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(450,
        "Static Storage Duration",
        "در این درس «Static Storage Duration» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Static Storage Duration: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Static Storage Duration: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint counter() { static int n = 0; return ++n; }\nint main() { std::cout << counter() << \" \" << counter(); }\n",
        "1 2",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(451,
        "Dynamic Storage Duration",
        "در این درس «Dynamic Storage Duration» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Dynamic Storage Duration: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Dynamic Storage Duration: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    int* p = new int(5);\n    std::cout << *p;\n    delete p;\n}\n",
        "5",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(452,
        "Thread Storage Duration",
        "در این درس «Thread Storage Duration» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Thread Storage Duration: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Thread Storage Duration: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    thread_local int localValue = 3;\n    std::cout << localValue;\n}\n",
        "3",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(453,
        "Linkage",
        "در این درس «Linkage» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Linkage: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Linkage: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    // Linkage determines whether names are visible across translation units.\n    std::cout << \"linkage controls cross-file visibility\";\n}\n",
        "linkage controls cross-file visibility",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(454,
        "External Linkage",
        "در این درس «External Linkage» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["External Linkage: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "External Linkage: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint sharedValue = 5;\nint main() { std::cout << sharedValue; }\n",
        "5",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(455,
        "Internal Linkage",
        "در این درس «Internal Linkage» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Internal Linkage: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Internal Linkage: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nstatic int hidden = 6;\nint main() { std::cout << hidden; }\n",
        "6",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(456,
        "No Linkage",
        "در این درس «No Linkage» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["No Linkage: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "No Linkage: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    int local = 2;\n    std::cout << local;\n}\n",
        "2",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(457,
        "static Keyword",
        "در این درس «static Keyword» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["static Keyword: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "static Keyword: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint next() { static int id = 0; return ++id; }\nint main() { std::cout << next() << next(); }\n",
        "12",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(458,
        "extern Keyword",
        "در این درس «extern Keyword» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["extern Keyword: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "extern Keyword: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nextern int shared;\nint shared = 9;\nint main() { std::cout << shared; }\n",
        "9",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(459,
        "thread_local",
        "در این درس «thread_local» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["thread_local: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "thread_local: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    thread_local int value = 8;\n    std::cout << value;\n}\n",
        "8",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(460,
        "inline Variables",
        "در این درس «inline Variables» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["inline Variables: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "inline Variables: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\ninline int sharedCounter = 4;\nint main() { std::cout << sharedCounter; }\n",
        "4",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(461,
        "Storage Class Concepts",
        "در این درس «Storage Class Concepts» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Storage Class Concepts: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Storage Class Concepts: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nstatic int fileValue = 3;\nint main() { int automatic = 2; std::cout << fileValue + automatic; }\n",
        "5",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(462,
        "Initialization Order",
        "در این درس «Initialization Order» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Initialization Order: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Initialization Order: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint first = 1;\nint second = first + 1;\nint main() { std::cout << second; }\n",
        "2",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(463,
        "Static Initialization",
        "در این درس «Static Initialization» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Static Initialization: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Static Initialization: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nstatic int value = 4;\nint main() { std::cout << value; }\n",
        "4",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(464,
        "Dynamic Initialization",
        "در این درس «Dynamic Initialization» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Dynamic Initialization: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Dynamic Initialization: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint compute() { return 3 * 2; }\nint value = compute();\nint main() { std::cout << value; }\n",
        "6",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

    add(465,
        "Scope and Lifetime Best Practices",
        "در این درس «Scope and Lifetime Best Practices» را بررسی می‌کنیم؛ دامنه، طول عمر و پیوند (linkage) تعیین می‌کنند نام‌ها کجا دیده می‌شوند و چه مدت زنده‌اند.",
        ["Scope and Lifetime Best Practices: طول عمر خودکار، ایستا، پویا و thread-local چهار حالت اصلی ذخیره‌سازی هستند.", "Scope and Lifetime Best Practices: static پیوند داخلی و extern پیوند خارجی ایجاد می‌کند و inline متغیرها تعریف واحد را ممکن می‌سازد.", "کاربرد عملی: متغیرهای جهانی را کم کنید و وابستگی به ترتیب مقداردهی ایستا را حذف نمایید."],
        "#include <iostream>\n\nint main() {\n    int value = 5;\n    std::cout << value;\n}\n",
        "5",
        "برای جلوگیری از مشکل static initialization order fiasco از توابع دسترسی استفاده کنید.",
        "cpp");

})();
