COURSE_LESSONS.push(
    {
        id: 'cpp-arrays',
        num: '19',
        title: 'C++ Arrays',
        group: 'C++ Arrays and Data Types',
        summary: 'آرایه مجموعه‌ای از عناصر هم‌نوع است که پشت سر هم در حافظه قرار می‌گیرند و با اندیس از ۰ تا n-1 قابل دسترسی هستند. اندازهٔ آرایهٔ خام در C++ ثابت است و C++ مرز آرایه را در زمان اجرا بررسی نمی‌کند. آرایه‌های چندبعدی مثل ماتریس با آرایهٔ آرایه‌ها پیاده‌سازی می‌شوند.',
        points: [
            'تعریف: int numbers[5] = {10, 20, 30, 40, 50}; یا بدون مقداردهی که عناصر به‌صورت پیش‌فرض صفر می‌شوند (فقط برای مقداردهی جزئی).',
            'حذف اندازه: int scores[] = {90, 85, 70}; اندازهٔ آرایه از تعداد مقدارها استنتاج می‌شود.',
            'اندازه: sizeof(arr) / sizeof(arr[0]) تعداد عناصر را در همان محدوده می‌دهد؛ آرایه به تابع که پاس داده شود به اشاره‌گر تبدیل می‌شود و اندازه‌اش از دست می‌رود.',
            'دسترسی و حلقه: arr[0] اولین عنصر است؛ با حلقهٔ for یا range-based for پیمایش کنید؛ دسترسی خارج از محدوده رفتار تعریف‌نشده و خطای خطرناکی است.',
            'آرایهٔ چندبعدی: int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}}; با matrix[row][col] دسترسی می‌شود.',
            'نمونهٔ واقعی: ذخیرهٔ نمرات کلاس، ماتریس نمرات و محاسبهٔ مجموع و میانگین.',
            'چالش کد: مجموع و میانگین عناصر آرایه و چاپ یک ماتریس ۲×۳ را انجام دهید.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'نکته'],
            rows: [
                ['تعریف', 'int a[3] = {1, 2, 3};', 'اندیس از ۰'],
                ['اندازه', 'sizeof(a) / sizeof(a[0])', 'در همان محدوده معتبر'],
                ['حذف اندازه', 'int b[] = {4, 5};', 'اندازه ۲ می‌شود'],
                ['دوبعدی', 'int m[2][3];', 'ماتریس مستطیلی'],
                ['خارج از محدوده', 'a[3] = 7;', 'رفتار تعریف‌نشده']
            ]
        },
        code: {
            caption: 'پیمایش آرایه، محاسبهٔ مجموع و چاپ ماتریس',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int numbers[5] = { 10, 20, 30, 40, 50 };
    const int size = sizeof(numbers) / sizeof(numbers[0]);

    int sum = 0;
    for (int i = 0; i < size; i++)
    {
        sum += numbers[i];
    }

    cout << "First: " << numbers[0] << ", Last: " << numbers[size - 1] << '\\n';
    cout << "Size: " << size << '\\n';

    int scores[] = { 90, 85, 70 };
    cout << "Scores: ";
    for (int score : scores)
    {
        cout << score << ' ';
    }
    cout << '\\n';

    int matrix[2][3] = { { 1, 2, 3 }, { 4, 5, 6 } };
    cout << "Matrix:" << '\\n';
    for (int row = 0; row < 2; row++)
    {
        for (int col = 0; col < 3; col++)
        {
            if (col > 0) cout << ' ';
            cout << matrix[row][col];
        }
        cout << '\\n';
    }

    cout << "Sum: " << sum << ", Average: " << static_cast<double>(sum) / size << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `First: 10, Last: 50
Size: 5
Scores: 90 85 70 
Matrix:
1 2 3
4 5 6
Sum: 150, Average: 30`
        },
        tip: 'آرایه‌های خام در C++ مرز را بررسی نمی‌کنند و دسترسی با اندیس نامعتبر می‌تواند حافظه را خراب کند. وقتی اندازهٔ آرایه پویا است یا به بررسی مرز نیاز دارید، از std::array برای اندازهٔ ثابت و std::vector برای اندازهٔ پویا استفاده کنید.'
    },
    {
        id: 'cpp-structures',
        num: '20',
        title: 'C++ Structures',
        group: 'C++ Arrays and Data Types',
        summary: 'ساختار (struct) نوعی دادهٔ ساخته‌شده از چند عضو با نام و نوع‌های مختلف است که اعضای آن به‌صورت پیش‌فرض عمومی‌اند. با struct می‌توان داده‌های مرتبط مثل اطلاعات یک دانش‌آموز یا مختصات یک نقطه را در یک واحد منطقی کنار هم نگه داشت. ساختارها پایهٔ کلاس‌ها و برنامه‌نویسی شیءگرا در C++ هستند.',
        points: [
            'تعریف: struct Point { int x; int y; }; نوع جدیدی به نام Point می‌سازد.',
            'ساخت شیء: Point p; p.x = 3; p.y = 4; یا مقداردهی یکجا با آکولاد در C++11: Point p = {3, 4};',
            'دسترسی: اعضا با نقطه (.) و از طریق اشاره‌گر با فلش (->) دسترسی می‌شوند.',
            'آرایه و تابع: می‌توان آرایه‌ای از ساختارها ساخت و ساختار را به تابع پاس داد؛ برای جلوگیری از کپی زیاد از const Point& استفاده کنید.',
            'ساختار تودرتو: اعضای یک struct می‌توانند نوع ساختار دیگر باشند؛ مثل Date داخل Student.',
            'حافظه: sizeof(struct) ممکن است به‌دلیل Padding از مجموع اعضا بیشتر باشد.',
            'چالش کد: ساخت Point و محاسبهٔ فاصله تا مبدأ و نگهداری لیست دانش‌آموزان.'
        ],
        table: {
            headers: ['کار', 'نحو', 'نکته'],
            rows: [
                ['تعریف', 'struct Point { int x; int y; };', 'نقطه‌ویرگول پایان'],
                ['ساخت', 'Point p = {3, 4};', 'مقداردهی اعضا به ترتیب'],
                ['دسترسی', 'p.x', 'با نقطه'],
                ['اشاره‌گر', 'ptr->x', 'معادل (*ptr).x'],
                ['آرایه', 'Student list[30];', 'آرایه‌ای از ساختارها']
            ]
        },
        code: {
            caption: 'تعریف ساختار، مقداردهی و آرایه‌ای از ساختارها',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <cmath>
using namespace std;

struct Point
{
    double x;
    double y;
};

struct Student
{
    string name;
    int age;
    double gpa;
};

int main()
{
    Point p = { 3.0, 4.0 };
    double distance = sqrt(p.x * p.x + p.y * p.y);

    Student student = { "Sara", 20, 18.5 };
    Student students[] = {
        { "Ali", 21, 17.0 },
        { "Reza", 22, 16.5 }
    };

    cout << "Point: (" << p.x << ", " << p.y << ")" << '\\n';
    cout << "Distance: " << distance << '\\n';
    cout << "Student: " << student.name << ", Age: " << student.age << ", GPA: " << student.gpa << '\\n';
    cout << "Class size: " << sizeof(students) / sizeof(students[0]) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Point: (3, 4)
Distance: 5
Student: Sara, Age: 20, GPA: 18.5
Class size: 2`
        },
        tip: 'برای داده‌های بزرگ یا تغییر دادن ساختار در تابع، آن را با ارجاع (Point&) پاس دهید و اگر تغییر لازم نیست const اضافه کنید. تفاوت اصلی struct و class در C++ فقط دسترسی پیش‌فرض اعضا است: در struct عمومی و در class خصوصی.'
    },
    {
        id: 'cpp-enums',
        num: '21',
        title: 'C++ Enums',
        group: 'C++ Arrays and Data Types',
        summary: 'نوع شمارشی (enum) مجموعه‌ای از ثابت‌های نام‌دار را تعریف می‌کند که خوانایی کد را بالا می‌برد. در enum سنتی، مقادیر از صفر شماره‌گذاری می‌شوند و می‌توان مقدار صریح تعیین کرد. C++11 نوع enum class را معرفی کرد که دامنه‌دار و ایمن‌تر است و تبدیل ضمنی به int ندارد.',
        points: [
            'enum سنتی: enum Color { RED, GREEN, BLUE }; مقادیر ۰، ۱ و ۲ می‌گیرند و در همان دامنه قابل استفاده‌اند.',
            'مقدار صریح: enum Status { Inactive = 0, Active = 5, Closed }; مقدار بعدی Closed برابر ۶ می‌شود.',
            'enum class: enum class Color { Red, Green, Blue }; دسترسی با Color::Red و عدم تبدیل خودکار به int.',
            'تبدیل به عدد: برای enum class از static_cast<int>(color) استفاده کنید؛ برای enum سنتی تبدیل ضمنی ممکن است.',
            'switch و مقایسه: enumها در switch و شرط‌ها عالی هستند و کامپایلر می‌تواند هشدار حالت جامانده بدهد.',
            'چندان مناسب ماسک بیتی: برای پرچم‌ها باید عملگرهای بیتی را جداگانه پیاده‌سازی کنید؛ C++ پرچم بیتی داخلی مثل زبان‌های دیگر ندارد.',
            'چالش کد: چراغ راهنمایی را با enum class پیاده کنید و پیام مناسب هر رنگ را چاپ نمایید.'
        ],
        table: {
            headers: ['نوع', 'نمونه', 'دسترسی', 'تبدیل به int'],
            rows: [
                ['enum سنتی', 'enum Color { RED, GREEN };', 'RED', 'ضمنی'],
                ['enum با مقدار', 'enum Status { Active = 5 };', 'Active', 'ضمنی'],
                ['enum class', 'enum class Color { Red, Green };', 'Color::Red', 'فقط static_cast'],
                ['مقدار پیش‌فرض', 'enum Day { Sat, Sun };', '0، 1', '—']
            ]
        },
        code: {
            caption: 'enum class و enum سنتی در عمل',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

enum class TrafficLight
{
    Red = 1,
    Yellow = 2,
    Green = 3
};

enum Status
{
    Inactive = 0,
    Active = 5,
    Closed
};

int main()
{
    TrafficLight light = TrafficLight::Green;

    cout << "Action: ";
    switch (light)
    {
        case TrafficLight::Red:
            cout << "Stop";
            break;
        case TrafficLight::Yellow:
            cout << "Wait";
            break;
        case TrafficLight::Green:
            cout << "Go";
            break;
    }
    cout << '\\n';

    cout << "Green code: " << static_cast<int>(light) << '\\n';
    cout << "Status codes: " << Inactive << ' ' << Active << ' ' << Closed << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Action: Go
Green code: 3
Status codes: 0 5 6`
        },
        tip: 'در کد مدرن C++ نوع enum class را ترجیح دهید تا نام‌ها با متغیرها و enumerateهای دیگر تداخل نکنند و تبدیل تصادفی به عدد رخ ندهد. برای چاپ نام enum می‌توانید از switch یا آرایهٔ رشته‌ها استفاده کنید، چون C++ به‌طور خودکار نام enum را چاپ نمی‌کند.'
    }
);
