(function () {
    const add = cGroup("30. Date and Time: time.h");

    add(625,
        "Introduction to time.h",
        "در این درس «Introduction to time.h» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["Introduction to time.h: time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "Introduction to time.h: توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    printf(\"time.h provides calendar and clock facilities.\\n\");\n    return 0;\n}",
        "time.h provides calendar and clock facilities.",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(626,
        "time_t",
        "در این درس «time_t» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["time_t: time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "time_t: توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    printf(\"time_t size: %zu\\n\", sizeof(time_t));\n    return 0;\n}",
        "time_t size: 8",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(627,
        "clock_t",
        "در این درس «clock_t» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["clock_t: time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "clock_t: توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    printf(\"clock_t size: %zu\\n\", sizeof(clock_t));\n    return 0;\n}",
        "clock_t size: 4",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(628,
        "struct tm",
        "در این درس «struct tm» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["struct tm: time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "struct tm: توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    struct tm when = {0};\n    when.tm_year = 125;\n    when.tm_mon = 0;\n    when.tm_mday = 1;\n    printf(\"tm fields year=%d mon=%d mday=%d\\n\", when.tm_year, when.tm_mon, when.tm_mday);\n    return 0;\n}",
        "tm fields year=125 mon=0 mday=1",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(629,
        "time()",
        "در این درس «time()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["time(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "time(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    time_t now = time(NULL);\n    printf(\"time returned: %s\\n\", now != (time_t)-1 ? \"valid\" : \"error\");\n    return 0;\n}",
        "time returned: valid",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(630,
        "clock()",
        "در این درس «clock()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["clock(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "clock(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    clock_t start = clock();\n    volatile int sum = 0;\n    for (int i = 0; i < 1000; i++) sum += i;\n    clock_t end = clock();\n    printf(\"clock span positive: %d\\n\", end >= start);\n    return 0;\n}",
        "clock span positive: 1",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(631,
        "difftime()",
        "در این درس «difftime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["difftime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "difftime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    time_t a = 100, b = 250;\n    printf(\"difftime: %.1f\\n\", difftime(b, a));\n    return 0;\n}",
        "difftime: 150.0",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(632,
        "mktime()",
        "در این درس «mktime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["mktime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "mktime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    struct tm t = {0};\n    t.tm_year = 124;\n    t.tm_mon = 11;\n    t.tm_mday = 31;\n    t.tm_hour = 12;\n    time_t stamp = mktime(&t);\n    printf(\"mktime valid: %d\\n\", stamp != (time_t)-1);\n    return 0;\n}",
        "mktime valid: 1",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(633,
        "localtime()",
        "در این درس «localtime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["localtime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "localtime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    time_t stamp = 0;\n    struct tm *local = localtime(&stamp);\n    printf(\"localtime returned: %s\\n\", local ? \"non-null\" : \"null\");\n    return 0;\n}",
        "localtime returned: non-null",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(634,
        "gmtime()",
        "در این درس «gmtime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["gmtime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "gmtime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    time_t stamp = 0;\n    struct tm *utc = gmtime(&stamp);\n    printf(\"gmtime year: %d\\n\", utc ? utc->tm_year : -1);\n    return 0;\n}",
        "gmtime year: 70",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(635,
        "ctime()",
        "در این درس «ctime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["ctime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "ctime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    time_t stamp = 0;\n    printf(\"ctime: %s\", ctime(&stamp));\n    return 0;\n}",
        "ctime: Thu Jan  1 00:00:00 1970\n",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(636,
        "asctime()",
        "در این درس «asctime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["asctime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "asctime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    struct tm t = {0};\n    t.tm_year = 70;\n    t.tm_mday = 1;\n    printf(\"asctime: %s\", asctime(&t));\n    return 0;\n}",
        "asctime: Thu Jan  1 00:00:00 1970\n",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(637,
        "strftime()",
        "در این درس «strftime()» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["strftime(): time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "strftime(): توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n#include <time.h>\n\nint main(void)\n{\n    struct tm t = {0};\n    t.tm_year = 125;\n    t.tm_mon = 2;\n    t.tm_mday = 15;\n    t.tm_hour = 14;\n    t.tm_min = 30;\n    char buffer[64];\n    strftime(buffer, sizeof buffer, \"%Y-%m-%d %H:%M\", &t);\n    printf(\"formatted: %s\\n\", buffer);\n    return 0;\n}",
        "formatted: 2025-03-15 14:30",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

    add(638,
        "Time Zones and Locale Considerations",
        "در این درس «Time Zones and Locale Considerations» را بررسی می‌کنیم؛ این درس کتابخانهٔ time.h، نوع‌های زمان و تبدیل و قالب‌بندی زمان را معرفی می‌کند.",
        ["Time Zones and Locale Considerations: time_t زمان تقویمی، clock_t زمان پردازش و struct tm اجزای تاریخ و ساعت را نگه می‌دارد.", "Time Zones and Locale Considerations: توابع time، localtime، gmtime، mktime و strftime زمان را می‌خوانند، تبدیل و قالب‌بندی می‌کنند.", "کاربرد عملی: می‌توانید زمان فعلی را بگیرید، مدت اجرای برنامه را اندازه‌گیری کنید و تاریخ را با strftime چاپ نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *zones[2] = {\"UTC\", \"local time\"};\n    printf(\"time zones handled by time.h: %s and %s\\n\", zones[0], zones[1]);\n    return 0;\n}",
        "time zones handled by time.h: UTC and local time",
        "localtime و gmtime اشاره‌گری به بافر ایستای مشترک برمی‌گردانند؛ در برنامهٔ چندریسمانی از نسخه‌های reentrant استفاده کنید.",
        "c");

})();
