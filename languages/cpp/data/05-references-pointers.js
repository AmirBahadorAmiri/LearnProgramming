COURSE_LESSONS.push(
    {
        id: 'cpp-references',
        num: '22',
        title: 'C++ References',
        group: 'C++ References and Pointers',
        summary: 'ارجاع (Reference) نام جایگزینی برای یک متغیر موجود است و آدرس حافظهٔ جداگانه‌ای ندارد. ارجاع باید هنگام تعریف مقداردهی شود، دیگر نمی‌تواند به متغیر دیگری اشاره کند و هر تغییری در آن روی متغیر اصلی اثر می‌گذارد. ارجاع‌ها در پارامترهای تابع و حلقه‌های range-based for بسیار پرکاربردند.',
        points: [
            'ساخت ارجاع: int& ref = x; پس از آن ref و x به یک محل حافظه اشاره می‌کنند.',
            'الزام مقداردهی: ارجاع باید همان لحظه تعریف به یک متغیر معتبر متصل شود و نمی‌تواند null باشد.',
            'عدم تغییر اتصال: int& ref = x; ref = y; مقدار y را در x می‌ریزد، نه اینکه ref را به y متصل کند.',
            'آدرس حافظه: &x و &ref یک آدرس را برمی‌گردانند؛ خود &ref آدرس متغیر اصلی است.',
            'کاربرد در تابع: void increment(int& value) می‌تواند مقدار متغیر فراخوان را تغییر دهد؛ برای ورودی بزرگ بدون تغییر از const int& استفاده کنید.',
            'ارجاع و اشاره‌گر: ارجاع نحو ساده‌تر دارد و نمی‌تواند null باشد یا جابه‌جا شود؛ اشاره‌گر انعطاف بیشتری دارد.'
        ],
        table: {
            headers: ['ویژگی', 'ارجاع (Reference)', 'اشاره‌گر (Pointer)'],
            rows: [
                ['نحو', 'int& r = x;', 'int* p = &x;'],
                ['مقداردهی', 'اجباری', 'می‌تواند nullptr باشد'],
                ['تغییر هدف', 'ممکن نیست', 'ممکن است'],
                ['دسترسی', 'مستقیم با نام', 'با *p'],
                ['کاربرد اصلی', 'پارامتر تابع', 'ساختار پویا و حافظه']
            ]
        },
        code: {
            caption: 'ساخت ارجاع، تغییر مقدار و پاس دادن به تابع',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

void increment(int& value)
{
    value++;
}

int main()
{
    int x = 10;
    int& ref = x;

    ref = 20;
    cout << "x: " << x << '\\n';
    cout << "ref: " << ref << '\\n';
    cout << boolalpha << "Same address: " << (&x == &ref) << '\\n';

    increment(x);
    cout << "After increment: " << x << '\\n';

    int y = 50;
    ref = y;
    cout << "x after ref = y: " << x << '\\n';
    cout << "y: " << y << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `x: 20
ref: 20
Same address: true
After increment: 21
x after ref = y: 50
y: 50`
        },
        tip: 'ارجاع را همیشه با متغیری که عمرش از آن بیشتر است مقداردهی کنید تا ارجاع به حافظهٔ معتبر باقی بماند. برای پاس دادن شیءهای سنگین به تابع، const T& بهترین انتخاب است؛ ارجاع غیرconst را فقط زمانی به کار ببرید که تابع واقعاً باید مقدار را تغییر دهد.'
    },
    {
        id: 'cpp-pointers',
        num: '23',
        title: 'C++ Pointers',
        group: 'C++ References and Pointers',
        summary: 'اشاره‌گر متغیری است که آدرس حافظهٔ متغیر دیگری را نگه می‌دارد. با عملگر & آدرس گرفته می‌شود، با * مقدار آدرس‌شونده خوانده یا تغییر می‌کند و مقدار null هیچ متغیری را نشان نمی‌دهد. اشاره‌گرها برای مدیریت حافظهٔ پویا، ساختارهای داده و پیاده‌سازی کارایی‌محور ضروری‌اند.',
        points: [
            'تعریف: int* ptr = &x; اشاره‌گر ptr آدرس x را نگه می‌دارد.',
            'آدرس‌گیری و dereference: &x آدرس x و *ptr مقدار متغیر مورد اشاره است.',
            'تغییر مقدار: *ptr = 30; مقدار x را تغییر می‌دهد؛ خود ptr را با ptr = &y می‌توان به y اشاره داد.',
            'اشاره‌گر تهی: int* p = nullptr; تا وقتی آدرس معتبری نگرفته نباید dereference شود.',
            'آرایه و اشاره‌گر: نام آرایه در بیشتر عبارات به اشاره‌گر اولین عنصر تبدیل می‌شود؛ *(p + i) معادل p[i] است.',
            'اشاره‌گر const: const int* p اجازهٔ تغییر مقدار را نمی‌دهد؛ int* const p اجازهٔ تغییر خود اشاره‌گر را نمی‌دهد.',
            'خطرها: اشاره‌گر مقداردهی‌نشده، اشاره‌گر معلق پس از delete و dereference nullptr از خطاهای جدی‌اند.'
        ],
        table: {
            headers: ['نحو', 'معنی', 'نکته'],
            rows: [
                ['int* p = &x;', 'p آدرس x را دارد', 'نوع اشاره‌گر int*'],
                ['*p', 'مقدار x', 'dereference'],
                ['*p = 25;', 'تغییر x', 'p باید معتبر باشد'],
                ['p = nullptr;', 'اشاره‌گر تهی', 'قبل از استفاده بررسی کنید'],
                ['p + 1', 'اشاره‌گر به عنصر بعدی', 'فقط داخل آرایه مجاز'],
                ['const int* p', 'مقدار قابل تغییر نیست', 'int* const p فرق دارد']
            ]
        },
        code: {
            caption: 'کار با اشاره‌گر، dereference و پیمایش آرایه',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int x = 10;
    int* ptr = &x;

    cout << "Value: " << *ptr << '\\n';
    *ptr = 25;
    cout << "x: " << x << '\\n';

    int arr[] = { 1, 2, 3 };
    int* p = arr;
    cout << "Array via pointer: " << *p << ' ' << *(p + 1) << ' ' << *(p + 2) << '\\n';

    int y = 40;
    ptr = &y;
    cout << "Now pointing to y: " << *ptr << '\\n';

    int* empty = nullptr;
    cout << boolalpha << "Is null: " << (empty == nullptr) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Value: 10
x: 25
Array via pointer: 1 2 3
Now pointing to y: 40
Is null: true`
        },
        tip: 'همیشه پیش از dereference کردن اشاره‌گر بررسی کنید که nullptr نباشد و به حافظهٔ معتبر اشاره کند. در C++ مدرن تا حد امکان از ارجاع‌ها و اشاره‌گرهای هوشمند استفاده کنید و اشاره‌گر خام را فقط برای تعامل با APIهای سطح پایین به کار ببرید.'
    },
    {
        id: 'cpp-memory-management',
        num: '24',
        title: 'C++ Memory Management',
        group: 'C++ References and Pointers',
        summary: 'در C++ برنامه‌نویس کنترل مستقیمی بر حافظه دارد: متغیرهای محلی روی پشته (Stack) و اشیای ساخته‌شده با new روی هرم (Heap) قرار می‌گیرند. حافظهٔ هرمی باید با delete یا delete[] آزاد شود وگرنه نشتی حافظه رخ می‌دهد. اشاره‌گرهای هوشمند مثل unique_ptr و shared_ptr با RAII مدیریت حافظه را خودکار می‌کنند.',
        points: [
            'پشته و هرم: متغیر محلی عمر خودکار دارد؛ حافظهٔ new تا زمان delete باقی می‌ماند.',
            'new و delete: int* p = new int(42); سپس delete p; و برای آرایه new int[5] و delete[] arr ضروری است.',
            'نشتی حافظه: فراموش‌کردن delete در حلقه‌ها یا مسیرهای خطا باعث مصرف پیوستهٔ حافظه می‌شود.',
            'اشاره‌گر معلق: بعد از delete نباید از اشاره‌گر استفاده کرد؛ آن را nullptr کنید.',
            'unique_ptr: مالکیت انحصاری دارد، از make_unique ساخته می‌شود و با خروج از دامنه حافظه را آزاد می‌کند.',
            'shared_ptr: مالکیت مشترک با شمارشگر دارد؛ weak_ptr برای شکستن چرخهٔ مالکیت استفاده می‌شود.',
            'قاعده: با اشاره‌گر هوشمند دیگر new/delete دستی نکنید؛ برای پروژه‌های مدرن RAII و smart pointerها استاندارد هستند.'
        ],
        table: {
            headers: ['ابزار', 'آزادسازی', 'اشتراک مالکیت'],
            rows: [
                ['int* + new/delete', 'دستی', 'خیر'],
                ['new[] / delete[]', 'دستی', 'خیر'],
                ['unique_ptr', 'خودکار', 'انحصاری'],
                ['shared_ptr', 'خودکار با شمارشگر', 'مشترک'],
                ['weak_ptr', 'ندارد', 'مشاهده‌گر']
            ]
        },
        code: {
            caption: 'مدیریت حافظه با new/delete و اشاره‌گرهای هوشمند',
            lang: 'cpp',
            source: `#include <iostream>
#include <memory>
using namespace std;

int main()
{
    int* p = new int(42);
    cout << "Raw: " << *p << '\\n';
    delete p;
    p = nullptr;

    int* arr = new int[3] { 1, 2, 3 };
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += arr[i];
    cout << "Dynamic array sum: " << sum << '\\n';
    delete[] arr;
    arr = nullptr;

    unique_ptr<int> uniqueValue = make_unique<int>(10);
    cout << "Unique: " << *uniqueValue << '\\n';

    shared_ptr<int> first = make_shared<int>(20);
    shared_ptr<int> second = first;
    cout << "Shared: " << *second << ", owners: " << first.use_count() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Raw: 42
Dynamic array sum: 6
Unique: 10
Shared: 20, owners: 2`
        },
        tip: 'هر new باید دقیقاً یک delete و هر new[] باید یک delete[] متناظر داشته باشد؛ ترکیب آن‌ها رفتار تعریف‌نشده است. در کد مدرن تا وقتی API خاصی اشاره‌گر خام نخواهد، از unique_ptr و shared_ptr استفاده کنید تا استثناها و خروج زودهنگام از تابع هم باعث نشتی نشوند.'
    }
);
