COURSE_LESSONS.push(
    {
        id: 'cpp-data-structures-stl',
        num: '54',
        title: 'C++ Data Structures & STL',
        group: 'C++ Data Structures and STL',
        summary: 'کتابخانهٔ قالب‌های استاندارد C++ (STL) مجموعه‌ای آماده از ساختارهای داده و الگوریتم‌ها را فراهم می‌کند. ظرف‌ها (Containers) به دسته‌های ترتیبی، انجمنی و بی‌ترتیب تقسیم می‌شوند و آداپتورهایی مثل stack و queue رفتار خاصی را روی ظرف پایه می‌سازند. الگوریتم‌ها با تکیه بر تکرارکننده‌ها (Iterators) مستقل از نوع ظرف کار می‌کنند.',
        points: [
            'ظرف‌های ترتیبی: vector (آرایهٔ پویا)، deque (صف دوطرفه)، list (لیست پیوندی دوطرفه) و forward_list.',
            'ظرف‌های انجمنی مرتب: set، multiset، map و multimap که بر اساس درخت متوازن ذخیره می‌شوند و ترتیب کلیدها را حفظ می‌کنند؛ عملیات اصلی O(log n) است.',
            'ظرف‌های بی‌ترتیب: unordered_set و unordered_map که با جدول درهم‌سازی کار می‌کنند و میانگین دسترسی O(1) دارند اما ترتیب ندارند.',
            'آداپتورها: stack (LIFO)، queue (FIFO) و priority_queue که ظرف پایه را محدود می‌کنند.',
            'تکرارکننده‌ها: واسط مشترک پیمایش ظرف‌ها؛ begin() به اولین عنصر و end() به یکی بعد از آخرین عنصر اشاره دارد.',
            'الگوریتم‌ها: sort، find، count، reverse، accumulate، transform و ... در <algorithm> و <numeric>.',
            'انتخاب ظرف: بر اساس نیاز به ترتیب، سرعت دسترسی تصادفی، درج/حذف در ابتدا و انتها و یکتا بودن کلیدها تصمیم بگیرید.'
        ],
        table: {
            headers: ['ظرف', 'دسترسی تصادفی', 'ترتیب', 'یکتا بودن', 'کاربرد معمول'],
            rows: [
                ['vector', 'بله O(1)', 'ترتیب درج', 'خیر', 'آرایهٔ پویا و پرکاربردترین'],
                ['deque', 'بله O(1)', 'ترتیب درج', 'خیر', 'درج/حذف در دو سر'],
                ['list', 'خیر', 'ترتیب درج', 'خیر', 'درج/حذف مکرر در وسط'],
                ['stack', 'فقط top', 'LIFO', 'خیر', 'بازگشت، undo، پرانتزها'],
                ['queue', 'فقط front/back', 'FIFO', 'خیر', 'صف کار و پردازش نوبتی'],
                ['set', 'خیر', 'مرتب', 'بله', 'مجموعهٔ یکتا و مرتب'],
                ['map', 'خیر', 'بر اساس کلید', 'کلید یکتا', 'جستجوی کلید-مقدار'],
                ['unordered_map', 'میانگین O(1)', 'نامشخص', 'کلید یکتا', 'جدول درهم‌سازی سریع'],
                ['unordered_set', 'میانگین O(1)', 'نامشخص', 'بله', 'بررسی عضویت سریع']
            ]
        },
        code: {
            caption: 'نمای کلی vector، set، map و الگوریتم sort',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <set>
#include <map>
#include <algorithm>
#include <string>
using namespace std;

int main()
{
    vector<int> numbers = { 5, 2, 8, 2, 1 };
    sort(numbers.begin(), numbers.end());

    cout << "Sorted vector: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';

    set<int> uniqueNumbers(numbers.begin(), numbers.end());
    cout << "Set size: " << uniqueNumbers.size() << '\\n';

    map<string, int> ages;
    ages["Ali"] = 25;
    ages["Sara"] = 21;
    ages["Reza"] = 30;

    cout << "Map entries:" << '\\n';
    for (const auto& entry : ages)
    {
        cout << "  " << entry.first << ": " << entry.second << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sorted vector: 1 2 2 5 8 
Set size: 4
Map entries:
  Ali: 25
  Reza: 30
  Sara: 21`
        },
        tip: 'برای بیشتر کارها vector انتخاب پیش‌فرض است؛ فقط وقتی نیاز مشخصی مثل جستجوی کلید یا حذف مکرر از وسط دارید به ظرف دیگری بروید. ظرف مناسب را بر اساس پیچیدگی عملیات و الگوی دسترسی انتخاب کنید نه حدس و عادت.'
    },
    {
        id: 'cpp-vectors',
        num: '55',
        title: 'C++ Vectors',
        group: 'C++ Data Structures and STL',
        summary: 'std::vector آرایه‌ای پویا با اندازهٔ قابل تغییر و ذخیره‌سازی پیوسته در حافظه است. عناصر با اندیس O(1) دسترسی دارند، push_back در انتها معمولاً سریع است و اندازه با size() گرفته می‌شود. vector جایگزین اصلی آرایه‌های خام در C++ مدرن است.',
        points: [
            'تعریف و مقداردهی: vector<int> v; یا vector<int> v = {1, 2, 3}; و vector<int> v(5, 0); برای پنج صفر.',
            'افزودن و حذف انتها: v.push_back(4) عنصر اضافه می‌کند و v.pop_back() آخرین عنصر را حذف می‌کند.',
            'اندازه و ظرفیت: size() تعداد عناصر، empty() آیا خالی است و capacity() فضای رزروشده را می‌دهد.',
            'دسترسی: v[0] بدون بررسی مرز، v.at(0) با بررسی و پرتاب std::out_of_range، front() و back() برای دو سر.',
            'درج و حذف: insert(v.begin() + index, value) و erase(v.begin() + index)؛ درج/حذف در وسط می‌تواند O(n) باشد.',
            'پیمایش: حلقهٔ اندیسی، range-based for یا تکرارکننده؛ برای تغییر عناصر از for (int& x : v) استفاده کنید.',
            'حافظه: reserve(n) از تخصیص‌های مکرر جلوگیری می‌کند؛ shrink_to_fit اختیاری است. vector<bool> پیاده‌سازی فشرده و ویژه دارد.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'پیچیدگی'],
            rows: [
                ['افزودن به انتها', 'v.push_back(x)', 'میانگین O(1)'],
                ['حذف از انتها', 'v.pop_back()', 'O(1)'],
                ['دسترسی اندیسی', 'v[i] / v.at(i)', 'O(1)'],
                ['آخرین عنصر', 'v.back()', 'O(1)'],
                ['درج در وسط', 'v.insert(v.begin() + i, x)', 'O(n)'],
                ['حذف از وسط', 'v.erase(v.begin() + i)', 'O(n)'],
                ['اندازه', 'v.size()', 'O(1)'],
                ['پاک کردن همه', 'v.clear()', 'O(n)']
            ]
        },
        code: {
            caption: 'عملیات رایج vector',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

int main()
{
    vector<int> numbers = { 10, 20, 30 };

    numbers.push_back(40);
    numbers.push_back(50);
    numbers.insert(numbers.begin() + 1, 15);
    numbers.erase(numbers.begin() + 3);

    cout << "Size: " << numbers.size() << '\\n';
    cout << "Front: " << numbers.front() << ", Back: " << numbers.back() << '\\n';
    cout << "At 2: " << numbers.at(2) << '\\n';

    cout << "Values: ";
    for (int value : numbers)
    {
        cout << value << ' ';
    }
    cout << '\\n';

    for (int& value : numbers)
    {
        value *= 2;
    }

    cout << "Doubled: ";
    for (int value : numbers) cout << value << ' ';
    cout << '\\n';

    numbers.pop_back();
    numbers.clear();
    cout << boolalpha << "Empty: " << numbers.empty() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Size: 5
Front: 10, Back: 50
At 2: 20
Values: 10 15 20 40 50 
Doubled: 20 30 40 80 100 
Empty: true`
        },
        tip: 'از v[i] فقط وقتی مطمئن هستید اندیس معتبر است استفاده کنید؛ در ورودی کاربر یا منطق پیچیده v.at(i) امن‌تر است. اگر تعداد عناصر را از قبل می‌دانید reserve صدا بزنید و پس از هر insert/erase به یاد داشته باشید که تکرارکننده‌های قبلی ممکن است نامعتبر شوند.'
    },
    {
        id: 'cpp-list',
        num: '56',
        title: 'C++ List',
        group: 'C++ Data Structures and STL',
        summary: 'std::list لیست پیوندی دوطرفه است که درج و حذف در هر جای آن O(1) است، به شرط داشتن تکرارکنندهٔ موقعیت. برخلاف vector دسترسی تصادفی به عنصر i ندارد و حافظهٔ هر گره جداگانه تخصیص می‌یابد. برای جابه‌جایی و ادغام سریع لیست‌ها، متدهای splice، merge و sort عضو لیست مناسب‌اند.',
        points: [
            'تعریف: list<int> items = { 1, 2, 3 }; نیازمند #include <list>.',
            'درج و حذف: push_back و push_front در دو سر O(1)؛ insert(pos, value) و erase(pos) با داشتن تکرارکننده O(1).',
            'دسترسی: front() و back() مجاز است اما items[i] وجود ندارد؛ برای رسیدن به عنصر i باید پیمایش کرد.',
            'تکرارکننده: برای حذف در حین پیمایش از it = items.erase(it) استفاده کنید که تکرارکنندهٔ بعدی را برمی‌گرداند.',
            'مرتب‌سازی و ادغام: items.sort() (متد عضو، نه std::sort) و items.merge(other) و items.splice(...) بدون کپی گره‌ها.',
            'کاربرد: صف‌ها و فهرست‌هایی با درج/حذف مکرر در وسط یا نیاز به جابه‌جایی ارزان؛ در بیشتر موارد vector همچنان سریع‌تر است.'
        ],
        table: {
            headers: ['عملیات', 'vector', 'list'],
            rows: [
                ['دسترسی تصادفی', 'O(1)', 'ندارد (O(n))'],
                ['push_back / push_front', 'O(1) / O(n)', 'O(1) / O(1)'],
                ['درج با تکرارکننده', 'O(n)', 'O(1)'],
                ['حذف با تکرارکننده', 'O(n)', 'O(1)'],
                ['حافظه', 'پیوسته', 'گره‌های جداگانه + اشاره‌گرها'],
                ['sort', 'std::sort', 'list::sort (عضو)']
            ]
        },
        code: {
            caption: 'درج، حذف و مرتب‌سازی std::list',
            lang: 'cpp',
            source: `#include <iostream>
#include <list>
using namespace std;

int main()
{
    list<int> numbers = { 3, 1, 4 };
    numbers.push_front(0);
    numbers.push_back(5);

    auto it = numbers.begin();
    ++it;
    auto inserted = numbers.insert(it, 99);

    cout << "List: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';

    numbers.erase(inserted);

    numbers.sort();
    cout << "Sorted: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';

    for (auto iter = numbers.begin(); iter != numbers.end(); )
    {
        if (*iter % 2 == 0)
        {
            iter = numbers.erase(iter);
        }
        else
        {
            ++iter;
        }
    }

    cout << "No evens: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';
    cout << "Size: " << numbers.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `List: 0 99 3 1 4 5 
Sorted: 0 1 3 4 5 
No evens: 1 3 5 
Size: 3`
        },
        tip: 'std::list را پیش از موعد به‌خاطر حافظهٔ پراکنده و کش‌ناپذیری انتخاب نکنید؛ در عمل vector اغلب سریع‌تر است. هنگام حذف در حلقه هرگز iter++ را بعد از erase صدا نزنید چون تکرارکننده نامعتبر شده است؛ مقدار بازگشتی erase را جایگزین کنید.'
    },
    {
        id: 'cpp-stacks',
        num: '57',
        title: 'C++ Stacks',
        group: 'C++ Data Structures and STL',
        summary: 'std::stack آداپتوری با رفتار LIFO (آخرین ورودی، اولین خروجی) است که به‌طور پیش‌فرض روی deque ساخته می‌شود. عناصر فقط از یک سر (top) اضافه، خوانده یا حذف می‌شوند. stack در مسائل بازگشتی، بررسی پرانتزها، ارزیابی عبارات و undo کاربرد دارد.',
        points: [
            'عملیات اصلی: push(x) برای افزودن به بالا، top() برای دیدن عنصر بالا، pop() برای حذف آن.',
            'بررسی خالی بودن: stack خالی کردن top روی stack خالی رفتار تعریف‌نشده است؛ همیشه از empty() قبل از top/pop استفاده کنید.',
            'اندازه: size() تعداد عناصر فعلی را می‌دهد؛ پیمایش مستقیم نداریم و باید عناصر را pop کرد.',
            'ظرف پایه: می‌توان stack<int, vector<int>> ساخت؛ آداپتور ظرف پایه را محدود به عملیات دو سر می‌کند.',
            'کاربرد: بررسی توازن پرانتزها، تبدیل بازگشت به تکرار، تاریخچهٔ عملیات و پیمایش عمق‌اول.',
            'نکته: std::stack نسخهٔ موازی با دسترسی اندیس نیست؛ برای دسترسی به همهٔ عناصر ساختار مناسب‌تری انتخاب کنید.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'نتیجه'],
            rows: [
                ['افزودن', 's.push(10)', '10 به بالا اضافه می‌شود'],
                ['دیدن بالا', 's.top()', 'آخرین عنصر اضافه‌شده'],
                ['حذف بالا', 's.pop()', 'بالاترین حذف می‌شود'],
                ['خالی؟', 's.empty()', 'true یا false'],
                ['تعداد', 's.size()', 'تعداد عناصر'],
                ['ساخت', 'stack<int> s;', 'stack خالی']
            ]
        },
        code: {
            caption: 'بررسی توازن پرانتزها، آکولادها و کروشه‌ها با stack',
            lang: 'cpp',
            source: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isBalanced(const string& text)
{
    stack<char> brackets;

    for (char ch : text)
    {
        if (ch == '(' || ch == '{' || ch == '[')
        {
            brackets.push(ch);
        }
        else if (ch == ')' || ch == '}' || ch == ']')
        {
            if (brackets.empty()) return false;

            char open = brackets.top();
            brackets.pop();

            if ((ch == ')' && open != '(') ||
                (ch == '}' && open != '{') ||
                (ch == ']' && open != '['))
            {
                return false;
            }
        }
    }
    return brackets.empty();
}

int main()
{
    stack<int> numbers;
    numbers.push(10);
    numbers.push(20);
    numbers.push(30);

    cout << "Top: " << numbers.top() << '\\n';
    numbers.pop();
    cout << "After pop: " << numbers.top() << ", size: " << numbers.size() << '\\n';

    cout << boolalpha;
    cout << "(a + b) * [c]: " << isBalanced("(a + b) * [c]") << '\\n';
    cout << "({[}): " << isBalanced("({[})") << '\\n';
    cout << "((())): " << isBalanced("((()))") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Top: 30
After pop: 20, size: 2
(a + b) * [c]: true
({[}): false
((())): true`
        },
        tip: 'در stack همیشه قبل از top و pop شرط empty() را بررسی کنید؛ خطای رایج فراموش‌کردن این بررسی در ورودی‌های نامتوازن است. اگر لازم است عناصر stack را پیمایش کنید بدون اینکه از بین بروند، یک کپی از آن بگیرید یا از vector با push_back/pop_back استفاده نمایید.'
    },
    {
        id: 'cpp-queues',
        num: '58',
        title: 'C++ Queues',
        group: 'C++ Data Structures and STL',
        summary: 'std::queue آداپتوری با رفتار FIFO (اولین ورودی، اولین خروجی) است و به‌طور پیش‌فرض روی deque ساخته می‌شود. درج فقط در انتها (push) و حذف فقط از ابتدا (pop) انجام می‌شود و front() و back() دو سر صف را نشان می‌دهند. queue برای شبیه‌سازی صف، زمان‌بندی کارها و پیمایش سطح‌اول (BFS) استفاده می‌شود.',
        points: [
            'عملیات اصلی: q.push(x) به انتها، q.front() ابتدای صف، q.back() انتهای صف و q.pop() حذف از ابتدا.',
            'بررسی خالی: قبل از front/back/pop حتماً empty() را بررسی کنید.',
            'اندازه: q.size() تعداد عناصر در صف را می‌دهد؛ queue پیمایش مستقیم ندارد.',
            'صف چرخشی: با pop و push می‌توان عناصر را چرخاند تا نوبت هر کس برسد.',
            'کاربرد: صف مشتریان یا کارها، زمان‌بندی Round-Robin و پیمایش BFS گراف.',
            'تفاوت با stack: stack آخرین ورودی را اول خارج می‌کند اما queue اولین ورودی را.'
        ],
        table: {
            headers: ['عملیات', 'stack', 'queue'],
            rows: [
                ['درج', 'push (بالا)', 'push (انتها)'],
                ['حذف', 'pop (بالا)', 'pop (ابتدا)'],
                ['دیدن عنصر بعدی', 'top()', 'front()'],
                ['دیدن آخرین عنصر', '—', 'back()'],
                ['رفتار', 'LIFO', 'FIFO'],
                ['مثال', 'بررسی پرانتز', 'صف چاپ کارها']
            ]
        },
        code: {
            caption: 'صف چاپ کارها و چرخش نوبت',
            lang: 'cpp',
            source: `#include <iostream>
#include <queue>
#include <string>
using namespace std;

int main()
{
    queue<string> jobs;
    jobs.push("Print report");
    jobs.push("Send email");
    jobs.push("Backup files");

    cout << "Front: " << jobs.front() << '\\n';
    cout << "Back: " << jobs.back() << '\\n';
    cout << "Size: " << jobs.size() << '\\n';

    cout << "Processing:" << '\\n';
    while (!jobs.empty())
    {
        cout << "  " << jobs.front() << '\\n';
        jobs.pop();
    }

    queue<int> people;
    people.push(1);
    people.push(2);
    people.push(3);

    cout << "Round robin: ";
    for (int i = 0; i < 5; i++)
    {
        int current = people.front();
        people.pop();
        cout << current << ' ';
        people.push(current);
    }
    cout << '\\n';
    cout << boolalpha << "Jobs empty: " << jobs.empty() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Front: Print report
Back: Backup files
Size: 3
Processing:
  Print report
  Send email
  Backup files
Round robin: 1 2 3 1 2 
Jobs empty: true`
        },
        tip: 'queue برای «نوبت» و stack برای «آخرین کار» مناسب است؛ اگر به دسترسی تصادفی یا حذف از وسط نیاز دارید، delegate یا vector را در نظر بگیرید. در شبیه‌سازی‌ها همیشه شرط پایان را بر اساس empty() یا تعداد تکرار مشخص کنید تا حلقه بی‌نهایت نشود.'
    },
    {
        id: 'cpp-deque',
        num: '59',
        title: 'C++ Deque',
        group: 'C++ Data Structures and STL',
        summary: 'std::deque (Double-Ended Queue) صف دوطرفه است که درج و حذف در ابتدا و انتها را در O(1) انجام می‌دهد و برخلاف list دسترسی تصادفی O(1) نیز دارد. حافظهٔ deque به‌صورت بلوک‌های جداگانه مدیریت می‌شود. این ظرف پایهٔ پیش‌فرض stack و queue است.',
        points: [
            'دسترسی دو سر: push_front، push_back، pop_front و pop_back همگی سریع هستند.',
            'دسترسی تصادفی: operator[] و at() در O(1) بدون نیاز به پیوند لیست؛ front() و back() نیز موجود است.',
            'درج و حذف در وسط: insert و erase پشتیبانی می‌شوند اما مثل vector می‌توانند O(n) باشند.',
            'حافظه: بلوک‌بندی جداگانه باعث می‌شود deque در تخصیص‌های بسیار بزرگ پیوسته نباشد؛ در نتیجه اشاره‌گر به عناصر با تغییر اندازه می‌تواند نامعتبر شود.',
            'کاربرد: صف دوطرفه، تاریخچهٔ مرور، الگوریتم‌های پنجرهٔ لغزان و جایی که هم در ابتدا و هم انتها درج/حذف می‌خواهیم.',
            'انتخاب: اگر فقط انتها مهم است vector سبک‌تر و سریع‌تر است؛ اگر دو سر مهم‌اند deque انتخاب طبیعی است.'
        ],
        table: {
            headers: ['عملیات', 'vector', 'deque'],
            rows: [
                ['push_back', 'O(1) میانگین', 'O(1)'],
                ['push_front', 'O(n)', 'O(1)'],
                ['دسترسی تصادفی', 'O(1)', 'O(1)'],
                ['پیوستگی حافظه', 'بله', 'خیر (بلوک‌ها)'],
                ['پایهٔ stack/queue', 'می‌تواند', 'پیش‌فرض']
            ]
        },
        code: {
            caption: 'درج و حذف از دو سر deque',
            lang: 'cpp',
            source: `#include <iostream>
#include <deque>
using namespace std;

int main()
{
    deque<int> numbers = { 3, 4 };
    numbers.push_front(2);
    numbers.push_front(1);
    numbers.push_back(5);

    cout << "Deque: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';
    cout << "Front: " << numbers.front() << ", Back: " << numbers.back() << '\\n';
    cout << "At 2: " << numbers.at(2) << '\\n';

    numbers.pop_front();
    numbers.pop_back();

    cout << "After pops: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';
    cout << "Size: " << numbers.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Deque: 1 2 3 4 5 
Front: 1, Back: 5
At 2: 3
After pops: 2 3 4 
Size: 3`
        },
        tip: 'وقتی هم به درج/حذف سریع در ابتدا و هم انتها نیاز دارید deque انتخاب مناسبی است، اما اگر با اشاره‌گرها یا APIهایی کار می‌کنید که به حافظهٔ پیوسته وابسته‌اند، vector را ترجیح دهید. در deque نیز مثل سایر ظرف‌ها مرز اندیس را با at یا بررسی دستی کنترل کنید.'
    },
    {
        id: 'cpp-sets',
        num: '60',
        title: 'C++ Sets',
        group: 'C++ Data Structures and STL',
        summary: 'std::set مجموعه‌ای از عناصر یکتا و مرتب است که بر اساس درخت جستجوی دودویی متوازن پیاده‌سازی شده و عملیات درج، حذف و جستجو در آن O(log n) است. عناصر نمی‌توانند تغییر کنند چون ترتیب درخت بر اساس آن‌هاست؛ برای به‌روزرسانی باید حذف و دوباره درج کرد. std::multiset اجازهٔ عناصر تکراری می‌دهد.',
        points: [
            'تعریف: set<int> numbers = { 5, 2, 5, 1 }; عنصر تکراری ۵ فقط یک بار ذخیره می‌شود و ترتیب صعودی است.',
            'درج و حذف: insert(value) و erase(value) یا erase(iterator)؛ حذف مقدار ناموجود بی‌اثر است.',
            'جستجو: find(value) تکرارکننده را برمی‌گرداند یا end()؛ count(value) برای set فقط ۰ یا ۱ است.',
            'پیمایش: عناصر همیشه به ترتیب صعودی (بر اساس comparator) پیمایش می‌شوند.',
            'عملگرهای مجموعه: می‌توان با insert از محدوده یا توابع set_union/intersection/difference در <algorithm> اجتماع و اشتراک گرفت.',
            'multiset و unordered_set: multiset برای تکرار مجاز و unordered_set برای جستجوی میانگین O(1) بدون ترتیب.',
            'کاربرد: حذف تکراری‌ها، بررسی عضویت، حفظ مجموعه‌های مرتب و مسائل مجموعه‌ای.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'پیچیدگی / نتیجه'],
            rows: [
                ['درج', 's.insert(7)', 'O(log n)'],
                ['حذف با مقدار', 's.erase(7)', 'O(log n)'],
                ['جستجو', 's.find(7)', 'O(log n)، end() اگر نبود'],
                ['شمارش', 's.count(7)', 'O(log n)، ۰ یا ۱'],
                ['اندازه', 's.size()', 'O(1)'],
                ['پاک کردن', 's.clear()', 'O(n)'],
                ['عناصر تکراری', 'multiset', 'مجاز است'],
                ['بدون ترتیب', 'unordered_set', 'میانگین O(1)']
            ]
        },
        code: {
            caption: 'یکتاسازی، جستجو و عملیات مجموعه‌ای با set',
            lang: 'cpp',
            source: `#include <iostream>
#include <set>
#include <vector>
#include <algorithm>
#include <iterator>
using namespace std;

int main()
{
    set<int> a = { 5, 1, 3, 3, 2 };
    set<int> b = { 3, 4, 5 };

    cout << "Set a: ";
    for (int n : a) cout << n << ' ';
    cout << '\\n';

    a.insert(4);
    a.erase(1);

    cout << "After insert 4 and erase 1: ";
    for (int n : a) cout << n << ' ';
    cout << '\\n';

    cout << boolalpha;
    cout << "Contains 3: " << (a.count(3) > 0) << '\\n';
    cout << "Contains 9: " << (a.find(9) != a.end()) << '\\n';

    set<int> intersection;
    set_intersection(a.begin(), a.end(), b.begin(), b.end(),
        inserter(intersection, intersection.begin()));

    cout << "Intersection: ";
    for (int n : intersection) cout << n << ' ';
    cout << '\\n';
    cout << "Size: " << intersection.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Set a: 1 2 3 5 
After insert 4 and erase 1: 2 3 4 5 
Contains 3: true
Contains 9: false
Intersection: 3 4 5 
Size: 3`
        },
        tip: 'اگر فقط عضویت سریع مهم است و ترتیب لازم نیست، unordered_set معمولاً سریع‌تر است. از تغییر عنصر از طریق تکرارکنندهٔ set خودداری کنید چون کلید درخت را خراب می‌کند؛ برای تغییر مقدار، عنصر را پاک و مقدار جدید را درج نمایید.'
    },
    {
        id: 'cpp-maps',
        num: '61',
        title: 'C++ Maps',
        group: 'C++ Data Structures and STL',
        summary: 'std::map ظرفی انجمنی از جفت‌های کلید-مقدار با کلیدهای یکتا و مرتب است که بر اساس درخت متوازن پیاده‌سازی شده و جستجو، درج و حذف در آن O(log n) است. با عملگر [] می‌توان به مقدار کلید دسترسی گرفت یا در صورت نبود آن را با مقدار پیش‌فرض ساخت. map برای نگاشت نام به مقدار، شمارش فراوانی و نمایه‌سازی مرتب مناسب است.',
        points: [
            'تعریف و درج: map<string, int> ages; ages["Ali"] = 25; یا ages.insert({"Ali", 25});',
            'هشدار []: استفاده از m[key] برای کلید ناموجود آن را با مقدار پیش‌فرض نوع (مثلاً ۰) می‌سازد؛ برای بررسی بدون ساخت از find یا count استفاده کنید.',
            'دسترسی: m.at(key) در صورت نبود کلید std::out_of_range پرتاب می‌کند؛ find(key) تکرارکننده به جفت را برمی‌گرداند.',
            'پیمایش: pair<const Key, T> با entry.first (کلید) و entry.second (مقدار)؛ ترتیب بر اساس کلید است.',
            'حذف: erase(key) یا erase(iterator)؛ clear همه را پاک می‌کند.',
            'multimap: اجازهٔ کلیدهای تکراری می‌دهد؛ map برای کلید یکتا است.',
            'کاربرد: شمارش کلمات، دیکشنری، نگاشت شناسه به شیء و پیکربندی کلید-مقدار.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'پیچیدگی / نکته'],
            rows: [
                ['درج / تغییر', 'm[key] = value', 'O(log n)، کلید را می‌سازد'],
                ['درج بدون بازنویسی', 'm.insert({k, v})', 'O(log n)'],
                ['دسترسی بررسی‌شده', 'm.at(key)', 'O(log n)، پرتاب در نبود'],
                ['جستجو', 'm.find(key)', 'O(log n)، end() اگر نبود'],
                ['شمارش کلید', 'm.count(key)', 'O(log n)، ۰ یا ۱'],
                ['حذف', 'm.erase(key)', 'O(log n)'],
                ['پیمایش', 'for (const auto& [k, v] : m)', 'مرتب بر اساس کلید']
            ]
        },
        code: {
            caption: 'شمارش فراوانی کلمات و دسترسی به map',
            lang: 'cpp',
            source: `#include <iostream>
#include <map>
#include <string>
#include <sstream>
using namespace std;

int main()
{
    string text = "red blue red green blue red";
    istringstream stream(text);
    map<string, int> counts;
    string word;

    while (stream >> word)
    {
        counts[word]++;
    }

    cout << "Word counts:" << '\\n';
    for (const auto& entry : counts)
    {
        cout << entry.first << ": " << entry.second << '\\n';
    }

    cout << boolalpha;
    cout << "Has green: " << (counts.find("green") != counts.end()) << '\\n';
    cout << "Has yellow: " << (counts.find("yellow") != counts.end()) << '\\n';
    cout << "At blue: " << counts.at("blue") << '\\n';

    counts.erase("blue");
    cout << "Size after erase: " << counts.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Word counts:
blue: 2
green: 1
red: 3
Has green: true
Has yellow: false
At blue: 2
Size after erase: 2`
        },
        tip: 'مراقب استفادهٔ ناخواسته از m[key] در شرط‌ها باشید: مثلاً if (m["x"] == 0) کلید x را می‌سازد و اندازهٔ map را تغییر می‌دهد. برای پرسش «آیا کلید وجود دارد؟» از find یا count استفاده کنید و در C++17 از structured binding برای خوانایی بیشتر بهره ببرید.'
    },
    {
        id: 'cpp-unordered-map',
        num: '62',
        title: 'C++ Unordered Map',
        group: 'C++ Data Structures and STL',
        summary: 'std::unordered_map جدول درهم‌سازی کلید-مقدار با کلیدهای یکتا است که میانگین جستجو، درج و حذف را در O(1) انجام می‌دهد. ترتیب عناصر مشخص نیست و بدترین حالت به کیفیت تابع هش و برخوردها بستگی دارد. این ظرف برای نگاشت و شمارش سریع وقتی ترتیب اهمیت ندارد، انتخاب اول است.',
        points: [
            'تعریف و درج: unordered_map<string, int> scores; scores["Ali"] = 90; با #include <unordered_map>.',
            'عملکرد: میانگین O(1) برای find، insert و erase؛ در بدترین حالت O(n) اگر همهٔ کلیدها برخورد داشته باشند.',
            'ترتیب: پیمایش بر اساس ترتیب جدول هش است و پایدار یا مرتب نیست؛ برای خروجی مرتب باید کلیدها را جدا sort کنید.',
            'ظرفیت: reserve(n) جدول را از قبل آماده می‌کند و max_load_factor بار جدول را کنترل می‌کند تا rehash مکرر رخ ندهد.',
            'کلیدهای سفارشی: برای struct یا pair باید تابع هش سفارشی تعریف کنید چون هش استاندارد برای همهٔ انواع نیست.',
            'مقایسه با map: اگر ترتیب یا پیمایش مرتب مهم است map و اگر سرعت جستجو مهم است unordered_map را انتخاب کنید.'
        ],
        table: {
            headers: ['ویژگی', 'map', 'unordered_map'],
            rows: [
                ['پیاده‌سازی', 'درخت متوازن', 'جدول درهم‌سازی'],
                ['جستجو', 'O(log n)', 'میانگین O(1)'],
                ['ترتیب پیمایش', 'صعودی بر اساس کلید', 'نامشخص'],
                ['حافظه', 'کمتر', 'بیشتر (سطل‌ها)'],
                ['کلید سفارشی', 'فقط comparator', 'نیاز به هش و تساوی'],
                ['مناسب برای', 'ترتیب و بازه', 'شمارش و جستجوی سریع']
            ]
        },
        code: {
            caption: 'شمارش کلمات با unordered_map و مرتب‌سازی نتیجه',
            lang: 'cpp',
            source: `#include <iostream>
#include <unordered_map>
#include <vector>
#include <string>
#include <sstream>
#include <algorithm>
#include <utility>
using namespace std;

int main()
{
    string text = "apple banana apple cherry banana apple";
    istringstream stream(text);
    unordered_map<string, int> counts;
    counts.reserve(8);

    string word;
    while (stream >> word)
    {
        counts[word]++;
    }

    vector<pair<string, int>> items(counts.begin(), counts.end());
    sort(items.begin(), items.end(),
        [](const auto& a, const auto& b) { return a.first < b.first; });

    cout << "Counts:" << '\\n';
    for (const auto& item : items)
    {
        cout << item.first << ": " << item.second << '\\n';
    }

    cout << boolalpha;
    cout << "Has banana: " << (counts.find("banana") != counts.end()) << '\\n';
    cout << "Has grape: " << (counts.count("grape") > 0) << '\\n';
    cout << "Unique words: " << counts.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Counts:
apple: 3
banana: 2
cherry: 1
Has banana: true
Has grape: false
Unique words: 3`
        },
        tip: 'خروجی unordered_map بین اجراها و کتابخانه‌های مختلف می‌تواند متفاوت باشد؛ اگر خروجی پایدار لازم دارید، کلیدها را در vector بریزید و مرتب کنید یا از map استفاده نمایید. در حلقه‌های حساس به عملکرد، reserve را با اندازهٔ تخمینی صدا بزنید و از دستکاری جدول در حین پیمایش پرهیز کنید.'
    },
    {
        id: 'cpp-unordered-set',
        num: '63',
        title: 'C++ Unordered Set',
        group: 'C++ Data Structures and STL',
        summary: 'std::unordered_set مجموعه‌ای از عناصر یکتا با جدول درهم‌سازی است که عضویت، درج و حذف را به‌طور میانگین در O(1) انجام می‌دهد. برخلاف set ترتیب عناصر حفظ نمی‌شود. این ظرف برای حذف تکراری‌ها، بررسی سریع وجود عنصر و مجموعه‌های بزرگ بدون نیاز به ترتیب بسیار مناسب است.',
        points: [
            'تعریف: unordered_set<int> seen = { 1, 2, 2, 3 }; عنصر تکراری فقط یک بار ذخیره می‌شود.',
            'عملیات اصلی: insert، erase، find، count و contains (در C++20) همگی میانگین O(1) هستند.',
            'ترتیب: پیمایش ترتیب مشخصی ندارد و با تغییر اندازه یا rehash می‌تواند عوض شود.',
            'مقایسه با set: set مرتب و O(log n) است؛ unordered_set سریع‌تر اما بدون ترتیب و با حافظهٔ بیشتر است.',
            'ظرفیت: reserve برای کاهش rehash و max_load_factor برای کنترل بار جدول.',
            'کاربرد: یافتن تکراری‌ها، بررسی عضویت در الگوریتم‌ها و ساخت مجموعه از داده‌های بزرگ.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'نتیجه'],
            rows: [
                ['درج', 's.insert(x)', 'درج اگر جدید باشد'],
                ['جستجو', 's.find(x)', 'تکرارکننده یا end()'],
                ['عضویت', 's.count(x)', '۰ یا ۱'],
                ['حذف', 's.erase(x)', 'حذف در صورت وجود'],
                ['اندازه', 's.size()', 'تعداد عناصر یکتا'],
                ['رزرو', 's.reserve(n)', 'کاهش rehash']
            ]
        },
        code: {
            caption: 'یافتن عناصر تکراری با unordered_set',
            lang: 'cpp',
            source: `#include <iostream>
#include <unordered_set>
#include <vector>
#include <algorithm>
using namespace std;

int main()
{
    vector<int> numbers = { 4, 2, 7, 2, 9, 4, 1, 4 };
    unordered_set<int> seen;
    unordered_set<int> duplicates;
    vector<int> uniqueValues;

    for (int n : numbers)
    {
        if (seen.find(n) != seen.end())
        {
            duplicates.insert(n);
        }
        else
        {
            seen.insert(n);
            uniqueValues.push_back(n);
        }
    }

    sort(uniqueValues.begin(), uniqueValues.end());
    vector<int> duplicateList(duplicates.begin(), duplicates.end());
    sort(duplicateList.begin(), duplicateList.end());

    cout << "Unique: ";
    for (int n : uniqueValues) cout << n << ' ';
    cout << '\\n';

    cout << "Duplicates: ";
    for (int n : duplicateList) cout << n << ' ';
    cout << '\\n';
    cout << boolalpha << "Contains 7: " << (seen.count(7) > 0) << '\\n';
    cout << "Contains 5: " << (seen.count(5) > 0) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Unique: 1 2 4 7 9 
Duplicates: 2 4 
Contains 7: true
Contains 5: false`
        },
        tip: 'برای خروجی قابل پیش‌بینی از unordered_set، عناصر را در vector بریزید و مرتب کنید یا از set استفاده نمایید. اگر کلیدها از نوع سفارشی هستند، تابع هش و عملگر تساوی مناسب تعریف کنید تا رفتار درست و کارا تضمین شود.'
    },
    {
        id: 'cpp-iterators',
        num: '64',
        title: 'C++ Iterators',
        group: 'C++ Data Structures and STL',
        summary: 'تکرارکننده‌ها (Iterators) واسط مشترکی برای پیمایش عناصر ظرف‌های STL هستند و الگوریتم‌ها را از نوع ظرف مستقل می‌کنند. begin() به اولین عنصر و end() به موقعیت یک‌قدم بعد از آخرین عنصر اشاره می‌کند. با auto می‌توان نوع تکرارکننده را بدون نوشتن نام طولانی آن تعریف کرد.',
        points: [
            'پایه: begin/end برای پیمایش، cbegin/cend برای تکرارکنندهٔ const و rbegin/rend برای پیمایش معکوس.',
            'دسترسی: *it مقدار عنصر، ++it حرکت به بعدی و it->member دسترسی به اعضای struct یا pair است.',
            'قالب حلقه: for (auto it = v.begin(); it != v.end(); ++it) { ... *it ... }',
            'استقلال الگوریتم: sort(v.begin(), v.end()) روی vector، deque و آرایهٔ خام یکسان کار می‌کند.',
            'توابع کمکی: std::advance برای جابه‌جایی به تعداد گام، std::next و std::prev برای همسایه‌ها، std::distance برای فاصله.',
            'اعتبار: افزودن یا حذف در vector/deque می‌تواند تکرارکننده‌ها را نامعتبر کند؛ در vector نهفته‌شدن (reserve/reallocation) همهٔ تکرارکننده‌ها را باطل می‌کند.',
            'محدودیت: تکرارکنندهٔ list دوطرفه است (++ و --) اما دسترسی تصادفی (it + i) ندارد.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'نکته'],
            rows: [
                ['شروع و پایان', 'v.begin() / v.end()', 'end() عنصر نیست'],
                ['مقدار', '*it', 'عنصر جاری'],
                ['حرکت', '++it / --it', 'بسته به نوع ظرف'],
                ['معکوس', 'rbegin() / rend()', 'از آخر به اول'],
                ['جابه‌جایی', 'advance(it, 2)', 'برای list کندتر است'],
                ['همسایه', 'next(it) / prev(it)', 'کپی تکرارکننده'],
                ['فاصله', 'distance(a, b)', 'O(1) در دسترسی تصادفی']
            ]
        },
        code: {
            caption: 'پیمایش مستقیم، معکوس و استفاده از advance و next',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <list>
#include <string>
#include <iterator>
#include <algorithm>
#include <functional>
using namespace std;

int main()
{
    vector<int> values = { 10, 20, 30, 40, 50 };

    cout << "Forward: ";
    for (auto it = values.begin(); it != values.end(); ++it)
    {
        cout << *it << ' ';
    }
    cout << '\\n';

    cout << "Reverse: ";
    for (auto it = values.rbegin(); it != values.rend(); ++it)
    {
        cout << *it << ' ';
    }
    cout << '\\n';

    auto it = values.begin();
    advance(it, 2);
    cout << "Index 2: " << *it << '\\n';
    cout << "Next: " << *next(it) << '\\n';
    cout << "Distance: " << distance(values.begin(), it) << '\\n';

    list<string> names = { "Ali", "Sara", "Reza" };
    auto nameIt = names.begin();
    ++nameIt;
    cout << "List second: " << *nameIt << '\\n';

    int* raw = values.data();
    sort(raw, raw + 5, greater<int>());
    cout << "Sorted desc: ";
    for (int n : values) cout << n << ' ';
    cout << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Forward: 10 20 30 40 50 
Reverse: 50 40 30 20 10 
Index 2: 30
Next: 40
Distance: 2
List second: Sara
Sorted desc: 50 40 30 20 10 `
        },
        tip: 'در حلقه‌های حذف از ظرف، مراقب نامعتبر شدن تکرارکننده باشید؛ مقدار بازگشتی erase را برای حرکت بعدی استفاده کنید. تا حد امکان از range-based for استفاده نمایید و تکرارکننده‌های دستی را فقط وقتی لازم است به کار ببرید.'
    },
    {
        id: 'cpp-algorithms',
        num: '65',
        title: 'C++ Algorithms',
        group: 'C++ Data Structures and STL',
        summary: 'هدر <algorithm> مجموعه‌ای از الگوریتم‌های آماده مثل sort، find، count، reverse، min_element، max_element، transform و unique را ارائه می‌دهد که روی بازه‌های تعریف‌شده با تکرارکننده کار می‌کنند. توابع <numeric> مثل accumulate و iota محاسبات عددی را ساده می‌کنند. الگوریتم‌ها با lambda یا comparator قابل سفارشی‌سازی‌اند.',
        points: [
            'مرتب‌سازی و جستجو: sort(begin, end) و binary_search(begin, end, value) روی دادهٔ مرتب؛ sort پایدار نیست، stable_sort پایدار است.',
            'جستجو و شمارش: find مقدار را برمی‌گرداند، count تعداد و count_if با predicate تعداد شرط‌دار را می‌شمارد.',
            'کمینه و بیشینه: min_element و max_element تکرارکننده برمی‌گردانند؛ * آن‌ها مقدار است.',
            'تغییر ترتیب: reverse، rotate و next_permutation بازه را تغییر می‌دهند.',
            'حذف تکراری‌ها: unique فقط عناصر تکراری مجاور را جابه‌جا می‌کند و انتهای جدید را برمی‌گرداند؛ برای حذف واقعی از erase استفاده کنید.',
            'تبدیل و جمع: transform با lambda و accumulate در <numeric> برای جمع یا fold.',
            'سفارشی‌سازی: comparator و predicate به‌صورت تابع، functor یا lambda پاس داده می‌شوند.'
        ],
        table: {
            headers: ['الگوریتم', 'هدر', 'کار', 'پیچیدگی'],
            rows: [
                ['sort', '<algorithm>', 'مرتب‌سازی صعودی یا با comparator', 'O(n log n)'],
                ['find', '<algorithm>', 'یافتن مقدار', 'O(n)'],
                ['count / count_if', '<algorithm>', 'شمارش عناصر', 'O(n)'],
                ['reverse', '<algorithm>', 'معکوس‌سازی', 'O(n)'],
                ['min_element / max_element', '<algorithm>', 'کمینه و بیشینه', 'O(n)'],
                ['binary_search', '<algorithm>', 'جستجوی دودویی روی مرتب', 'O(log n)'],
                ['unique + erase', '<algorithm>', 'حذف تکراری‌های مجاور', 'O(n)'],
                ['accumulate', '<numeric>', 'جمع یا fold', 'O(n)'],
                ['transform', '<algorithm>', 'اعمال تابع روی عناصر', 'O(n)']
            ]
        },
        code: {
            caption: 'ترکیب الگوریتم‌های sort، count_if، accumulate، unique و transform',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

int main()
{
    vector<int> numbers = { 5, 2, 8, 2, 1, 9, 5 };

    sort(numbers.begin(), numbers.end());
    cout << "Sorted: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';

    cout << "Count > 4: " << count_if(numbers.begin(), numbers.end(),
        [](int n) { return n > 4; }) << '\\n';

    cout << "Sum: " << accumulate(numbers.begin(), numbers.end(), 0) << '\\n';
    cout << "Min: " << *min_element(numbers.begin(), numbers.end()) << '\\n';
    cout << "Max: " << *max_element(numbers.begin(), numbers.end()) << '\\n';
    cout << "Has 8: " << boolalpha
         << binary_search(numbers.begin(), numbers.end(), 8) << '\\n';

    numbers.erase(unique(numbers.begin(), numbers.end()), numbers.end());
    cout << "Unique: ";
    for (int n : numbers) cout << n << ' ';
    cout << '\\n';

    vector<int> doubled(numbers.size());
    transform(numbers.begin(), numbers.end(), doubled.begin(),
        [](int n) { return n * 2; });

    reverse(doubled.begin(), doubled.end());
    cout << "Doubled reversed: ";
    for (int n : doubled) cout << n << ' ';
    cout << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sorted: 1 2 2 5 5 8 9 
Count > 4: 4
Sum: 32
Min: 1
Max: 9
Has 8: true
Unique: 1 2 5 8 9 
Doubled reversed: 18 16 10 4 2 `
        },
        tip: 'قبل از نوشتن حلقهٔ دستی، بررسی کنید آیا الگوریتم آماده‌ای برای کار وجود دارد؛ کد کوتاه‌تر و کم‌خطاتر معمولاً کم‌باگ‌تر است. به یاد داشته باشید binary_search فقط روی بازهٔ مرتب درست کار می‌کند و unique به‌تنهایی اندازهٔ ظرف را کم نمی‌کند و باید با erase همراه شود.'
    }
);
