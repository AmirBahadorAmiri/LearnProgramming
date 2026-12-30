(function () {
    const add = swiftGroup("38. Swift Package Manager");

    add(1301,
        "Swift Package Manager",
        "Swift Package Manager: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Manager: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Manager: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Manager\nprint(\"SwiftPM manages build, dependencies and tests\")",
        "SwiftPM manages build, dependencies and tests",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Manager» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1302,
        "Swift Packages",
        "Swift Packages: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Packages: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Packages: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Packages\nprint(\"SwiftPM manages build, dependencies and tests\")",
        "SwiftPM manages build, dependencies and tests",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1303,
        "Package Structure",
        "Package Structure: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Structure: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Structure: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Structure\nlet manifest = \"// swift-tools-version: 6.0\\\\nimport PackageDescription\"\\nprint(manifest.contains(\"PackageDescription\"))",
        "true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Structure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1304,
        "Package.swift",
        "Package.swift: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package.swift: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package.swift: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package.swift\nlet manifest = \"// swift-tools-version: 6.0\\\\nimport PackageDescription\"\\nprint(manifest.contains(\"PackageDescription\"))",
        "true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package.swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1305,
        "Package Manifest",
        "Package Manifest: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Manifest: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Manifest: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Manifest\nlet manifest = \"// swift-tools-version: 6.0\\\\nimport PackageDescription\"\\nprint(manifest.contains(\"PackageDescription\"))",
        "true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Manifest» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1306,
        "Package Description",
        "Package Description: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Description: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Description: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Description\nlet manifest = \"// swift-tools-version: 6.0\\\\nimport PackageDescription\"\\nprint(manifest.contains(\"PackageDescription\"))",
        "true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Description» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1307,
        "Package Name",
        "Package Name: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Name: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Name: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Name\nlet manifest = \"// swift-tools-version: 6.0\\\\nimport PackageDescription\"\\nprint(manifest.contains(\"PackageDescription\"))",
        "true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Name» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1308,
        "Package Products",
        "Package Products: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Products: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Products: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Products\nlet targets = [\"executable\", \"library\", \"test\"]\\nprint(targets.joined(separator: \", \"))",
        "executable, library, test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Products» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1309,
        "Package Targets",
        "Package Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Targets\nlet targets = [\"executable\", \"library\", \"test\"]\\nprint(targets.joined(separator: \", \"))",
        "executable, library, test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1310,
        "Executable Targets",
        "Executable Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Executable Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Executable Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Executable Targets\nlet targets = [\"executable\", \"library\", \"test\"]\\nprint(targets.joined(separator: \", \"))",
        "executable, library, test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Executable Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1311,
        "Library Targets",
        "Library Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Library Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Library Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Library Targets\nlet targets = [\"executable\", \"library\", \"test\"]\\nprint(targets.joined(separator: \", \"))",
        "executable, library, test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Library Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1312,
        "Test Targets",
        "Test Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Test Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Test Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Targets\nlet kinds = [\"testTarget\", \"binaryTarget\", \"plugin\", \"systemLibrary\"]\\nprint(kinds.count)",
        "4",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Test Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1313,
        "Binary Targets",
        "Binary Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Binary Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Binary Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Binary Targets\nlet kinds = [\"testTarget\", \"binaryTarget\", \"plugin\", \"systemLibrary\"]\\nprint(kinds.count)",
        "4",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Binary Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1314,
        "Plugin Targets",
        "Plugin Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Plugin Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Plugin Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Plugin Targets\nlet kinds = [\"testTarget\", \"binaryTarget\", \"plugin\", \"systemLibrary\"]\\nprint(kinds.count)",
        "4",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Plugin Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1315,
        "System Library Targets",
        "System Library Targets: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["System Library Targets: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "System Library Targets: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// System Library Targets\nlet kinds = [\"testTarget\", \"binaryTarget\", \"plugin\", \"systemLibrary\"]\\nprint(kinds.count)",
        "4",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «System Library Targets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1316,
        "Package Dependencies",
        "Package Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Dependencies\nvar dependencies = [\"swift-argument-parser\", \"swift-log\"]\\ndependencies.append(\"swift-nio\")\\nprint(dependencies.count)",
        "3",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1317,
        "Adding Dependencies",
        "Adding Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Adding Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Adding Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Adding Dependencies\nvar dependencies = [\"swift-argument-parser\", \"swift-log\"]\\ndependencies.append(\"swift-nio\")\\nprint(dependencies.count)",
        "3",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Adding Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1318,
        "Removing Dependencies",
        "Removing Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Removing Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Removing Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Removing Dependencies\nvar dependencies = [\"swift-argument-parser\", \"swift-log\"]\\ndependencies.append(\"swift-nio\")\\nprint(dependencies.count)",
        "3",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Removing Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1319,
        "Updating Dependencies",
        "Updating Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Updating Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Updating Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Updating Dependencies\nvar dependencies = [\"swift-argument-parser\", \"swift-log\"]\\ndependencies.append(\"swift-nio\")\\nprint(dependencies.count)",
        "3",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Updating Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1320,
        "Dependency Resolution",
        "Dependency Resolution: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Dependency Resolution: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Dependency Resolution: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependency Resolution\nlet version = \"1.2.3\"\\nprint(version.split(separator: \".\").count, version.hasPrefix(\"1.\"))",
        "3 true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Dependency Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1321,
        "Package.resolved",
        "Package.resolved: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package.resolved: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package.resolved: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package.resolved\nlet version = \"1.2.3\"\\nprint(version.split(separator: \".\").count, version.hasPrefix(\"1.\"))",
        "3 true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package.resolved» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1322,
        "Semantic Versioning",
        "Semantic Versioning: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Semantic Versioning: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Semantic Versioning: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Semantic Versioning\nlet version = \"1.2.3\"\\nprint(version.split(separator: \".\").count, version.hasPrefix(\"1.\"))",
        "3 true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Semantic Versioning» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1323,
        "Version Requirements",
        "Version Requirements: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Version Requirements: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Version Requirements: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Version Requirements\nlet version = \"1.2.3\"\\nprint(version.split(separator: \".\").count, version.hasPrefix(\"1.\"))",
        "3 true",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Version Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1324,
        "Git Dependencies",
        "Git Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Git Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Git Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Git Dependencies\nlet deps = [\".package(url: \\\"https://example.com/lib.git\\\", from: \\\"1.0.0\\\")\", \".package(path: \\\"../Local\\\")\"]\\nprint(deps.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Git Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1325,
        "Local Dependencies",
        "Local Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Local Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Local Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Local Dependencies\nlet deps = [\".package(url: \\\"https://example.com/lib.git\\\", from: \\\"1.0.0\\\")\", \".package(path: \\\"../Local\\\")\"]\\nprint(deps.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Local Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1326,
        "Remote Dependencies",
        "Remote Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Remote Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Remote Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Remote Dependencies\nlet deps = [\".package(url: \\\"https://example.com/lib.git\\\", from: \\\"1.0.0\\\")\", \".package(path: \\\"../Local\\\")\"]\\nprint(deps.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Remote Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1327,
        "Package Registries",
        "Package Registries: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Registries: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Registries: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Registries\nprint(\"Registries and collections discover versioned packages\")",
        "Registries and collections discover versioned packages",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Registries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1328,
        "Package Collections",
        "Package Collections: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Collections: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Collections: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Collections\nprint(\"Registries and collections discover versioned packages\")",
        "Registries and collections discover versioned packages",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Collections» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1329,
        "Package Plugins",
        "Package Plugins: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Plugins: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Plugins: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Plugins\nlet pluginKinds = [\"build tool\", \"command\"]\\nprint(pluginKinds.joined(separator: \" & \"))",
        "build tool & command",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Plugins» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1330,
        "Build Tool Plugins",
        "Build Tool Plugins: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Build Tool Plugins: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Build Tool Plugins: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Build Tool Plugins\nlet pluginKinds = [\"build tool\", \"command\"]\\nprint(pluginKinds.joined(separator: \" & \"))",
        "build tool & command",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Build Tool Plugins» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1331,
        "Command Plugins",
        "Command Plugins: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Command Plugins: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Command Plugins: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Command Plugins\nlet pluginKinds = [\"build tool\", \"command\"]\\nprint(pluginKinds.joined(separator: \" & \"))",
        "build tool & command",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Command Plugins» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1332,
        "Swift Build",
        "Swift Build: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Build: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Build: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Build\nlet commands = [\"swift build\", \"swift run\", \"swift test\"]\\nprint(commands.joined(separator: \" | \"))",
        "swift build | swift run | swift test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Build» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1333,
        "Swift Run",
        "Swift Run: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Run: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Run: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Run\nlet commands = [\"swift build\", \"swift run\", \"swift test\"]\\nprint(commands.joined(separator: \" | \"))",
        "swift build | swift run | swift test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Run» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1334,
        "Swift Test",
        "Swift Test: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Test: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Test: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Test\nlet commands = [\"swift build\", \"swift run\", \"swift test\"]\\nprint(commands.joined(separator: \" | \"))",
        "swift build | swift run | swift test",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Test» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1335,
        "Swift Package Update",
        "Swift Package Update: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Update: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Update: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Update\nlet commands = [\"update\", \"resolve\", \"clean\", \"reset\"]\\nprint(commands.map { \"swift package \" + $0 })",
        "[\"swift package update\", \"swift package resolve\", \"swift package clean\", \"swift package reset\"]",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Update» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1336,
        "Swift Package Resolve",
        "Swift Package Resolve: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Resolve: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Resolve: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Resolve\nlet commands = [\"update\", \"resolve\", \"clean\", \"reset\"]\\nprint(commands.map { \"swift package \" + $0 })",
        "[\"swift package update\", \"swift package resolve\", \"swift package clean\", \"swift package reset\"]",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Resolve» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1337,
        "Swift Package Clean",
        "Swift Package Clean: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Clean: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Clean: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Clean\nlet commands = [\"update\", \"resolve\", \"clean\", \"reset\"]\\nprint(commands.map { \"swift package \" + $0 })",
        "[\"swift package update\", \"swift package resolve\", \"swift package clean\", \"swift package reset\"]",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Clean» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1338,
        "Swift Package Reset",
        "Swift Package Reset: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Reset: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Reset: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Reset\nlet commands = [\"update\", \"resolve\", \"clean\", \"reset\"]\\nprint(commands.map { \"swift package \" + $0 })",
        "[\"swift package update\", \"swift package resolve\", \"swift package clean\", \"swift package reset\"]",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Reset» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1339,
        "Swift Package Describe",
        "Swift Package Describe: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Describe: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Describe: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Describe\nprint(\"swift package describe prints targets, products and dependencies\")",
        "swift package describe prints targets, products and dependencies",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Describe» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1340,
        "Swift Package Dump Package",
        "Swift Package Dump Package: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Dump Package: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Dump Package: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Dump Package\nprint(\"swift package describe prints targets, products and dependencies\")",
        "swift package describe prints targets, products and dependencies",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Dump Package» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1341,
        "Swift Package Archive Source",
        "Swift Package Archive Source: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Archive Source: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Archive Source: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Archive Source\nprint(\"swift package describe prints targets, products and dependencies\")",
        "swift package describe prints targets, products and dependencies",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Archive Source» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1342,
        "Swift Package Init",
        "Swift Package Init: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Init: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Init: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Init\nlet steps = [\"swift package init --type executable\", \"generate-xcodeproj (legacy)\"]\\nprint(steps.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Init» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1343,
        "Swift Package Generate Xcodeproj",
        "Swift Package Generate Xcodeproj: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Swift Package Generate Xcodeproj: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Swift Package Generate Xcodeproj: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Generate Xcodeproj\nlet steps = [\"swift package init --type executable\", \"generate-xcodeproj (legacy)\"]\\nprint(steps.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Swift Package Generate Xcodeproj» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1344,
        "Package Resources",
        "Package Resources: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Resources: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Resources: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Resources\nprint(\"Bundle.module accesses package resources\")",
        "Bundle.module accesses package resources",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Resources» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1345,
        "Resource Bundles",
        "Resource Bundles: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Resource Bundles: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Resource Bundles: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Resource Bundles\nprint(\"Bundle.module accesses package resources\")",
        "Bundle.module accesses package resources",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Resource Bundles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1346,
        "Conditional Dependencies",
        "Conditional Dependencies: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Conditional Dependencies: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Conditional Dependencies: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Dependencies\nlet platforms = [\".macOS(.v13)\", \".iOS(.v16)\"]\\nprint(platforms.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Conditional Dependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1347,
        "Platform Requirements",
        "Platform Requirements: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Platform Requirements: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Platform Requirements: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Platform Requirements\nlet platforms = [\".macOS(.v13)\", \".iOS(.v16)\"]\\nprint(platforms.count)",
        "2",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Platform Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1348,
        "Package Publishing",
        "Package Publishing: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Publishing: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Publishing: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Publishing\nprint(\"Publish versioned releases with a clear public API\")",
        "Publish versioned releases with a clear public API",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Publishing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1349,
        "Package Best Practices",
        "Package Best Practices: Swift Package Manager ابزار رسمی ساخت، مدیریت وابستگی، تست و توزیع کد Swift در قالب پکیج است.",
        ["Package Best Practices: Package.swift manifest پکیج را با نام، محصولات، هدف‌ها، وابستگی‌ها و پلتفرم‌ها توصیف می‌کند.", "Package Best Practices: SPM از targetهای executable، library، test، binary، plugin و system-library، نسخه‌بندی معنایی، Package.resolved و رجیستری‌ها پشتیبانی می‌کند.", "این درس بخشی از «38. Swift Package Manager» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Best Practices\nprint(\"Publish versioned releases with a clear public API\")",
        "Publish versioned releases with a clear public API",
        "وابستگی‌ها را محدود و نسخه‌بندی‌شده نگه دار و محصولات public مشخصی برای مصرف‌کنندگان پکیج تعریف کن. (تمرین «Package Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
