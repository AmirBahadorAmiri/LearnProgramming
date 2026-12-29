COURSE_LESSONS.push(
    {
        id: 'cpp-reverse-a-string',
        num: '84',
        title: 'C++ Reverse a String',
        group: 'C++ How To',
        summary: 'برای معکوس کردن رشته در C++ می‌توان از الگوریتم آمادهٔ std::reverse استفاده کرد یا با دو اشاره‌گر از دو سر رشته کاراکترها را جابه‌جا نمود. رشته‌ها در C++ قابل تغییرند بنابراین عملیات می‌تواند درجا انجام شود. این مسئله پایهٔ بررسی پالاندورم و مسائل رشته‌ای است.',
        points: [
            'روش آماده: reverse(text.begin(), text.end()); از <algorithm> و O(n).',
            'روش دو اشاره‌گر: یک اشاره‌گر از ابتدا و یکی از انتها، تا رسیدن به وسط جابه‌جایی انجام می‌شود.',
            'ساخت رشتهٔ جدید: string reversed(text.rbegin(), text.rend()); بدون تغییر رشتهٔ اصلی.',
            'رشتهٔ خالی: هر دو روش بدون خطا رشتهٔ خالی را برمی‌گردانند.',
            'نوع بازگشتی: تابع می‌تواند رشتهٔ معکوس را برگرداند تا رشتهٔ اصلی دست‌نخورده بماند.',
            'کاربرد: پالاندورم، نمایش معکوس متن و پردازش داده.'
        ],
        table: {
            headers: ['روش', 'کد', 'تغییر رشتهٔ اصلی'],
            rows: [
                ['std::reverse', 'reverse(s.begin(), s.end())', 'بله، درجا'],
                ['تکرارکنندهٔ معکوس', 'string r(s.rbegin(), s.rend())', 'خیر'],
                ['دو اشاره‌گر', 'swap(s[i], s[j])', 'بله، درجا'],
                ['رشتهٔ خالی', 'reverse روی begin == end', 'خیر']
            ]
        },
        code: {
            caption: 'معکوس کردن رشته با std::reverse و روش دو اشاره‌گر',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <algorithm>
#include <utility>
using namespace std;

string reversedCopy(const string& text)
{
    string result(text.rbegin(), text.rend());
    return result;
}

void reverseInPlace(string& text)
{
    int left = 0;
    int right = static_cast<int>(text.size()) - 1;

    while (left < right)
    {
        swap(text[left], text[right]);
        left++;
        right--;
    }
}

int main()
{
    string word = "hello";
    cout << "Original: " << word << '\\n';
    cout << "Copy-based: " << reversedCopy(word) << '\\n';

    reverseInPlace(word);
    cout << "In-place: " << word << '\\n';

    string cpp = "C++";
    reverse(cpp.begin(), cpp.end());
    cout << "std::reverse: " << cpp << '\\n';

    cout << "Empty: '" << reversedCopy("") << "'" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Original: hello
Copy-based: olleh
In-place: olleh
std::reverse: ++C
Empty: ''`
        },
        tip: 'اگر رشتهٔ اصلی را بعداً لازم دارید، از نسخهٔ کپی‌گیرنده استفاده کنید یا ابتدا یک کپی بگیرید. reverse درجا برای رشتهٔ خالی و تک‌کاراکتری امن است چون شرط left < right بلافاصله برقرار نمی‌شود.'
    },
    {
        id: 'cpp-palindrome-check',
        num: '85',
        title: 'C++ Palindrome Check',
        group: 'C++ How To',
        summary: 'رشتهٔ پالاندورم یا متقارن رشته‌ای است که از چپ و راست یکسان خوانده شود؛ مثل racecar یا level. برای بررسی، کاراکترها را از دو سر مقایسه می‌کنیم و در صورت تفاوت نتیجه منفی است. در مثال، حروف کوچک و بزرگ یکسان در نظر گرفته می‌شوند و علائم و فاصله‌ها حذف می‌گردند تا جمله‌هایی مثل «A man, a plan, a canal: Panama» نیز بررسی شوند.',
        points: [
            'روش دو اشاره‌گر: i از ابتدا و j از انتها؛ تا i < j مقایسه و سپس i++ و j--.',
            'نرمال‌سازی: با tolower و isalnum فقط حروف و ارقام را نگه می‌داریم تا فاصله و علائم مزاحم نشوند.',
            'پیچیدگی: O(n) زمان و در نسخهٔ نرمال‌شده O(n) حافظه اضافه.',
            'رشتهٔ خالی: پس از نرمال‌سازی رشتهٔ خالی پالاندورم در نظر گرفته می‌شود؛ در صورت نیاز این حالت را جدا سیاست‌گذاری کنید.',
            'روش جایگزین: معکوس کردن رشته و مقایسه؛ ساده اما نیازمند حافظهٔ اضافه است.',
            'کاربرد: اعتبارسنجی ورودی، بازی‌های کلمه‌ای و مسائل رشته‌ای.'
        ],
        table: {
            headers: ['ورودی', 'نرمال‌شده', 'پالاندورم؟'],
            rows: [
                ['racecar', 'racecar', 'بله'],
                ['Hello', 'hello', 'خیر'],
                ['Madam', 'madam', 'بله'],
                ['A man, a plan, a canal: Panama', 'amanaplanacanalpanama', 'بله'],
                ['C++', 'c', 'بله']
            ]
        },
        code: {
            caption: 'بررسی پالاندورم با دو اشاره‌گر و نادیده‌گرفتن علائم',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isPalindrome(const string& text)
{
    string cleaned;
    for (char ch : text)
    {
        unsigned char uch = static_cast<unsigned char>(ch);
        if (isalnum(uch))
        {
            cleaned += static_cast<char>(tolower(uch));
        }
    }

    int left = 0;
    int right = static_cast<int>(cleaned.size()) - 1;

    while (left < right)
    {
        if (cleaned[left] != cleaned[right])
        {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int main()
{
    cout << boolalpha;
    cout << "racecar: " << isPalindrome("racecar") << '\\n';
    cout << "Hello: " << isPalindrome("Hello") << '\\n';
    cout << "Madam: " << isPalindrome("Madam") << '\\n';
    cout << "A man, a plan, a canal: Panama: "
         << isPalindrome("A man, a plan, a canal: Panama") << '\\n';
    cout << "C++: " << isPalindrome("C++") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `racecar: true
Hello: false
Madam: true
A man, a plan, a canal: Panama: true
C++: true`
        },
        tip: 'قبل از بررسی مشخص کنید که آیا فاصله، علائم و بزرگی/کوچکی حروف باید نادیده گرفته شوند یا نه؛ پاسخ این سؤال روی نتیجه اثر دارد. برای رشته‌های یونیکد غیر ASCII، isalnum و tolower فقط بخشی از کاراکترها را درست مدیریت می‌کنند و به کتابخانهٔ یونیکد نیاز خواهید داشت.'
    },
    {
        id: 'cpp-check-anagram',
        num: '86',
        title: 'C++ Check Anagram',
        group: 'C++ How To',
        summary: 'دو رشته آناگرام هستند اگر با جابه‌جایی حروفشان بتوان یکی را به دیگری تبدیل کرد؛ یعنی تعداد تکرار هر حرف در آن‌ها برابر باشد. مثل listen و silent. روش بهینه استفاده از آرایهٔ شمارش ۲۶ حرفی است که در آن تعداد حروف رشتهٔ اول را افزایش و رشتهٔ دوم را کاهش می‌دهیم. فاصله‌ها و علائم نادیده گرفته می‌شوند.',
        points: [
            'تعریف: دو رشته با طول یکسان پس از نرمال‌سازی و شمارش برابر حروف.',
            'نرمال‌سازی: حروف کوچک شوند و فقط حروف الفبا در نظر گرفته شوند (isalpha).',
            'شمارش: آرایهٔ int counts[26] = {}؛ برای هر حرف counts[ch - \'a\']++ و در رشتهٔ دوم --.',
            'بررسی نهایی: اگر همهٔ خانه‌ها صفر باشند آناگرام هستند.',
            'طول نامساوی: پس از نرمال‌سازی اگر طول‌ها فرق کند سریعاً false برگردانید.',
            'روش ساده: sort کردن هر دو رشته و مقایسه؛ O(n log n) در برابر O(n) روش شمارش.',
            'کاربرد: بازی‌های کلمه‌ای، تشخیص تغییر حروف و مسائل رشته‌ای.'
        ],
        table: {
            headers: ['رشتهٔ اول', 'رشتهٔ دوم', 'آناگرام؟', 'دلیل'],
            rows: [
                ['listen', 'silent', 'بله', 'شمارش یکسان'],
                ['hello', 'bello', 'خیر', 'h و b متفاوت'],
                ['Dormitory', 'Dirty room', 'بله', 'پس از حذف فاصله'],
                ['abc', 'ab', 'خیر', 'طول متفاوت'],
                ['aab', 'abb', 'خیر', 'تعداد a و b متفاوت']
            ]
        },
        code: {
            caption: 'بررسی آناگرام با شمارش فراوانی حروف',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <array>
#include <cctype>
using namespace std;

string normalize(const string& text)
{
    string result;
    for (char ch : text)
    {
        unsigned char uch = static_cast<unsigned char>(ch);
        if (isalpha(uch))
        {
            result += static_cast<char>(tolower(uch));
        }
    }
    return result;
}

bool isAnagram(const string& first, const string& second)
{
    string a = normalize(first);
    string b = normalize(second);

    if (a.size() != b.size()) return false;

    array<int, 26> counts{};
    for (char ch : a) counts[ch - 'a']++;
    for (char ch : b) counts[ch - 'a']--;

    for (int count : counts)
    {
        if (count != 0) return false;
    }
    return true;
}

int main()
{
    cout << boolalpha;
    cout << "listen / silent: " << isAnagram("listen", "silent") << '\\n';
    cout << "hello / bello: " << isAnagram("hello", "bello") << '\\n';
    cout << "Dormitory / Dirty room: " << isAnagram("Dormitory", "Dirty room") << '\\n';
    cout << "abc / ab: " << isAnagram("abc", "ab") << '\\n';
    cout << "aab / abb: " << isAnagram("aab", "abb") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `listen / silent: true
hello / bello: false
Dormitory / Dirty room: true
abc / ab: false
aab / abb: false`
        },
        tip: 'اگر رشته‌ها فقط حروف کوچک انگلیسی باشند می‌توانید نرمال‌سازی را حذف کنید؛ اما در ورودی واقعی همیشه بزرگی/کوچکی و فاصله را در نظر بگیرید. برای متن‌های غیرانگلیسی، آرایهٔ ۲۶تایی کافی نیست و باید از map<char,int> یا نگاشت یونیکد استفاده نمایید.'
    },
    {
        id: 'cpp-split-a-string',
        num: '87',
        title: 'C++ Split a String',
        group: 'C++ How To',
        summary: 'C++ تابع split داخلی برای رشته ندارد اما با istringstream و getline می‌توان رشته را بر اساس فاصله یا یک جداکنندهٔ دلخواه تقسیم کرد. حالت اول کلمه‌ها را با عملگر >> جدا می‌کند و حالت دوم با getline(stream, token, delimiter) تا رسیدن به جداکننده پیش می‌رود. نتیجه معمولاً در vector<string> ذخیره می‌شود.',
        points: [
            'تقسیم بر اساس فاصله: istringstream stream(text); while (stream >> word) ...',
            'تقسیم با جداکننده: while (getline(stream, token, \',\')) result.push_back(token);',
            'جداکنندهٔ چندکاراکتری: getline فقط یک char می‌گیرد؛ برای رشتهٔ جداکننده باید جستجو با find انجام داد.',
            'بخش‌های خالی: برای "a,,b" با جداکنندهٔ کاما، بخش خالی نیز به دست می‌آید؛ در صورت نیاز فیلتر کنید.',
            'حفظ جداکننده: اگر جداکننده‌ها باید حفظ شوند، از پارامترهای اضافه یا منطق دستی استفاده کنید.',
            'کاربرد: پردازش CSV، پارس ورودی خط فرمان و تجزیهٔ متن.'
        ],
        table: {
            headers: ['نیاز', 'روش', 'نکته'],
            rows: [
                ['کلمات با فاصله', 'operator>> روی istringstream', 'فاصله‌های اضافه نادیده'],
                ['جداکنندهٔ یک کاراکتری', 'getline(stream, token, \',\')', 'جداکننده حذف می‌شود'],
                ['جداکنندهٔ رشته‌ای', 'text.find(delimiter)', 'نیاز به حلقه و substr'],
                ['حفظ بخش‌های خالی', 'getline', 'بخش خالی هم token می‌شود'],
                ['ذخیره', 'vector<string>', 'قابل پیمایش و مرتب‌سازی']
            ]
        },
        code: {
            caption: 'تقسیم رشته بر اساس فاصله و کاما',
            lang: 'cpp',
            source: `#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;

vector<string> splitByDelimiter(const string& text, char delimiter)
{
    vector<string> parts;
    istringstream stream(text);
    string token;

    while (getline(stream, token, delimiter))
    {
        parts.push_back(token);
    }
    return parts;
}

int main()
{
    string sentence = "C++ is fun to learn";
    istringstream wordsStream(sentence);
    string word;

    cout << "Words:";
    while (wordsStream >> word)
    {
        cout << " [" << word << "]";
    }
    cout << '\\n';

    string csv = "red,green,blue,yellow";
    vector<string> colors = splitByDelimiter(csv, ',');

    cout << "Colors:";
    for (const string& color : colors)
    {
        cout << " [" << color << "]";
    }
    cout << '\\n';
    cout << "Count: " << colors.size() << '\\n';

    vector<string> emptyParts = splitByDelimiter("a,,b", ',');
    cout << "Parts of a,,b: " << emptyParts.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Words: [C++] [is] [fun] [to] [learn]
Colors: [red] [green] [blue] [yellow]
Count: 4
Parts of a,,b: 3`
        },
        tip: 'اگر جداکننده رشته‌ای چندکاراکتری است، getline مناسب نیست؛ با text.find(delim, start) و substr حلقه بزنید. هنگام پردازش CSV واقعی، نقل‌قول‌ها، فیلدهای چندخطی و کاراکترهای فرار را نیز در نظر بگیرید و در صورت نیاز از کتابخانهٔ تخصصی CSV استفاده کنید.'
    },
    {
        id: 'cpp-remove-whitespace',
        num: '88',
        title: 'C++ Remove Whitespace',
        group: 'C++ How To',
        summary: 'برای حذف همهٔ فاصله‌ها، تب‌ها و خطوط جدید از یک رشته، کاراکترها را پیمایش می‌کنیم و فقط کاراکترهای غیرفاصله را به رشتهٔ نتیجه اضافه می‌کنیم. تابع isspace از <cctype> فاصله، تب، خط جدید، بازگشت خط و برخی کاراکترهای دیگر را تشخیص می‌دهد.',
        points: [
            'تشخیص فاصله: isspace(static_cast<unsigned char>(ch)) برای space، tab، newline و ...',
            'ساخت نتیجه: string result; if (!isspace(...)) result += ch;',
            'حفظ ترتیب: کاراکترهای غیرفاصله به همان ترتیب اصلی می‌آیند.',
            'تفاوت با trim: اینجا همهٔ فاصله‌ها حذف می‌شوند؛ trim فقط ابتدا و انتها را پاک می‌کند.',
            'نسخهٔ درجا: با erase و remove_if در <algorithm> نیز می‌توان بدون رشتهٔ کمکی انجام داد.',
            'کاربرد: تمیزکاری ورودی، نرمال‌سازی کد یا مقایسهٔ رشته‌ها بدون فاصله.'
        ],
        table: {
            headers: ['رشتهٔ ورودی', 'خروجی', 'توضیح'],
            rows: [
                ['  Hello   World  ', 'HelloWorld', 'حذف همهٔ فاصله‌ها'],
                ['C++\\tProgramming\\n', 'C++Programming', 'تب و خط جدید هم حذف'],
                ['a b c', 'abc', 'ترتیب حفظ می‌شود'],
                ['   ', '', 'رشتهٔ خالی'],
                ['NoSpaces', 'NoSpaces', 'بدون تغییر']
            ]
        },
        code: {
            caption: 'حذف همهٔ کاراکترهای فاصله با isspace',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

string removeWhitespace(const string& text)
{
    string result;
    result.reserve(text.size());

    for (char ch : text)
    {
        if (!isspace(static_cast<unsigned char>(ch)))
        {
            result += ch;
        }
    }
    return result;
}

int main()
{
    cout << '"' << removeWhitespace("  Hello   World  ") << '"' << '\\n';
    cout << '"' << removeWhitespace("C++\\tProgramming\\n") << '"' << '\\n';
    cout << '"' << removeWhitespace("a b c") << '"' << '\\n';
    cout << '"' << removeWhitespace("   ") << '"' << '\\n';
    cout << '"' << removeWhitespace("NoSpaces") << '"' << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `"HelloWorld"
"C++Programming"
"abc"
""
"NoSpaces"`
        },
        tip: 'اگر به‌جای حذف کامل می‌خواهید فاصله‌های متوالی به یک فاصله تبدیل شوند، هنگام پیمایش فقط وقتی فاصلهٔ قبلی نبوده یک space اضافه کنید. برای trim کردن ابتدا و انتهای رشته، مکان اولین و آخرین کاراکتر غیرفاصله را پیدا و substr بگیرید.'
    },
    {
        id: 'cpp-count-character-frequency',
        num: '89',
        title: 'C++ Count Character Frequency',
        group: 'C++ How To',
        summary: 'برای شمارش تکرار هر کاراکتر در یک رشته، از map<char, int> استفاده می‌کنیم که هر کاراکتر را به تعداد تکرارش نگاشت می‌کند. map ترتیب کاراکترها را بر اساس کد آن‌ها حفظ می‌کند و عملگر [] در صورت نبود کلید آن را با مقدار صفر می‌سازد. این الگو برای شمارش هر نوع کلید دیگری نیز قابل استفاده است.',
        points: [
            'تعریف: map<char, int> frequency; با #include <map>.',
            'شمارش: for (char ch : text) frequency[ch]++;',
            'پیمایش: for (const auto& entry : frequency) با entry.first کاراکتر و entry.second تعداد.',
            'حذف فاصله‌ها: اگر فاصله نباید شمرده شود، قبل از شمارش بررسی isspace اضافه کنید.',
            'حروف بزرگ و کوچک: map به بزرگی/کوچکی حساس است؛ برای ادغام، به lowercase تبدیل کنید.',
            'پیچیدگی: O(n log k) با map؛ با unordered_map میانگین O(n) اما بدون ترتیب.',
            'کاربرد: تحلیل متن، فشرده‌سازی، بررسی پالاندورم و آناگرام.'
        ],
        table: {
            headers: ['کاراکتر در programming', 'تعداد'],
            rows: [
                ['a', '1'],
                ['g', '2'],
                ['i', '1'],
                ['m', '2'],
                ['n', '1'],
                ['o', '1'],
                ['p', '1'],
                ['r', '2']
            ]
        },
        code: {
            caption: 'شمارش فراوانی کاراکترها با map',
            lang: 'cpp',
            source: `#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
    string text = "programming";
    map<char, int> frequency;

    for (char ch : text)
    {
        frequency[ch]++;
    }

    cout << "Text: " << text << '\\n';
    for (const auto& entry : frequency)
    {
        cout << entry.first << ": " << entry.second << '\\n';
    }

    cout << "Different characters: " << frequency.size() << '\\n';
    cout << "Count of r: " << frequency['r'] << '\\n';
    cout << "Count of z (inserted): " << frequency['z'] << '\\n';
    cout << "Size after lookup: " << frequency.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Text: programming
a: 1
g: 2
i: 1
m: 2
n: 1
o: 1
p: 1
r: 2
Different characters: 8
Count of r: 2
Count of z (inserted): 0
Size after lookup: 9`
        },
        tip: 'استفاده از frequency[\'z\'] برای خواندن، کلید جدید با مقدار صفر می‌سازد و اندازهٔ map را تغییر می‌دهد؛ اگر نمی‌خواهید این اتفاق بیفتد از find یا count استفاده کنید. برای متن‌های بزرگ و بدون نیاز به ترتیب، unordered_map سریع‌تر است و در صورت نیاز می‌توانید کلیدها را برای چاپ مرتب کنید.'
    },
    {
        id: 'cpp-sum-of-array-elements',
        num: '90',
        title: 'C++ Sum of Array Elements',
        group: 'C++ How To',
        summary: 'برای جمع عناصر یک آرایه یا vector، همهٔ عناصر را پیمایش کرده و به متغیر sum اضافه می‌کنیم. تابع std::accumulate در <numeric> همین کار را در یک خط با مقدار اولیهٔ ۰ انجام می‌دهد. برای جلوگیری از سرریز در مجموعه‌های بزرگ، نوع متغیر مجموع را متناسب با مقادیر انتخاب کنید.',
        points: [
            'حلقه: int sum = 0; for (int value : numbers) sum += value;',
            'accumulate: accumulate(numbers.begin(), numbers.end(), 0) از <numeric>.',
            'مقدار اولیه: نوع مقدار اولیه (مثلاً 0LL) نوع نتیجه را تعیین می‌کند و از سرریز جلوگیری می‌کند.',
            'آرایهٔ خالی: مجموع ۰ است و هیچ خطایی رخ نمی‌دهد.',
            'آرایهٔ خام: با اشاره‌گر شروع و پایان یا range-based for پیمایش کنید.',
            'کاربرد: آمار، میانگین، محاسبهٔ صورتحساب و مسائل تجمعی.'
        ],
        table: {
            headers: ['ورودی', 'روش', 'خروجی'],
            rows: [
                ['{10, 20, 30, 40}', 'حلقه یا accumulate', '100'],
                ['{}', 'حلقه', '0'],
                ['{5}', 'accumulate', '5'],
                ['{-4, 4}', 'accumulate', '0'],
                ['آرایهٔ خام {1, 2, 3}', 'range-based for', '6']
            ]
        },
        code: {
            caption: 'جمع عناصر vector با حلقه و accumulate',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

int sumWithLoop(const vector<int>& numbers)
{
    long long sum = 0;
    for (int value : numbers)
    {
        sum += value;
    }
    return static_cast<int>(sum);
}

int main()
{
    vector<int> numbers = { 10, 20, 30, 40 };

    cout << "Loop sum: " << sumWithLoop(numbers) << '\\n';
    cout << "Accumulate: " << accumulate(numbers.begin(), numbers.end(), 0) << '\\n';
    cout << "Long long sum: " << accumulate(numbers.begin(), numbers.end(), 0LL) << '\\n';

    vector<int> empty;
    cout << "Empty sum: " << accumulate(empty.begin(), empty.end(), 0) << '\\n';

    int raw[] = { 1, 2, 3 };
    int rawSum = 0;
    for (int value : raw) rawSum += value;
    cout << "Raw array sum: " << rawSum << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Loop sum: 100
Accumulate: 100
Long long sum: 100
Empty sum: 0
Raw array sum: 6`
        },
        tip: 'در accumulate نوع مقدار اولیه بسیار مهم است: اگر 0 بدهید و عناصر double باشند، بخش اعشاری از دست می‌رود؛ مقدار اولیه را 0.0 بگذارید. برای داده‌های بزرگ هم از 0LL یا 0.0L استفاده کنید تا سرریز رخ ندهد.'
    },
    {
        id: 'cpp-find-array-average',
        num: '91',
        title: 'C++ Find Array Average',
        group: 'C++ How To',
        summary: 'میانگین آرایه برابر مجموع عناصر تقسیم بر تعداد آن‌هاست. نکتهٔ کلیدی تبدیل صحیح به اعشاری قبل از تقسیم است تا تقسیم صحیح بخش اعشاری را حذف نکند. حالت آرایهٔ خالی باید جداگانه مدیریت شود چون تقسیم بر صفر ممکن نیست.',
        points: [
            'فرمول: average = sum / count',
            'تبدیل نوع: static_cast<double>(sum) / numbers.size() برای جلوگیری از تقسیم صحیح.',
            'آرایهٔ خالی: قبل از تقسیم بررسی کنید size() == 0 و مقدار مشخص یا خطا برگردانید.',
            'accumulate: می‌توان مجموع را با accumulate با مقدار اولیهٔ 0.0 محاسبه کرد.',
            'قالب‌بندی: برای نمایش تعداد ارقام اعشار از fixed و setprecision استفاده کنید.',
            'کاربرد: گزارش نمرات، آمار فروش و تحلیل داده‌ها.'
        ],
        table: {
            headers: ['داده', 'مجموع', 'میانگین'],
            rows: [
                ['{10, 20, 30, 40}', '100', '25'],
                ['{1, 2}', '3', '1.5'],
                ['{5}', '5', '5'],
                ['{}', '0', 'نامعین'],
                ['{-2, 2}', '0', '0']
            ]
        },
        code: {
            caption: 'محاسبهٔ میانگین با بررسی آرایهٔ خالی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

double findAverage(const vector<int>& numbers, bool& valid)
{
    if (numbers.empty())
    {
        valid = false;
        return 0.0;
    }

    valid = true;
    int sum = accumulate(numbers.begin(), numbers.end(), 0);
    return static_cast<double>(sum) / numbers.size();
}

int main()
{
    bool ok = false;

    vector<int> a = { 10, 20, 30, 40 };
    cout << "Average 1: " << findAverage(a, ok) << '\\n';

    vector<int> b = { 1, 2 };
    cout << "Average 2: " << findAverage(b, ok) << '\\n';

    vector<int> empty;
    double result = findAverage(empty, ok);
    cout << boolalpha << "Empty valid: " << ok << ", value: " << result << '\\n';

    cout << boolalpha << "After valid: " << ok << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Average 1: 25
Average 2: 1.5
Empty valid: false, value: 0
After valid: false`
        },
        tip: 'اگر sum از نوع int باشد، تقسیم آن بر size_t ممکن است به نوع بی‌علامت تبدیل شود و نتایج عجیب بدهد؛ همیشه قبل از تقسیم به double تبدیل کنید. در برنامه‌های واقعی بهتر است به‌جای پارامتر خروجی bool، تابع را طوری طراحی کنید که حالت نامعتبر را با optional یا استثنا مشخص کند.'
    },
    {
        id: 'cpp-sort-an-array',
        num: '92',
        title: 'C++ Sort an Array',
        group: 'C++ How To',
        summary: 'الگوریتم std::sort در <algorithm> آرایه یا vector را به‌طور پیش‌فرض صعودی مرتب می‌کند و پیچیدگی O(n log n) دارد. با پاس دادن greater<int>() یا یک lambda می‌توان ترتیب نزولی یا سفارشی ساخت. برای آرایه‌های خام از اشاره‌گر شروع و پایان استفاده می‌شود.',
        points: [
            'صعودی: sort(v.begin(), v.end());',
            'نزولی: sort(v.begin(), v.end(), greater<int>()); نیازمند <functional>.',
            'سفارشی: sort(v.begin(), v.end(), [](int a, int b) { return a > b; });',
            'آرایهٔ خام: sort(arr, arr + n); که arr به اشاره‌گر اولین عنصر تبدیل می‌شود.',
            'پایداری: sort ممکن است ترتیب عناصر مساوی را حفظ نکند؛ برای حفظ آن stable_sort استفاده کنید.',
            'کاربرد: گزارش‌ها، رتبه‌بندی، حذف تکراری‌ها و آماده‌سازی برای جستجوی دودویی.'
        ],
        table: {
            headers: ['نوع مرتب‌سازی', 'کد', 'خروجی برای {5,2,9,1,5,6}'],
            rows: [
                ['صعودی', 'sort(v.begin(), v.end())', '1 2 5 5 6 9'],
                ['نزولی', 'sort(..., greater<int>())', '9 6 5 5 2 1'],
                ['Lambda', 'sort(..., [](int a,int b){return a<b;})', '1 2 5 5 6 9'],
                ['آرایهٔ خام', 'sort(arr, arr + n)', 'مرتب صعودی']
            ]
        },
        code: {
            caption: 'مرتب‌سازی صعودی و نزولی vector و آرایهٔ خام',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <functional>
using namespace std;

void print(const string& label, const vector<int>& values)
{
    cout << label << ": ";
    for (int value : values) cout << value << ' ';
    cout << '\\n';
}

int main()
{
    vector<int> numbers = { 5, 2, 9, 1, 5, 6 };
    print("Original", numbers);

    vector<int> ascending = numbers;
    sort(ascending.begin(), ascending.end());
    print("Ascending", ascending);

    vector<int> descending = numbers;
    sort(descending.begin(), descending.end(), greater<int>());
    print("Descending", descending);

    vector<int> lambdaSorted = numbers;
    sort(lambdaSorted.begin(), lambdaSorted.end(),
        [](int a, int b) { return a < b; });
    print("Lambda", lambdaSorted);

    int raw[] = { 4, 2, 8, 1 };
    sort(raw, raw + 4);
    cout << "Raw: ";
    for (int value : raw) cout << value << ' ';
    cout << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Original: 5 2 9 1 5 6 
Ascending: 1 2 5 5 6 9 
Descending: 9 6 5 5 2 1 
Lambda: 1 2 5 5 6 9 
Raw: 1 2 4 8 `
        },
        tip: 'comparator باید ترتیب اکید ضعیف را رعایت کند؛ یعنی برای مقایسهٔ a با b هرگز از <= یا >= استفاده نکنید چون رفتار تعریف‌نشده رخ می‌دهد. برای مرتب‌سازی struct بر اساس یک فیلد، lambda بنویسید که مقدار آن فیلد را مقایسه کند.'
    },
    {
        id: 'cpp-find-smallest-element',
        num: '93',
        title: 'C++ Find Smallest Element',
        group: 'C++ How To',
        summary: 'برای یافتن کوچک‌ترین عنصر آرایه، می‌توان با یک پیمایش مقدار کمینه را نگه داشت یا از min_element در <algorithm> استفاده کرد. مقدار اولیهٔ کمینه را از اولین عنصر بگیرید نه از صفر یا عدد بزرگ دلخواه، تا اعداد منفی نیز درست کار کنند. آرایهٔ خالی کمینه ندارد و باید جدا بررسی شود.',
        points: [
            'روش حلقه: minValue = numbers[0]; سپس برای هر عنصر if (value < minValue) minValue = value;',
            'روش آماده: *min_element(numbers.begin(), numbers.end());',
            'مقدار اولیه: استفاده از اولین عنصر از خطای کمینه‌شدن با صفر برای اعداد مثبت جلوگیری می‌کند.',
            'آرایهٔ خالی: min_element روی بازهٔ خالی end() را برمی‌گرداند؛ قبل از dereference بررسی کنید.',
            'پیچیدگی: O(n) برای هر دو روش.',
            'محدوده: کمینه را در متغیری هم‌نوع یا بزرگ‌تر نگه دارید و در صورت نیاز از long long استفاده کنید.'
        ],
        table: {
            headers: ['داده', 'کمینه', 'نکته'],
            rows: [
                ['{7, 3, 9, 1, 4}', '1', 'حالت عادی'],
                ['{5}', '5', 'تک عنصر'],
                ['{-8, -2, -5}', '-8', 'همه منفی'],
                ['{}', 'نامعین', 'نیاز به بررسی'],
                ['{2, 2, 2}', '2', 'همه برابر']
            ]
        },
        code: {
            caption: 'یافتن کمینه با حلقه و min_element',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int findSmallest(const vector<int>& numbers)
{
    int smallest = numbers[0];
    for (int value : numbers)
    {
        if (value < smallest)
        {
            smallest = value;
        }
    }
    return smallest;
}

int main()
{
    vector<int> numbers = { 7, 3, 9, 1, 4 };
    cout << "Loop min: " << findSmallest(numbers) << '\\n';
    cout << "Algorithm min: "
         << *min_element(numbers.begin(), numbers.end()) << '\\n';

    vector<int> single = { 5 };
    cout << "Single: " << findSmallest(single) << '\\n';

    vector<int> negatives = { -8, -2, -5 };
    cout << "Negatives min: "
         << *min_element(negatives.begin(), negatives.end()) << '\\n';

    vector<int> empty;
    if (empty.empty())
    {
        cout << "Empty: no minimum" << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Loop min: 1
Algorithm min: 1
Single: 5
Negatives min: -8
Empty: no minimum`
        },
        tip: 'هرگز فرض نکنید آرایه غیرخالی است؛ توابعی که مستقیم numbers[0] را می‌خوانند روی vector خالی رفتار تعریف‌نشده دارند. اگر تابع عمومی می‌نویسید، حالت خالی را مستند یا بررسی کنید. برای یافتن هم‌زمان کمینه و بیشینه می‌توانید از minmax_element استفاده کنید.'
    },
    {
        id: 'cpp-find-largest-element',
        num: '94',
        title: 'C++ Find Largest Element',
        group: 'C++ How To',
        summary: 'یافتن بزرگ‌ترین عنصر شبیه یافتن کمینه است: یک پیمایش با نگه‌داشتن بیشینه یا استفاده از max_element. مقدار اولیه را از اولین عنصر بگیرید تا برای همهٔ اعداد منفی هم درست عمل کند. این مسئله تمرین خوبی برای حلقه، شرط و کار با الگوریتم‌های STL است.',
        points: [
            'روش حلقه: largest = numbers[0]; if (value > largest) largest = value;',
            'روش آماده: *max_element(numbers.begin(), numbers.end());',
            'اعداد منفی: اگر مقدار اولیه را ۰ بگذارید، بیشینهٔ اعداد منفی اشتباهاً ۰ می‌شود؛ از اولین عنصر شروع کنید.',
            'آرایهٔ خالی: max_element روی بازهٔ خالی end() برمی‌گرداند و نباید dereference شود.',
            'پیچیدگی: O(n) و حافظهٔ اضافهٔ O(1).',
            'کاربرد: بالاترین نمره، گران‌ترین کالا و بیشترین مقدار در گزارش‌ها.'
        ],
        table: {
            headers: ['داده', 'بیشینه'],
            rows: [
                ['{7, 3, 9, 1, 4}', '9'],
                ['{5}', '5'],
                ['{-8, -2, -5}', '-2'],
                ['{2, 2, 2}', '2'],
                ['{10, 20, 30}', '30']
            ]
        },
        code: {
            caption: 'یافتن بیشینه با حلقه و max_element',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int findLargest(const vector<int>& numbers)
{
    int largest = numbers[0];
    for (int value : numbers)
    {
        if (value > largest)
        {
            largest = value;
        }
    }
    return largest;
}

int main()
{
    vector<int> numbers = { 7, 3, 9, 1, 4 };
    cout << "Loop max: " << findLargest(numbers) << '\\n';
    cout << "Algorithm max: "
         << *max_element(numbers.begin(), numbers.end()) << '\\n';

    vector<int> negatives = { -8, -2, -5 };
    cout << "Negatives max: " << findLargest(negatives) << '\\n';

    vector<int> empty;
    if (empty.empty())
    {
        cout << "Empty: no maximum" << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Loop max: 9
Algorithm max: 9
Negatives max: -2
Empty: no maximum`
        },
        tip: 'اگر تابع شما باید آرایهٔ خالی را هم پشتیبانی کند، آن را به‌صورت صریح بررسی کنید یا قرارداد تابع را مستند نمایید. در کد مدرن C++ ترجیحاً max_element را به کار ببرید چون نامش قصد را روشن می‌کند و کمتر مستعد خطای مقدار اولیه است.'
    },
    {
        id: 'cpp-second-largest-array',
        num: '95',
        title: 'C++ Second Largest Array',
        group: 'C++ How To',
        summary: 'دومین بزرگ‌ترین عنصر آرایه را می‌توان با یک پیمایش پیدا کرد: بزرگ‌ترین و دومین بزرگ‌ترین را هم‌زمان نگه می‌داریم. تعریف دقیق «دومین» مهم است؛ در این درس منظور دومین مقدار متمایز است، بنابراین عناصر تکراری بزرگ‌ترین مقدار را دوباره به حساب نمی‌آوریم. حالت‌هایی مثل آرایهٔ کمتر از دو عنصر یا همهٔ عناصر برابر باید صریحاً مدیریت شوند.',
        points: [
            'دو متغیر: largest و secondLargest با مقدار اولیهٔ LLONG_MIN.',
            'به‌روزرسانی: اگر x > largest باشد second = largest و largest = x؛ در غیر این صورت اگر x < largest و x > second باشد second = x.',
            'عناصر تکراری: شرط x < largest باعث می‌شود بزرگ‌ترین تکراری به‌عنوان دومین ثبت نشود.',
            'حالت ناموجود: اگر second همچنان LLONG_MIN باشد، دومین بزرگ‌ترین وجود ندارد.',
            'اعداد منفی: استفاده از LLONG_MIN به‌جای صفر باعث می‌شود آرایهٔ همه‌منفی درست کار کند.',
            'پیچیدگی: O(n) زمان و O(1) حافظه؛ روش مرتب‌سازی O(n log n) است.'
        ],
        table: {
            headers: ['آرایه', 'بزرگ‌ترین', 'دومین بزرگ‌ترین متمایز'],
            rows: [
                ['{10, 5, 8, 20, 20}', '20', '10'],
                ['{-3, -1, -2}', '-1', '-2'],
                ['{7}', '7', 'وجود ندارد'],
                ['{5, 5}', '5', 'وجود ندارد'],
                ['{1, 3, 2}', '3', '2']
            ]
        },
        code: {
            caption: 'یافتن دومین بزرگ‌ترین متمایز با یک پیمایش',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <climits>
#include <string>
using namespace std;

long long secondLargest(const vector<long long>& numbers, bool& found)
{
    long long largest = LLONG_MIN;
    long long second = LLONG_MIN;

    for (long long value : numbers)
    {
        if (value > largest)
        {
            second = largest;
            largest = value;
        }
        else if (value < largest && value > second)
        {
            second = value;
        }
    }

    found = (second != LLONG_MIN);
    return second;
}

void printResult(const vector<long long>& numbers)
{
    bool found = false;
    long long result = secondLargest(numbers, found);

    cout << "Second largest: ";
    if (found)
    {
        cout << result;
    }
    else
    {
        cout << "not found";
    }
    cout << '\\n';
}

int main()
{
    printResult({ 10, 5, 8, 20, 20 });
    printResult({ 5, 5 });
    printResult({ -3, -1, -2 });
    printResult({ 7 });
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Second largest: 10
Second largest: not found
Second largest: -2
Second largest: not found`
        },
        tip: 'قبل از مصاحبه یا پیاده‌سازی مشخص کنید که «دومین بزرگ‌ترین» با احتساب تکرار است یا متمایز؛ پاسخ این دو تعریف متفاوت می‌شود. همچنین دقت کنید اگر مقادیر واقعاً LLONG_MIN باشند، استفاده از آن به‌عنوان نشانگر ناموجود مبهم است و در چنین حالتی بهتر است از bool جداگانه یا optional استفاده کنید.'
    },
    {
        id: 'cpp-min-and-max-array',
        num: '96',
        title: 'C++ Min and Max in Array',
        group: 'C++ How To',
        summary: 'اگر هم‌زمان به کمینه و بیشینهٔ آرایه نیاز دارید، می‌توانید با یک پیمایش هر دو را به‌روز کنید یا از minmax_element در <algorithm> استفاده نمایید که یک جفت تکرارکننده برمی‌گرداند. این روش از دو پیمایش جدا سریع‌تر است و کد را کوتاه‌تر می‌کند.',
        points: [
            'std::minmax_element: auto result = minmax_element(v.begin(), v.end());',
            'دسترسی: *result.first کمینه و *result.second بیشینه است.',
            'تک‌پیمایش دستی: هر عنصر را با کمینه و بیشینهٔ فعلی مقایسه کنید.',
            'آرایهٔ خالی: result.first و result.second هر دو end() هستند؛ قبل از دسترسی بررسی کنید.',
            'مجموعهٔ تک‌عضوی: کمینه و بیشینه هر دو همان عنصرند.',
            'پیچیدگی: O(n) زمان و O(1) حافظه.'
        ],
        table: {
            headers: ['آرایه', 'کمینه', 'بیشینه'],
            rows: [
                ['{4, 1, 9, 2, 7}', '1', '9'],
                ['{-5, -1, -8}', '-8', '-1'],
                ['{5}', '5', '5'],
                ['{}', 'نامعین', 'نامعین'],
                ['{2, 2, 2}', '2', '2']
            ]
        },
        code: {
            caption: 'کمینه و بیشینه با minmax_element',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void printMinMax(const vector<int>& numbers)
{
    if (numbers.empty())
    {
        cout << "Empty: no min or max" << '\\n';
        return;
    }

    auto result = minmax_element(numbers.begin(), numbers.end());
    cout << "Min: " << *result.first << ", Max: " << *result.second << '\\n';
}

int main()
{
    printMinMax({ 4, 1, 9, 2, 7 });
    printMinMax({ -5, -1, -8 });
    printMinMax({ 5 });
    printMinMax({});
    printMinMax({ 2, 2, 2 });
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Min: 1, Max: 9
Min: -8, Max: -1
Min: 5, Max: 5
Empty: no min or max
Min: 2, Max: 2`
        },
        tip: 'اگر کد را برای آرایهٔ خام می‌نویسید، از arr و arr + size به‌عنوان بازه استفاده کنید. برای داده‌های بزرگ یا محاسبات موازی، تک‌پیمایش دستی می‌تواند کش‌دوست‌تر باشد؛ اما در بیشتر برنامه‌ها minmax_element هم خواناست و هم کافی است.'
    },
    {
        id: 'cpp-merge-two-arrays',
        num: '97',
        title: 'C++ Merge Two Arrays',
        group: 'C++ How To',
        summary: 'ادغام دو آرایه یعنی قرار دادن همهٔ عناصر آن‌ها در یک آرایهٔ جدید. اگر هر دو آرایه از قبل مرتب باشند، std::merge در O(n+m) نتیجهٔ مرتب می‌دهد. اگر نامرتب باشند، می‌توان عناصر را کنار هم قرار داد و سپس sort کرد یا merge را پس از مرتب‌سازی ورودی‌ها به کار برد.',
        points: [
            'ظرف مقصد: vector<int> merged; merged.reserve(a.size() + b.size());',
            'ادغام مرتب: std::merge(a.begin(), a.end(), b.begin(), b.end(), back_inserter(merged));',
            'نامرتب: ابتدا کپی‌های مرتب بسازید و سپس merge کنید یا نتیجه را sort نمایید.',
            'تکرارها: merge عناصر تکراری را حفظ می‌کند؛ برای حذف آن‌ها از unique استفاده کنید.',
            'آرایهٔ خالی: ادغام با آرایهٔ خالی همان آرایهٔ دیگر را می‌دهد.',
            'کاربرد: ترکیب داده‌های دو منبع، مرتب‌سازی ادغامی و گزارش‌های ترکیبی.'
        ],
        table: {
            headers: ['آرایهٔ اول', 'آرایهٔ دوم', 'نتیجهٔ ادغام مرتب'],
            rows: [
                ['{1, 3, 5}', '{2, 4, 6}', '1 2 3 4 5 6'],
                ['{1, 2}', '{2, 3}', '1 2 2 3'],
                ['{}', '{4, 5}', '4 5'],
                ['{7}', '{}', '7'],
                ['{1, 4}', '{2, 3, 5}', '1 2 3 4 5']
            ]
        },
        code: {
            caption: 'ادغام دو آرایهٔ مرتب با std::merge',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <algorithm>
#include <iterator>
using namespace std;

int main()
{
    vector<int> first = { 1, 3, 5 };
    vector<int> second = { 2, 4, 6 };

    vector<int> merged;
    merged.reserve(first.size() + second.size());
    merge(first.begin(), first.end(),
          second.begin(), second.end(),
          back_inserter(merged));

    cout << "Merged: ";
    for (int value : merged) cout << value << ' ';
    cout << '\\n';
    cout << "Count: " << merged.size() << '\\n';

    vector<int> duplicated = { 1, 2, 2, 3 };
    vector<int> withDuplicates = { 2, 3, 4 };
    vector<int> all;
    merge(duplicated.begin(), duplicated.end(),
          withDuplicates.begin(), withDuplicates.end(),
          back_inserter(all));

    cout << "With duplicates: ";
    for (int value : all) cout << value << ' ';
    cout << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Merged: 1 2 3 4 5 6 
Count: 6
With duplicates: 1 2 2 2 3 3 4 `
        },
        tip: 'std::merge فقط زمانی نتیجهٔ مرتب می‌دهد که هر دو ورودی مرتب باشند؛ در غیر این صورت ابتدا آن‌ها را sort کنید. اگر می‌خواهید تکراری‌ها حذف شوند، پس از merge از unique و erase استفاده نمایید یا عناصر را در set بریزید.'
    },
    {
        id: 'cpp-remove-duplicates',
        num: '98',
        title: 'C++ Remove Duplicates',
        group: 'C++ How To',
        summary: 'برای حذف عناصر تکراری از آرایه دو رویکرد رایج وجود دارد: حفظ ترتیب اولیه با unordered_set و ساختن نتیجه، یا مرتب‌سازی و سپس unique کردن که ترتیب را تغییر می‌دهد اما حافظهٔ کمتری می‌خواهد. انتخاب روش به این بستگی دارد که آیا ترتیب اصلی مهم است یا نه.',
        points: [
            'حفظ ترتیب: unordered_set<int> seen؛ اگر seen.insert(x).second درست بود x را به نتیجه اضافه کنید.',
            'روش مرتب‌سازی: sort سپس erase(unique(...), end)؛ تکراری‌های مجاور حذف می‌شوند.',
            'پیچیدگی: روش هش میانگین O(n)، روش مرتب‌سازی O(n log n).',
            'حافظه: روش هش حافظهٔ اضافه O(n) دارد؛ روش مرتب‌سازی درجا است.',
            'ترتیب: روش هش ترتیب ورودی را حفظ می‌کند، روش مرتب‌سازی خروجی صعودی می‌دهد.',
            'کاربرد: پاک‌سازی داده، یکتاسازی شناسه‌ها و آماده‌سازی برای مجموعه‌ها.'
        ],
        table: {
            headers: ['روش', 'ترتیب', 'پیچیدگی', 'حافظهٔ اضافه'],
            rows: [
                ['unordered_set', 'حفظ ترتیب اولیه', 'میانگین O(n)', 'O(n)'],
                ['sort + unique', 'صعودی', 'O(n log n)', 'O(1) تقریبی'],
                ['set', 'صعودی', 'O(n log n)', 'O(n)'],
                ['دستی با حلقه', 'حفظ ترتیب', 'O(n²)', 'O(1)']
            ]
        },
        code: {
            caption: 'حذف تکراری‌ها با حفظ ترتیب اولیه',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <unordered_set>
#include <algorithm>
using namespace std;

vector<int> removeDuplicates(const vector<int>& input)
{
    unordered_set<int> seen;
    vector<int> result;
    result.reserve(input.size());

    for (int value : input)
    {
        if (seen.insert(value).second)
        {
            result.push_back(value);
        }
    }
    return result;
}

void print(const string& label, const vector<int>& values)
{
    cout << label << ": ";
    for (int value : values) cout << value << ' ';
    cout << '\\n';
}

int main()
{
    vector<int> numbers = { 4, 2, 4, 5, 2, 1, 5, 4 };
    print("Original", numbers);

    vector<int> uniqueNumbers = removeDuplicates(numbers);
    print("Unique", uniqueNumbers);
    cout << "Count: " << uniqueNumbers.size() << '\\n';

    vector<int> sorted = numbers;
    sort(sorted.begin(), sorted.end());
    sorted.erase(unique(sorted.begin(), sorted.end()), sorted.end());
    print("Sorted unique", sorted);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Original: 4 2 4 5 2 1 5 4 
Unique: 4 2 5 1 
Count: 4
Sorted unique: 1 2 4 5 `
        },
        tip: 'اگر ترتیب خروجی مهم نیست، روش sort + unique + erase ساده و بدون سربار هش است. اگر ترتیب اصلی مهم است، unordered_set انتخاب خوبی است؛ فقط توجه داشته باشید که برای انواع سفارشی باید تابع هش و عملگر تساوی تعریف شود.'
    },
    {
        id: 'cpp-find-duplicates',
        num: '99',
        title: 'C++ Find Duplicates',
        group: 'C++ How To',
        summary: 'برای یافتن عناصر تکراری، با یک unordered_set عناصر دیده‌شده را دنبال می‌کنیم؛ اگر عنصر قبلاً دیده شده باشد آن را به مجموعهٔ تکراری‌ها اضافه می‌کنیم. استفاده از مجموعه برای تکراری‌ها باعث می‌شود هر مقدار تکراری فقط یک بار در خروجی بیاید. برای خروجی قابل پیش‌بینی، نتیجه را مرتب می‌کنیم.',
        points: [
            'الگو: seen برای دیده‌شده‌ها و duplicates برای مقادیر تکراری.',
            'بررسی: if (seen.count(x)) duplicates.insert(x); else seen.insert(x);',
            'یکتایی خروجی: insert در مجموعه تضمین می‌کند مقدار تکراری چند بار چاپ نشود.',
            'ترتیب: unordered_set ترتیب ندارد؛ برای چاپ مرتب، مقادیر را در vector بریزید و sort کنید.',
            'پیچیدگی: میانگین O(n) زمان و O(n) حافظه.',
            'روش مرتب‌سازی: پس از sort، عناصر مجاور برابر را جمع کنید.',
            'کاربرد: پاک‌سازی داده، پیدا کردن شناسه‌های تکراری و بررسی یکتایی.'
        ],
        table: {
            headers: ['آرایه', 'تکراری‌ها', 'تعداد'],
            rows: [
                ['{1, 2, 3, 2, 4, 5, 1, 2}', '1, 2', '2'],
                ['{1, 2, 3}', '—', '0'],
                ['{4, 4, 4}', '4', '1'],
                ['{5, 1, 5, 1}', '1, 5', '2'],
                ['{}', '—', '0']
            ]
        },
        code: {
            caption: 'یافتن عناصر تکراری با unordered_set',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <unordered_set>
#include <algorithm>
using namespace std;

vector<int> findDuplicates(const vector<int>& numbers)
{
    unordered_set<int> seen;
    unordered_set<int> duplicates;

    for (int value : numbers)
    {
        if (seen.count(value) > 0)
        {
            duplicates.insert(value);
        }
        else
        {
            seen.insert(value);
        }
    }

    vector<int> result(duplicates.begin(), duplicates.end());
    sort(result.begin(), result.end());
    return result;
}

void print(const string& label, const vector<int>& values)
{
    cout << label << ": ";
    if (values.empty())
    {
        cout << "none";
    }
    else
    {
        for (int value : values) cout << value << ' ';
    }
    cout << '\\n';
}

int main()
{
    vector<int> numbers = { 1, 2, 3, 2, 4, 5, 1, 2 };
    vector<int> duplicates = findDuplicates(numbers);

    print("Duplicates", duplicates);
    cout << "Count: " << duplicates.size() << '\\n';

    print("No duplicates", findDuplicates({ 1, 2, 3 }));
    print("All same", findDuplicates({ 4, 4, 4 }));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Duplicates: 1 2 
Count: 2
No duplicates: none
All same: 4 `
        },
        tip: 'اگر می‌خواهید تعداد دفعات تکرار هر مقدار را هم بدانید، از map<int,int> یا unordered_map<int,int> برای شمارش استفاده کنید و سپس کلیدهای با مقدار بزرگ‌تر از یک را گزارش دهید. تعریف «تکراری» را روشن کنید: آیا هر بار تکرار باید گزارش شود یا هر مقدار فقط یک بار؟'
    },
    {
        id: 'cpp-shuffle-an-array',
        num: '100',
        title: 'C++ Shuffle an Array',
        group: 'C++ How To',
        summary: 'برای بر زدن تصادفی آرایه، الگوریتم Fisher-Yates هر عنصر را با یک عنصر تصادفی در محدودهٔ باقی‌مانده جابه‌جا می‌کند و توزیع یکنواختی ایجاد می‌نماید. در C++ مدرن std::shuffle این الگوریتم را با موتور تصادفی مثل mt19937 ارائه می‌دهد. در این درس برای خروجی قطعی، از مولد سادهٔ LCG با seed ثابت استفاده شده و روش استاندارد در نکته توضیح داده شده است.',
        points: [
            'الگوریتم Fisher-Yates: برای i از n-1 تا 1، j تصادفی در 0..i انتخاب و a[i] با a[j] جابه‌جا می‌شود.',
            'std::shuffle: shuffle(values.begin(), values.end(), rng); با #include <algorithm> و <random>.',
            'موتور تصادفی: mt19937 rng(seed); seed ثابت خروجی تکرارپذیر و random_device خروجی متنوع می‌دهد.',
            'یکنواختی: هر جایگشت شانس برابر دارد؛ روش‌های سادهٔ swap تصادفی با تکرار ممکن است یکنواخت نباشند.',
            'خروجی قطعی در مثال: LCG با seed 987654321 برای جلوگیری از تفاوت پیاده‌سازی کتابخانه‌ها.',
            'کاربرد: بازی‌های کارتی، قرعه‌کشی، ترتیب سؤال‌ها و تست‌های تصادفی.'
        ],
        table: {
            headers: ['روش', 'یکنواختی', 'تکرارپذیری', 'نکته'],
            rows: [
                ['Fisher-Yates + LCG', 'خوب (با مولد مناسب)', 'با seed ثابت بله', 'نمایش آموزشی'],
                ['std::shuffle + mt19937', 'بله', 'با seed ثابت بله', 'روش توصیه‌شده'],
                ['random_shuffle', '—', '—', 'حذف‌شده در C++17'],
                ['swap تصادفی ساده', 'ممکن است ناقص', 'بستگی به مولد', 'توصیه نمی‌شود']
            ]
        },
        code: {
            caption: 'بر زدن آرایه با Fisher-Yates و مولد قطعی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <cstdint>
#include <utility>
using namespace std;

uint32_t nextState(uint32_t& state)
{
    state = state * 1664525u + 1013904223u;
    return state;
}

void shuffleArray(vector<int>& values, uint32_t seed)
{
    uint32_t state = seed;
    for (int i = static_cast<int>(values.size()) - 1; i > 0; i--)
    {
        uint32_t randomValue = nextState(state);
        int j = static_cast<int>(randomValue % static_cast<uint32_t>(i + 1));
        swap(values[i], values[j]);
    }
}

void print(const string& label, const vector<int>& values)
{
    cout << label << ": ";
    for (int value : values) cout << value << ' ';
    cout << '\\n';
}

int main()
{
    vector<int> values = { 1, 2, 3, 4, 5 };
    print("Original", values);

    shuffleArray(values, 987654321u);
    print("Shuffled", values);
    cout << "Count: " << values.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه (با seed ثابت 987654321)',
            lang: 'text',
            source: `Original: 1 2 3 4 5 
Shuffled: 3 2 5 4 1 
Count: 5`
        },
        tip: 'در کد واقعی از std::shuffle با std::mt19937 استفاده کنید: random_device rd; mt19937 rng(rd()); shuffle(values.begin(), values.end(), rng);. اگر خروجی باید تکرارپذیر باشد seed ثابت بگذارید. برای بازی‌ها و قرعه‌کشی‌های حساس، از مولد با کیفیت آماری مناسب و در صورت نیاز رمزنگاری‌شده استفاده نمایید.'
    }
);
