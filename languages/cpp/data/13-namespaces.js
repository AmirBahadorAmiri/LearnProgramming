COURSE_LESSONS.push(
    {
        id: 'cpp-namespaces',
        num: '66',
        title: 'C++ Namespaces',
        group: 'C++ Namespaces',
        summary: 'نام‌فضا (Namespace) محدوده‌ای برای گروه‌بندی نام‌ها فراهم می‌کند تا نام‌های یکسان در بخش‌های مختلف برنامه تداخل نداشته باشند. کتابخانهٔ استاندارد در namespace به نام std قرار دارد و با :: به اعضای آن دسترسی پیدا می‌کنیم. نام‌فضاهای سفارشی در پروژه‌های بزرگ برای جدا کردن ماژول‌ها بسیار مفیدند.',
        points: [
            'تعریف: namespace math { int add(int a, int b) { return a + b; } } و دسترسی با math::add(2, 3).',
            'using namespace std: نام‌های std را بدون پیشوند قابل استفاده می‌کند اما در هدرها و پروژه‌های بزرگ توصیه نمی‌شود.',
            'using std::cout: فقط یک نام مشخص را وارد دامنه می‌کند و خطر تداخل را کمتر می‌کند.',
            'نام‌های تودرتو: می‌توان namespace را داخل namespace دیگر تعریف کرد؛ دسترسی با outer::inner::value.',
            'نام‌فضای بی‌نام: namespace { ... } فقط در همان فایل قابل دسترسی است و جایگزین static برای توابع و متغیرهای داخلی است.',
            'نام‌فضای تودرتو C++17: namespace project::ui { ... } نحو کوتاه‌تر برای تعریف سلسله‌مراتبی است.',
            'عضو inline: inline namespace اعضای خود را طوری نمایش می‌دهد که گویی در نام‌فضای بیرونی هستند؛ بیشتر برای نسخه‌بندی کتابخانه به کار می‌رود.'
        ],
        table: {
            headers: ['روش دسترسی', 'نمونه', 'مزیت / خطر'],
            rows: [
                ['پیشوند کامل', 'std::cout', 'روشن و بدون تداخل'],
                ['using declaration', 'using std::cout;', 'فقط یک نام وارد می‌شود'],
                ['using directive', 'using namespace std;', 'راحت برای مثال‌های کوچک، پرخطر در پروژه‌های بزرگ'],
                ['نام‌فضای سفارشی', 'math::add()', 'جدا کردن ماژول‌ها'],
                ['تودرتو', 'outer::inner::value', 'ساختار سلسله‌مراتبی'],
                ['بی‌نام', 'namespace { ... }', 'محدود به همان فایل']
            ]
        },
        code: {
            caption: 'نام‌فضای سفارشی، تودرتو و بی‌نام',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>

namespace math
{
    int add(int a, int b) { return a + b; }
    int multiply(int a, int b) { return a * b; }

    namespace constants
    {
        constexpr double PI = 3.14159;
    }
}

namespace text
{
    std::string upperFirst(std::string value)
    {
        if (!value.empty())
        {
            value[0] = static_cast<char>(value[0] - 'a' + 'A');
        }
        return value;
    }
}

namespace
{
    int secret = 42;
}

int main()
{
    using std::cout;
    using std::string;

    cout << "Add: " << math::add(3, 4) << '\\n';
    cout << "Multiply: " << math::multiply(3, 4) << '\\n';
    cout << "PI: " << math::constants::PI << '\\n';
    cout << "Capitalized: " << text::upperFirst("hello") << '\\n';
    cout << "Anonymous: " << secret << '\\n';

    string name = "C++";
    cout << "Name: " << name << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Add: 7
Multiply: 12
PI: 3.14159
Capitalized: Hello
Anonymous: 42
Name: C++`
        },
        tip: 'در فایل‌های هدر هرگز using namespace std را در سطح جهانی ننویسید؛ چون هر فایلی که آن هدر را include کند تحت تأثیر قرار می‌گیرد و احتمال تداخل نام‌ها بالا می‌رود. در فایل‌های cpp هم بهتر است از پیشوند std:: یا using declarationهای محدود استفاده کنید.'
    }
);
