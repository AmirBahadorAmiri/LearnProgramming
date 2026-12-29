COURSE_LESSONS.push(
    {
        id: 'cpp-files',
        num: '44',
        title: 'C++ Files',
        group: 'C++ Files and Date',
        summary: 'کتابخانهٔ <fstream> در C++ برای خواندن و نوشتن فایل‌ها کلاس‌های ifstream، ofstream و fstream را فراهم می‌کند. فایل‌ها با عملگرهای << و >> یا getline خوانده و نوشته می‌شوند و با بستن شیء یا خروج از دامنه بسته می‌شوند. همیشه باز شدن فایل را بررسی کنید و حالت‌های append و binary را بشناسید.',
        points: [
            'کلاس‌ها: ofstream برای نوشتن، ifstream برای خواندن و fstream برای هر دو حالت.',
            'باز کردن و بررسی: ofstream out("data.txt"); if (!out) { ... } یا out.is_open() برای اطمینان از موفقیت.',
            'نوشتن: out << "Hello" << \'\\n\'; و سپس out.close(); یا خروج شیء از دامنه.',
            'خواندن: getline(in, line) برای خط به خط و in >> word برای خواندن کلمه به کلمه تا رسیدن به EOF.',
            'حالت‌ها: ios::app برای افزودن به انتهای فایل، ios::binary برای فایل دودویی و ترکیب حالت‌ها با |.',
            'فایل دودویی: با write و read روی بافر بایت‌ها؛ برای دادهٔ ساختاریافته یا تصاویر استفاده می‌شود.'
        ],
        table: {
            headers: ['کلاس / حالت', 'کاربرد', 'نمونه'],
            rows: [
                ['ofstream', 'نوشتن فایل', 'ofstream out("a.txt");'],
                ['ifstream', 'خواندن فایل', 'ifstream in("a.txt");'],
                ['fstream', 'خواندن و نوشتن', 'fstream file("a.txt", ios::in | ios::out);'],
                ['ios::app', 'افزودن به انتها', 'ofstream out("a.txt", ios::app);'],
                ['ios::binary', 'حالت دودویی', 'ofstream out("a.bin", ios::binary);'],
                ['getline', 'خواندن یک خط', 'getline(in, line)'],
                ['eof / fail', 'بررسی خطا', 'if (in.fail()) ...']
            ]
        },
        code: {
            caption: 'نوشتن و خواندن یک فایل متنی',
            lang: 'cpp',
            source: `#include <iostream>
#include <fstream>
#include <string>
#include <cstdio>
using namespace std;

int main()
{
    ofstream out("example.txt");
    if (!out)
    {
        cout << "Cannot open file for writing." << '\\n';
        return 1;
    }

    out << "Line one" << '\\n';
    out << "Line two" << '\\n';
    out.close();

    ifstream in("example.txt");
    if (!in)
    {
        cout << "Cannot open file for reading." << '\\n';
        return 1;
    }

    string line;
    int lines = 0;
    while (getline(in, line))
    {
        lines++;
        cout << "Read: " << line << '\\n';
    }
    in.close();

    cout << "Lines: " << lines << '\\n';
    remove("example.txt");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Read: Line one
Read: Line two
Lines: 2`
        },
        tip: 'فایل را همیشه بعد از باز کردن بررسی کنید و از تلاش برای خواندن از فایل بازنشده بپرهیزید. با fstream و بستن خودکار در مخرب شیء (RAII) می‌توانید مطمئن شوید فایل حتی در مسیرهای خطا بسته می‌شود؛ در برنامه‌های واقعی مسیر نوشتن را در پوشهٔ مناسب برنامه قرار دهید نه پوشهٔ جاری تصادفی.'
    },
    {
        id: 'cpp-date',
        num: '45',
        title: 'C++ Date',
        group: 'C++ Files and Date',
        summary: 'C++ برای کار با تاریخ و زمان دو ابزار اصلی دارد: کتابخانهٔ C در <ctime> با time_t و struct tm و کتابخانهٔ مدرن <chrono> در C++11 برای اندازه‌گیری زمان و مدت‌ها. در <ctime> توابعی مثل time، localtime، mktime، strftime و difftime وجود دارد. C++20 تقویم‌های type-safe مثل year_month_day را به <chrono> اضافه کرد.',
        points: [
            'time: time(nullptr) تعداد ثانیه‌های سپری‌شده از مبدأ یونیکس را برمی‌گرداند.',
            'struct tm: اجزای تاریخ را نگه می‌دارد؛ tm_year از ۱۹۰۰ کم شده، tm_mon از ۰ تا ۱۱ و tm_mday از ۱ تا ۳۱ است.',
            'localtime و gmtime: time_t را به tm تبدیل می‌کنند؛ localtime بر اساس منطقهٔ زمانی محلی و gmtime بر اساس UTC است.',
            'mktime و strftime: mktime اجزای tm را به time_t برمی‌گرداند و strftime تاریخ را با قالب دلخواه قالب‌بندی می‌کند.',
            'difftime و clock: difftime اختلاف دو time_t را بر حسب ثانیه و clock زمان پردازنده را برمی‌گرداند.',
            'chrono: steady_clock، system_clock، duration و duration_cast برای اندازه‌گیری و محاسبهٔ مدت‌ها با ایمنی نوع.',
            'نکتهٔ C++20: year_month_day و weekday تقویم مدرن را بدون محاسبات دستی tm فراهم می‌کنند.'
        ],
        table: {
            headers: ['ابزار', 'هدر', 'کار'],
            rows: [
                ['time_t / time', '<ctime>', 'زمان فعلی'],
                ['struct tm', '<ctime>', 'اجزای تاریخ و زمان'],
                ['localtime / gmtime', '<ctime>', 'تبدیل به اجزای محلی یا UTC'],
                ['mktime', '<ctime>', 'تبدیل tm به time_t'],
                ['strftime', '<ctime>', 'قالب‌بندی تاریخ'],
                ['difftime', '<ctime>', 'اختلاف دو زمان'],
                ['duration / steady_clock', '<chrono>', 'اندازه‌گیری زمان'],
                ['year_month_day', '<chrono> (C++20)', 'تاریخ تقویمی مدرن']
            ]
        },
        code: {
            caption: 'قالب‌بندی تاریخ با <ctime> و کار با duration در <chrono>',
            lang: 'cpp',
            source: `#include <iostream>
#include <ctime>
#include <chrono>
using namespace std;

int main()
{
    tm date = {};
    date.tm_year = 2024 - 1900;
    date.tm_mon = 2;
    date.tm_mday = 15;
    date.tm_hour = 10;
    date.tm_min = 30;
    date.tm_sec = 0;
    date.tm_isdst = -1;

    time_t timestamp = mktime(&date);

    char buffer[80];
    strftime(buffer, sizeof(buffer), "%Y-%m-%d %H:%M", &date);
    cout << "Formatted: " << buffer << '\\n';

    tm next = date;
    next.tm_mday = 16;
    time_t nextTimestamp = mktime(&next);
    cout << boolalpha << "End after start: " << (difftime(nextTimestamp, timestamp) > 0) << '\\n';

    chrono::seconds duration(3661);
    cout << "Duration seconds: " << duration.count() << '\\n';
    cout << "Duration minutes: " << chrono::duration_cast<chrono::minutes>(duration).count() << '\\n';
    cout << "Duration hours: " << chrono::duration_cast<chrono::hours>(duration).count() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Formatted: 2024-03-15 10:30
End after start: true
Duration seconds: 3661
Duration minutes: 61
Duration hours: 1`
        },
        tip: 'کتابخانهٔ <ctime> برای تاریخ‌های محلی و قالب‌بندی ساده مناسب است اما localtime و gmtime به بافر استاتیک برمی‌گردانند و thread-safe نیستند؛ در برنامه‌های چندنخی از نسخه‌های امن مثل localtime_s یا localtime_r استفاده کنید. برای منطق کسب‌وکار و مقایسهٔ تاریخ‌ها در C++20، chrono::year_month_day و durationهای نوع‌دار انتخاب بهتری هستند.'
    }
);
