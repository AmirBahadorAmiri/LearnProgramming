(function () {
    const add = swiftGroup("47. Swift Security and Best Practices");

    add(1766,
        "Swift Security",
        "Swift Security: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Swift Security: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Swift Security: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Security\nlet value: Int = 42\\nprint(value, \"type-safe\")",
        "42 type-safe",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Swift Security» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1767,
        "Secure Coding",
        "Secure Coding: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Secure Coding: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Secure Coding: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Secure Coding\nlet value: Int = 42\\nprint(value, \"type-safe\")",
        "42 type-safe",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Secure Coding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1768,
        "Memory Safety",
        "Memory Safety: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Memory Safety: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Memory Safety: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Safety\nlet value: Int = 42\\nprint(value, \"type-safe\")",
        "42 type-safe",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Memory Safety» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1769,
        "Type Safety",
        "Type Safety: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Type Safety: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Type Safety: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Safety\nlet value: Int = 42\\nprint(value, \"type-safe\")",
        "42 type-safe",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Type Safety» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1770,
        "Input Validation",
        "Input Validation: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Input Validation: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Input Validation: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Input Validation\nfunc validEmail(_ text: String) -> Bool {\\n    text.contains(\"@\") && text.contains(\".\")\\n}\\nprint(validEmail(\"user@example.com\"), validEmail(\"bad\"))",
        "true false",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Input Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1771,
        "Output Validation",
        "Output Validation: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Output Validation: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Output Validation: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Output Validation\nfunc validEmail(_ text: String) -> Bool {\\n    text.contains(\"@\") && text.contains(\".\")\\n}\\nprint(validEmail(\"user@example.com\"), validEmail(\"bad\"))",
        "true false",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Output Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1772,
        "Secure Networking",
        "Secure Networking: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Secure Networking: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Secure Networking: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Secure Networking\nlet url = URL(string: \"https://example.com\")!\\nprint(url.scheme == \"https\")",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Secure Networking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1773,
        "HTTPS",
        "HTTPS: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["HTTPS: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "HTTPS: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTPS\nlet url = URL(string: \"https://example.com\")!\\nprint(url.scheme == \"https\")",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «HTTPS» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1774,
        "TLS",
        "TLS: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["TLS: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "TLS: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TLS\nlet url = URL(string: \"https://example.com\")!\\nprint(url.scheme == \"https\")",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «TLS» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1775,
        "Certificate Validation",
        "Certificate Validation: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Certificate Validation: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Certificate Validation: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Certificate Validation\nlet url = URL(string: \"https://example.com\")!\\nprint(url.scheme == \"https\")",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Certificate Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1776,
        "Authentication",
        "Authentication: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Authentication: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Authentication: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Authentication\nenum Access { case read, write }\\nfunc allowed(_ access: Access, isAdmin: Bool) -> Bool { access == .read || isAdmin }\\nprint(allowed(.write, isAdmin: false), allowed(.read, isAdmin: false))",
        "false true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Authentication» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1777,
        "Authorization",
        "Authorization: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Authorization: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Authorization: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Authorization\nenum Access { case read, write }\\nfunc allowed(_ access: Access, isAdmin: Bool) -> Bool { access == .read || isAdmin }\\nprint(allowed(.write, isAdmin: false), allowed(.read, isAdmin: false))",
        "false true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Authorization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1778,
        "Secure Token Storage",
        "Secure Token Storage: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Secure Token Storage: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Secure Token Storage: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Secure Token Storage\nimport Security\\nlet key = kSecClassGenericPassword as String\\nprint(key)\\nprint(\"Secrets belong in Keychain\")",
        "kSecClass\\nSecrets belong in Keychain",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Secure Token Storage» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1779,
        "Keychain Security",
        "Keychain Security: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Keychain Security: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Keychain Security: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Keychain Security\nimport Security\\nlet key = kSecClassGenericPassword as String\\nprint(key)\\nprint(\"Secrets belong in Keychain\")",
        "kSecClass\\nSecrets belong in Keychain",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Keychain Security» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1780,
        "Data Protection",
        "Data Protection: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Data Protection: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Data Protection: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Data Protection\nimport Security\\nlet key = kSecClassGenericPassword as String\\nprint(key)\\nprint(\"Secrets belong in Keychain\")",
        "kSecClass\\nSecrets belong in Keychain",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Data Protection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1781,
        "Cryptography",
        "Cryptography: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Cryptography: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Cryptography: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Cryptography\nimport CryptoKit\\nlet digest = SHA256.hash(data: Data(\"swift\".utf8))\\nprint(digest.description.count > 0)",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Cryptography» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1782,
        "CryptoKit",
        "CryptoKit: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["CryptoKit: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "CryptoKit: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CryptoKit\nimport CryptoKit\\nlet digest = SHA256.hash(data: Data(\"swift\".utf8))\\nprint(digest.description.count > 0)",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «CryptoKit» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1783,
        "Hashing",
        "Hashing: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Hashing: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Hashing: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Hashing\nimport CryptoKit\\nlet hash = SHA256.hash(data: Data(\"password\".utf8))\\nprint(hash.description.hasPrefix(\"SHA256\"))",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Hashing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1784,
        "Digital Signatures",
        "Digital Signatures: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Digital Signatures: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Digital Signatures: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Digital Signatures\nimport CryptoKit\\nlet key = SymmetricKey(size: .bits256)\\nlet sealed = try AES.GCM.seal(Data(\"secret\".utf8), using: key)\\nprint(sealed.ciphertext.isEmpty == false)",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Digital Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1785,
        "Encryption",
        "Encryption: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Encryption: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Encryption: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Encryption\nimport CryptoKit\\nlet key = SymmetricKey(size: .bits256)\\nlet sealed = try AES.GCM.seal(Data(\"secret\".utf8), using: key)\\nprint(sealed.ciphertext.isEmpty == false)",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Encryption» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1786,
        "Secure Random Number Generation",
        "Secure Random Number Generation: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Secure Random Number Generation: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Secure Random Number Generation: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Secure Random Number Generation\nvar rng = SystemRandomNumberGenerator()\\nlet token = Int.random(in: 0...999_999, using: &rng)\\nprint((0...999_999).contains(token))",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Secure Random Number Generation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1787,
        "Dependency Security",
        "Dependency Security: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Dependency Security: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Dependency Security: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependency Security\nlet allowedLicenses = [\"MIT\", \"Apache-2.0\"]\\nlet license = \"MIT\"\\nprint(allowedLicenses.contains(license))",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Dependency Security» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1788,
        "Package Auditing",
        "Package Auditing: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Package Auditing: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Package Auditing: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Auditing\nlet allowedLicenses = [\"MIT\", \"Apache-2.0\"]\\nlet license = \"MIT\"\\nprint(allowedLicenses.contains(license))",
        "true",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Package Auditing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1789,
        "Privacy by Design",
        "Privacy by Design: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Privacy by Design: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Privacy by Design: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Privacy by Design\nlet permissions = [\"minimum necessary\"]\\nprint(permissions.count)",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Privacy by Design» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1790,
        "App Sandbox",
        "App Sandbox: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["App Sandbox: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "App Sandbox: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// App Sandbox\nlet permissions = [\"minimum necessary\"]\\nprint(permissions.count)",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «App Sandbox» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1791,
        "Entitlements",
        "Entitlements: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Entitlements: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Entitlements: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Entitlements\nlet permissions = [\"minimum necessary\"]\\nprint(permissions.count)",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Entitlements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1792,
        "Secure Error Handling",
        "Secure Error Handling: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Secure Error Handling: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Secure Error Handling: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Secure Error Handling\nenum AppError: Error { case invalidInput }\\nfunc message(for error: AppError) -> String {\\n    switch error {\\n    case .invalidInput: return \"Invalid input\"\\n    }\\n}\\nprint(message(for: .invalidInput))",
        "Invalid input",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Secure Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1793,
        "Swift Coding Guidelines",
        "Swift Coding Guidelines: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Swift Coding Guidelines: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Swift Coding Guidelines: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Coding Guidelines\nfunc greet(person name: String) -> String { \"Hello, \\\\(name)\" }\\nprint(greet(person: \"Ali\"))",
        "Hello, Ali",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Swift Coding Guidelines» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1794,
        "API Design Guidelines",
        "API Design Guidelines: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["API Design Guidelines: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "API Design Guidelines: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// API Design Guidelines\nfunc greet(person name: String) -> String { \"Hello, \\\\(name)\" }\\nprint(greet(person: \"Ali\"))",
        "Hello, Ali",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «API Design Guidelines» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1795,
        "Naming Guidelines",
        "Naming Guidelines: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Naming Guidelines: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Naming Guidelines: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Naming Guidelines\nfunc greet(person name: String) -> String { \"Hello, \\\\(name)\" }\\nprint(greet(person: \"Ali\"))",
        "Hello, Ali",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Naming Guidelines» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1796,
        "Code Readability",
        "Code Readability: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Code Readability: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Code Readability: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Code Readability\nfunc greet(person name: String) -> String { \"Hello, \\\\(name)\" }\\nprint(greet(person: \"Ali\"))",
        "Hello, Ali",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Code Readability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1797,
        "Code Reusability",
        "Code Reusability: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Code Reusability: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Code Reusability: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Code Reusability\nfunc greet(person name: String) -> String { \"Hello, \\\\(name)\" }\\nprint(greet(person: \"Ali\"))",
        "Hello, Ali",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Code Reusability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1798,
        "SOLID Principles",
        "SOLID Principles: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["SOLID Principles: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "SOLID Principles: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SOLID Principles\nprotocol Clock { func now() -> Int }\\nstruct SystemClock: Clock { func now() -> Int { 1 } }\\nstruct Service {\\n    let clock: Clock\\n    func timestamp() -> Int { clock.now() }\\n}\\nprint(Service(clock: SystemClock()).timestamp())",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «SOLID Principles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1799,
        "Design Patterns",
        "Design Patterns: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Design Patterns: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Design Patterns: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Design Patterns\nprotocol Clock { func now() -> Int }\\nstruct SystemClock: Clock { func now() -> Int { 1 } }\\nstruct Service {\\n    let clock: Clock\\n    func timestamp() -> Int { clock.now() }\\n}\\nprint(Service(clock: SystemClock()).timestamp())",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Design Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1800,
        "Clean Architecture",
        "Clean Architecture: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Clean Architecture: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Clean Architecture: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Clean Architecture\nprotocol Clock { func now() -> Int }\\nstruct SystemClock: Clock { func now() -> Int { 1 } }\\nstruct Service {\\n    let clock: Clock\\n    func timestamp() -> Int { clock.now() }\\n}\\nprint(Service(clock: SystemClock()).timestamp())",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Clean Architecture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1801,
        "Dependency Injection",
        "Dependency Injection: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Dependency Injection: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Dependency Injection: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependency Injection\nprotocol Clock { func now() -> Int }\\nstruct SystemClock: Clock { func now() -> Int { 1 } }\\nstruct Service {\\n    let clock: Clock\\n    func timestamp() -> Int { clock.now() }\\n}\\nprint(Service(clock: SystemClock()).timestamp())",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Dependency Injection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1802,
        "Dependency Inversion",
        "Dependency Inversion: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Dependency Inversion: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Dependency Inversion: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependency Inversion\nprotocol Clock { func now() -> Int }\\nstruct SystemClock: Clock { func now() -> Int { 1 } }\\nstruct Service {\\n    let clock: Clock\\n    func timestamp() -> Int { clock.now() }\\n}\\nprint(Service(clock: SystemClock()).timestamp())",
        "1",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Dependency Inversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1803,
        "Swift Best Practices",
        "Swift Best Practices: امنیت Swift بر ایمنی حافظه و نوع، اعتبارسنجی ورودی، شبکهٔ امن، ذخیره‌سازی محافظت‌شده، رمزنگاری و شیوه‌های طراحی امن استوار است.",
        ["Swift Best Practices: HTTPS/TLS و بررسی گواهی، احراز هویت/مجوزدهی، Keychain، CryptoKit و تولید اعداد تصادفی امن پایه‌های امنیت اپ‌اند.", "Swift Best Practices: مدیریت وابستگی و Audit پکیج، Privacy by Design، Sandbox و entitlement، مدیریت امن خطا و رعایت راهنماهای API و SOLID کد را قابل‌نگهداری می‌کنند.", "این درس بخشی از «47. Swift Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Best Practices\nlet best = [\"prefer let\", \"validate input\", \"handle errors explicitly\"]\\nprint(best.count)",
        "3",
        "هیچ راز یا توکنی را در کد یا لاگ قرار نده، ورودی نامعتبر را زود رد کن و خطاها را بدون افشای جزئیات حساس گزارش بده. (تمرین «Swift Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
