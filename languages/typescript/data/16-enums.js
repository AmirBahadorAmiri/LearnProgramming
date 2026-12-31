(function () {
    const add = typescriptGroup("16. Enums");

    add(289,
        "Introduction to Enums",
        "Introduction to Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Introduction to Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Introduction to Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Enums\nenum Direction { Up, Down, Left, Right }\nconsole.log(Direction.Up, Direction.Right);",
        "0 3",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Introduction to Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(290,
        "Numeric Enums",
        "Numeric Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Numeric Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Numeric Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Enums\nenum Direction { Up, Down, Left, Right }\nconsole.log(Direction.Up, Direction.Right);",
        "0 3",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Numeric Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(291,
        "String Enums",
        "String Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["String Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "String Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Enums\nenum Status { Active = \"ACTIVE\", Inactive = \"INACTIVE\" }\nconsole.log(Status.Active);",
        "ACTIVE",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «String Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(292,
        "Heterogeneous Enums",
        "Heterogeneous Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Heterogeneous Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Heterogeneous Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Heterogeneous Enums\nenum Answer { No = 0, Yes = \"YES\" }\nconsole.log(Answer.No, Answer.Yes);",
        "0 YES",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Heterogeneous Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(293,
        "Enum Members",
        "Enum Members: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Enum Members: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Enum Members: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Members\nenum Size { Small = 1, Medium, Large }\nconsole.log(Size.Small, Size.Medium, Size.Large);",
        "1 2 3",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Enum Members» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(294,
        "Enum Initialization",
        "Enum Initialization: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Enum Initialization: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Enum Initialization: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Initialization\nenum Size { Small = 1, Medium, Large }\nconsole.log(Size.Small, Size.Medium, Size.Large);",
        "1 2 3",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Enum Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(295,
        "Constant Enums",
        "Constant Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Constant Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Constant Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Constant Enums\nconst enum Color { Red, Green }\nconsole.log(Color.Green);",
        "1",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Constant Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(296,
        "Ambient Enums",
        "Ambient Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Ambient Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Ambient Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Ambient Enums\ndeclare enum Mode { On, Off }\nconsole.log(\"Ambient enum describes an external enum\");",
        "Ambient enum describes an external enum",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Ambient Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(297,
        "Computed and Constant Members",
        "Computed and Constant Members: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Computed and Constant Members: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Computed and Constant Members: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Computed and Constant Members\nenum Flags { None = 0, Read = 1, Write = 2, ReadWrite = Read | Write }\nconsole.log(Flags.ReadWrite);",
        "3",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Computed and Constant Members» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(298,
        "Reverse Mapping",
        "Reverse Mapping: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Reverse Mapping: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Reverse Mapping: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reverse Mapping\nenum Color { Red, Green }\nconsole.log(Color[0], Color.Red);",
        "Red 0",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Reverse Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(299,
        "Enum Member Types",
        "Enum Member Types: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Enum Member Types: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Enum Member Types: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Member Types\nenum Role { Admin = \"admin\", User = \"user\" }\nconst role: Role.Admin = Role.Admin;\nconsole.log(role);",
        "admin",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Enum Member Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(300,
        "Union Enums",
        "Union Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Union Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Union Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Enums\nenum Role { Admin = \"admin\", User = \"user\" }\nconst role: Role.Admin = Role.Admin;\nconsole.log(role);",
        "admin",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Union Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(301,
        "Enums at Runtime",
        "Enums at Runtime: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Enums at Runtime: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Enums at Runtime: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enums at Runtime\nenum Level { Low, High }\nconsole.log(typeof Level, Level.High);",
        "object 1",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Enums at Runtime» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(302,
        "Enums vs Union Types",
        "Enums vs Union Types: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Enums vs Union Types: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Enums vs Union Types: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enums vs Union Types\ntype Status = \"active\" | \"inactive\";\nconst status: Status = \"active\";\nconsole.log(status);",
        "active",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Enums vs Union Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(303,
        "Alternatives to Enums",
        "Alternatives to Enums: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Alternatives to Enums: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Alternatives to Enums: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Alternatives to Enums\ntype Status = \"active\" | \"inactive\";\nconst status: Status = \"active\";\nconsole.log(status);",
        "active",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Alternatives to Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(304,
        "Enum Best Practices",
        "Enum Best Practices: Enumها مجموعه‌ای از ثابت‌های نام‌دار هستند که کد را خوانا می‌کنند، هرچند در TypeScript گاهی union type جایگزین بهتری است.",
        ["Enum Best Practices: enumهای عددی مقدار خودکار می‌گیرند و reverse mapping دارند؛ enumهای رشته‌ای مقدار صریح متنی می‌گیرند و enumهای heterogeneous هر دو را ترکیب می‌کنند.", "Enum Best Practices: enumهای const در زمان کامپایل حذف می‌شوند، ambient enumها فقط توصیف نوع‌اند و union enumها مجموعهٔ محدودی از اعضا را می‌سازند.", "این درس بخشی از «16. Enums» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Best Practices\nconst Roles = { Admin: \"admin\", User: \"user\" } as const;\ntype Role = typeof Roles[keyof typeof Roles];\nconst role: Role = Roles.Admin;\nconsole.log(role);",
        "admin",
        "اگر به رفتار runtime یا reverse mapping نیاز نداری، union of literal types را جای enum در نظر بگیر. (تمرین «Enum Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
