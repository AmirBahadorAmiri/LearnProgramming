COURSE_LESSONS.push(
    {
        id: 'bash-syntax',
        num: '51',
        title: 'Bash Syntax',
        group: 'Bash Scripting',
        summary: 'نحو Bash مجموعه‌ای از قواعد ساده اما حساس است: خط شبانگ، کامنت، انتساب متغیر بدون فاصله، نقل‌قول‌ها، پایان خط و ساختار بلوک‌ها. رعایت این قواعد از اکثر خطاهای رایج اسکریپت‌نویسی جلوگیری می‌کند.',
        points: [
            'خط اول اسکریپت معمولاً شبانگ است: #!/bin/bash یا #!/usr/bin/env bash؛ این خط مشخص می‌کند مفسر اجرای فایل کدام برنامه باشد.',
            'خطوط شروع‌شونده با # (به‌جز شبانگ) کامنت هستند و تا پایان خط نادیده گرفته می‌شوند؛ کامنت برای توضیح «چرایی» کد مفید است.',
            'در انتساب متغیر نباید دور = فاصله باشد: name="Ali" درست است و name = "Ali" به عنوان اجرای دستور name با آرگومان‌ها تفسیر می‌شود.',
            'Bash به فاصله‌ها در جدا کردن کلمات حساس است: [ "$a" = "$b" ] باید فاصله‌های داخل کروشه را داشته باشد وگرنه خطای syntax می‌گیرید.',
            'نقل‌قول تک (Single Quote) متن را کاملاً لفظی نگه می‌دارد؛ نقل‌قول دوگانه (Double Quote) متغیرها، $(...) و backtickها را بسط می‌دهد اما از تقسیم کلمه و globbing جلوگیری می‌کند.',
            'دستورها با newline یا ; از هم جدا می‌شوند؛ برای شکستن دستور طولانی در چند خط از backslash در انتهای خط یا داخل پرانتز/کروشه استفاده کنید.',
            'بلوک‌های کنترلی کلمات کلیدی مشخص دارند: if ... then ... fi، for ... do ... done و case ... esac؛ هر بلوک باید با کلمه پایانی درست بسته شود.',
            'فعال کردن set -euo pipefail در ابتدای اسکریپت‌های جدی باعث می‌شود خطای دستور، متغیر تعریف‌نشده و خطای وسط پایپ‌لاین سریع نمایان شوند.'
        ],
        table: {
            headers: ['موضوع', 'درست', 'اشتباه رایج'],
            rows: [
                ['انتساب متغیر', 'name="Ali"', 'name = "Ali"'],
                ['تست با کروشه', '[ "$a" = "$b" ]', '["$a" = "$b"]'],
                ['بسط متغیر در کنار متن', 'echo "${name}_report.txt"', 'echo "$name_report.txt"'],
                ['کامنت', '# توضیح', 'کامنت بدون #'],
                ['شکستن خط', 'cmd \\', 'خط ناتمام بدون \\'],
                ['پایان بلوک if', 'fi', 'end'],
                ['نقل‌قول متن ثابت', "echo '$HOME'", 'echo $HOME برای متن لفظی']
            ]
        },
        code: {
            caption: 'اسکلت یک اسکریپت با نحو درست',
            lang: 'bash',
            source: `#!/usr/bin/env bash
set -euo pipefail

# متغیرها بدون فاصله دور =
name="Ali"
count=3

# نقل‌قول دوگانه برای بسط متغیر
echo "Hello, \${name}!"

# نقل‌قول تک متن لفظی می‌دهد
echo 'Path is $PATH'

# شرط با فاصله‌های صحیح
if [ "$count" -gt 2 ]; then
    echo "count is greater than 2"
fi

# حلقه
for i in 1 2 3; do
    echo "Item: $i"
done`
        },
        extra: {
            caption: 'تفاوت نقل‌قول‌ها و بررسی نحو',
            lang: 'bash',
            source: `value="hello world"

echo $value      # تقسیم به دو کلمه
echo "$value"    # یک کلمه کامل
echo '$value'    # عبارت $value چاپ می‌شود

# بررسی نحو اسکریپت بدون اجرا
bash -n script.sh`
        },
        tip: 'برای پیدا کردن خطاهای نحو و مشکلات رایج از bash -n script.sh و در صورت نصب بودن از shellcheck script.sh استفاده کنید.'
    },
    {
        id: 'bash-script',
        num: '52',
        title: 'Bash Script',
        group: 'Bash Scripting',
        summary: 'اسکریپت Bash یک فایل متنی با دستورها و منطق شل است که برای خودکارسازی کارهای تکراری استفاده می‌شود. ساختار استاندارد، مجوز اجرا، روش‌های اجرا و ابزارهای اشکال‌زدایی، پایه نوشتن اسکریپت‌های قابل‌اعتماد است.',
        points: [
            'یک اسکریپت با پسوند .sh و خط شبانگ شروع می‌شود؛ سپس متغیرها و تنظیمات امنیتی مثل set -euo pipefail قرار می‌گیرند و بعد منطق اصلی می‌آید.',
            'برای اجرای مستقیم اسکریپت باید مجوز اجرا بدهید: chmod +x script.sh و سپس با ./script.sh اجرا کنید.',
            'اگر مجوز اجرا ندارید یا نمی‌خواهید بدهید، می‌توانید مفسر را صریح صدا بزنید: bash script.sh. توجه کنید اجرای sh script.sh ممکن است از sh سیستم (مثل dash) استفاده کند نه Bash.',
            'اسکریپت می‌تواند در PATH باشد تا از هر پوشه‌ای با نام اجرا شود؛ برای اسکریپت‌های شخصی پوشه ~/bin را به PATH اضافه کنید.',
            'کد خروجی آخرین دستور با $? و خروجی متنی دستور با $(...) در متغیر ذخیره می‌شود؛ برای اشکال‌زدایی bash -x script.sh هر دستور را قبل از اجرا چاپ می‌کند.',
            'بهتر است اسکریپت‌های سیستمی از مسیرهای مطلق و بررسی وجود دستورها و متغیرها استفاده کنند و خروجی‌ها را به‌درستی نقل‌قول کنند.',
            'نام اسکریپت را طوری انتخاب کنید که با دستورهای موجود تداخل نداشته باشد و از نام‌های مبهم پرهیز کنید.'
        ],
        table: {
            headers: ['روش اجرا', 'توضیح'],
            rows: [
                ['./script.sh', 'اجرای مستقیم با شبانگ (نیاز به +x)'],
                ['bash script.sh', 'اجرا با مفسر Bash'],
                ['sh script.sh', 'اجرا با شل sh سیستم'],
                ['/path/to/script.sh', 'اجرا با مسیر کامل'],
                ['bash -n script.sh', 'بررسی نحو بدون اجرا'],
                ['bash -x script.sh', 'نمایش دستورها هنگام اجرا'],
                ['chmod +x script.sh', 'دادن مجوز اجرا']
            ]
        },
        code: {
            caption: 'یک اسکریپت پشتیبان‌گیری کامل',
            lang: 'bash',
            source: `#!/usr/bin/env bash
set -euo pipefail

# متغیرهای پیکربندی
backup_dir="/tmp/backups"
source_dir="\${1:-$HOME/projects}"
timestamp="$(date +%Y%m%d-%H%M%S)"
archive="$backup_dir/projects-$timestamp.tar.gz"

# آماده‌سازی
if [ ! -d "$source_dir" ]; then
    echo "Source directory not found: $source_dir" >&2
    exit 1
fi

mkdir -p "$backup_dir"

# ساخت آرشیو
echo "Creating $archive ..."
tar -czf "$archive" -C "$(dirname "$source_dir")" "$(basename "$source_dir")"

echo "Backup completed: $archive"`
        },
        extra: {
            caption: 'اجرای اسکریپت و اشکال‌زدایی',
            lang: 'bash',
            source: `chmod +x backup.sh
./backup.sh

# نمایش دستورها در زمان اجرا
bash -x backup.sh

# نمایش هم‌زمان دستورها و توقف در اولین خطا
bash -xe backup.sh`
        },
        tip: 'در اسکریپت‌های اتوماتیک که با cron یا CI اجرا می‌شوند، به PATH و پوشه جاری پیش‌فرض تکیه نکنید؛ مسیرها را مطلق بنویسید و وجود ابزارها را بررسی کنید.'
    },
    {
        id: 'bash-variables',
        num: '53',
        title: 'Bash Variables',
        group: 'Bash Scripting',
        summary: 'متغیرها در Bash برای نگهداری رشته‌ها، اعداد و نتایج دستورها استفاده می‌شوند و به‌صورت پیش‌فرض رشته‌ای هستند. شناخت دامنه، نقل‌قول، export، متغیرهای محیطی و بسط‌های پیش‌فرض برای اسکریپت‌های سالم ضروری است.',
        points: [
            'انتساب به شکل name=value و بدون فاصله دور = انجام می‌شود؛ برای دسترسی از $name یا ${name} استفاده کنید؛ شکل آکولاد وقتی لازم است که متغیر کنار متن یا کاراکتر دیگر بیاید.',
            'متغیرهای شل تا وقتی export نشوند فقط در همان شل و اسکریپت جاری هستند؛ export VAR=value متغیر را در اختیار پردازش‌های فرزند قرار می‌دهد.',
            'متغیرهای محیطی رایج شامل HOME، PATH، USER، PWD، SHELL و OLDPWD هستند؛ با env یا printenv می‌توانید فهرست آن‌ها را ببینید.',
            'با local در تابع متغیری فقط در همان تابع معتبر است؛ بدون local انتساب داخل تابع متغیر سراسری را تغییر می‌دهد.',
            'readonly name=value متغیر را فقط‌خواندنی می‌کند و unset name متغیر را حذف می‌کند.',
            'بسط‌های پیش‌فرض: ${var:-default} اگر خالی یا تعریف‌نشده بود مقدار پیش‌فرض را برمی‌گرداند، ${var:=default} مقدار را هم تنظیم می‌کند و ${var:?message} در صورت نبودن متغیر خطا می‌دهد.',
            'خروجی دستور را می‌توان با $(command) گرفت و محاسبات صحیح را با $((expression)) انجام داد؛ همیشه مقادیر را در نقل‌قول دوگانه بگذارید: "$var".'
        ],
        table: {
            headers: ['نوشتار', 'نقش'],
            rows: [
                ['name="Ali"', 'انتساب مقدار'],
                ['echo "$name"', 'خواندن مقدار با نقل‌قول'],
                ['echo "${name}_file"', 'بسط متغیر کنار متن دیگر'],
                ['export APP_ENV=prod', 'ساخت متغیر محیطی برای فرزندان'],
                ['local temp=1', 'متغیر محلی تابع'],
                ['readonly VERSION=1', 'متغیر فقط‌خواندنی'],
                ['unset name', 'حذف متغیر'],
                ['${var:-default}', 'مقدار پیش‌فرض بدون تغییر متغیر'],
                ['$(command)', 'گرفتن خروجی دستور'],
                ['$((2 + 3))', 'محاسبه حساب صحیح']
            ]
        },
        code: {
            caption: 'کار با متغیرها و بسط‌های کاربردی',
            lang: 'bash',
            source: `#!/bin/bash
name="Ali"
age=30

echo "Name: \${name}, Age: $age"

# بسط متغیر در کنار متن
echo "File: \${name}_report.txt"

# مقدار پیش‌فرض
city="\${CITY:-Tehran}"
echo "City: $city"

# متغیر محیطی برای پردازش‌های فرزند
export APP_ENV="production"

# خطا در صورت نبودن متغیر ضروری
: "\${APP_ENV:?APP_ENV must be set}"

# متغیر فقط‌خواندنی
readonly MAX_RETRIES=3

# حذف متغیر
temp="value"
unset temp

# خروجی دستور و محاسبه
today="$(date +%F)"
total=$((age + 5))
echo "Today: $today, Total: $total"`
        },
        extra: {
            caption: 'دامنه متغیر در تابع و متغیرهای محیطی',
            lang: 'bash',
            source: `count=1

show_count() {
    local count=99   # فقط داخل تابع
    echo "inside: $count"
}

show_count
echo "outside: $count"

# دیدن متغیرهای محیطی
printenv | grep -E "^(HOME|USER|PATH)="`
        },
        tip: 'همیشه بسط متغیرها را در نقل‌قول دوگانه بگذارید ("$var") تا فاصله‌ها باعث تقسیم کلمه یا glob ناخواسته نشوند؛ برای متغیرهای موقت از حروف کوچک و برای ثابت‌های محیطی از حروف بزرگ استفاده کنید.'
    },
    {
        id: 'bash-data-types',
        num: '54',
        title: 'Bash Data Types',
        group: 'Bash Scripting',
        summary: 'Bash به‌طور پیش‌فرض متغیرها را رشته می‌بیند و نوع داده‌ای صریح ندارد. با این حال امکاناتی مثل اعداد صحیح با declare -i، آرایه‌های شاخص‌دار و انجمنی، و ابزارهای خارجی برای اعشار وجود دارد.',
        points: [
            'Bash متغیرها را بدون نوع ذخیره می‌کند؛ هر مقداری به‌صورت رشته نگهداری می‌شود و بستگی به زمینه (context) دارد که عدد، بولی یا متن تفسیر شود.',
            'برای محاسبات صحیح از $((...)) یا ((...)) استفاده کنید؛ با declare -i number=5 متغیر صفت عدد صحیح می‌گیرد و انتساب‌های بعدی به آن به‌صورت محاسبه ارزیابی می‌شوند.',
            'Bash اعداد اعشاری داخلی ندارد؛ برای محاسبات اعشاری از bc (با scale)، awk یا ابزارهای دیگر استفاده کنید.',
            'آرایه شاخص‌دار با declare -a یا مستقیم a=(one two three) ساخته می‌شود و آرایه انجمنی (Bash 4+) با declare -A map=([key]=value) کلیدهای رشته‌ای دارد.',
            'Bash نوع بولی مستقل ندارد؛ متغیرهای رشته‌ای مثل true/false یا 0/1 رایج‌اند و شرط‌ها بر اساس کد خروجی دستور (0 موفق) تصمیم می‌گیرند.',
            'صفت‌های declare شامل -i (عدد صحیح)، -r (فقط‌خواندنی)، -a (آرایه شاخص‌دار)، -A (آرایه انجمنی)، -l (حروف کوچک) و -u (حروف بزرگ) هستند.',
            'اعداد با صفر پیشوند (مثل 08) در محاسبه ممکن است هشت‌دویی تفسیر شوند و خطا بدهند؛ برای اعداد دهدهی پایه را صریح کنید: 10#08.'
        ],
        table: {
            headers: ['نوع / ابزار', 'نمونه', 'توضیح'],
            rows: [
                ['رشته (پیش‌فرض)', 'name="Ali"', 'هر مقدار در اصل رشته است'],
                ['عدد صحیح', '$((10 + 3))', 'محاسبه صحیح ۶۴بیتی'],
                ['عدد صحیح صفت‌دار', 'declare -i n=5', 'انتساب عددی خودکار'],
                ['اعشار', 'awk یا bc', 'Bash اعشار داخلی ندارد'],
                ['آرایه شاخص‌دار', 'a=(x y z)', 'شاخص ۰، ۱، ۲'],
                ['آرایه انجمنی', 'declare -A m=([a]=1)', 'کلید رشته‌ای'],
                ['بولی', 'ok="true" یا کد خروجی', 'نوع بولی اختصاصی ندارد']
            ]
        },
        code: {
            caption: 'کار با انواع داده در Bash',
            lang: 'bash',
            source: `#!/bin/bash
# رشته‌ها
name="Ali"
echo "$name"

# عدد صحیح و محاسبه
x=10
y=3
echo $((x + y))
echo $((10 / 3))

# متغیر عدد صحیح صفت‌دار
declare -i n=5
n+=3
echo "n=$n"

# آرایه شاخص‌دار
declare -a fruits=(apple banana cherry)
echo "\${fruits[0]}"

# آرایه انجمنی
declare -A config=([host]=localhost [port]=8080)
echo "\${config[host]}:\${config[port]}"

# اعشار با awk
awk 'BEGIN {printf "%.2f\\n", 10 / 3}'

# محاسبه اعشاری با bc
echo "scale=2; 10 / 3" | bc`
        },
        extra: {
            caption: 'صفت‌های متغیر و اعداد با صفر پیشوند',
            lang: 'bash',
            source: `# فقط حروف کوچک و بزرگ
declare -l lower="HeLLo"
declare -u upper="Hello"
echo "$lower $upper"

# نمایش صفت‌ها
declare -p n

# 08 پیشوند صفر دارد و هشت‌دویی تفسیر می‌شود؛ پایه ده را صریح کنید
echo $((10#08 + 1))

# بررسی عددی بودن ورودی
if [[ "$x" =~ ^[0-9]+$ ]]; then
    echo "x is an integer"
fi`
        },
        tip: 'قبل از محاسبه، ورودی عددی را با regex یا ابزارهایی مثل expr/awk بررسی کنید؛ مقدار خالی یا غیرعددی در $((...)) می‌تواند به صفر یا خطا تبدیل شود.'
    },
    {
        id: 'bash-operators',
        num: '55',
        title: 'Bash Operators',
        group: 'Bash Scripting',
        summary: 'عملگرهای Bash در چهار حوزه اصلی محاسباتی، مقایسه عددی و رشته‌ای، منطقی و آزمون فایل استفاده می‌شوند. شناخت اینکه هر عملگر در کدام زمینه معتبر است از اشتباه‌های رایج مثل مقایسه عدد با عملگر رشته جلوگیری می‌کند.',
        points: [
            'عملگرهای حساب صحیح: +، -، *، /، %، ** و انتساب‌هایی مثل += و ++ فقط در زمینه‌های محاسباتی مثل $((...)) یا ((...)) معتبرند.',
            'مقایسه عددی با -eq، -ne، -lt، -le، -gt و -ge انجام می‌شود؛ استفاده از < یا > برای عدد در [ ] مقایسه رشته‌ای یا redirection است.',
            'مقایسه رشته‌ای با = یا == (برابری)، != و در [[ ]] با < و > (ترتیب الفبایی) انجام می‌شود؛ -z برای رشته خالی و -n برای رشته غیرخالی است.',
            'عملگرهای منطقی && (و)، || (یا) و ! (نفی) در [[ ]] و بین دستورها معنا و کاربرد متفاوتی دارند؛ در [[ ]] آن‌ها روی شرط‌ها کار می‌کنند.',
            'آزمون فایل‌ها مهم‌ترین عملگرهای شرطی هستند: -e وجود، -f فایل معمولی، -d پوشه، -r خواندنی، -w نوشتنی، -x اجرایی، -s حجم بزرگ‌تر از صفر و -L لینک نمادین.',
            'عملگر =~ در [[ ]] تطابق عبارت منظم را بررسی می‌کند و بخش‌های منطبق در آرایه BASH_REMATCH قرار می‌گیرند.',
            'عملگرهای بیتی مثل &، |، ^، ~ و << و >> در محاسبات صحیح کاربرد دارند و نباید با پایپ‌لاین یا redirection اشتباه شوند.'
        ],
        table: {
            headers: ['دسته', 'عملگرها', 'نمونه'],
            rows: [
                ['حسابی', '+ - * / % **', '$((a + b))'],
                ['مقایسه عددی', '-eq -ne -lt -le -gt -ge', '[ "$a" -gt "$b" ]'],
                ['مقایسه رشته', '= != < >', '[[ "$a" == "ok" ]]'],
                ['رشته خالی/غیرخالی', '-z -n', '[ -z "$name" ]'],
                ['منطقی', '&& || !', '[[ -f "$f" && -r "$f" ]]'],
                ['آزمون فایل', '-e -f -d -r -w -x -s', '[ -d "$dir" ]'],
                ['regex', '=~', '[[ "$s" =~ ^[0-9]+$ ]]']
            ]
        },
        code: {
            caption: 'استفاده از عملگرها در شرط‌ها',
            lang: 'bash',
            source: `#!/bin/bash
a=10
b=3

# محاسبات
echo "sum=$((a + b))"
echo "power=$((a ** 2))"

# مقایسه عددی
if [ "$a" -gt "$b" ]; then
    echo "a is greater than b"
fi

# مقایسه رشته‌ای
name="Bash"
if [[ "$name" == "Bash" ]]; then
    echo "It is Bash"
fi

# منطق ترکیبی
file="/etc/passwd"
if [[ -f "$file" && -r "$file" ]]; then
    echo "readable file"
fi

# regex
code="200"
if [[ "$code" =~ ^[0-9]{3}$ ]]; then
    echo "three-digit status"
fi`
        },
        extra: {
            caption: 'تفاوت [ ] و [[ ]]',
            lang: 'bash',
            source: `# در [ ] باید متغیر را نقل‌قول کرد
name=""
if [ -z "$name" ]; then
    echo "empty"
fi

# در [[ ]] امنیت بیشتری وجود دارد و عملگرهای بیشتری پشتیبانی می‌شود
if [[ -z $name ]]; then
    echo "still empty"
fi

# نتیجه دستور به‌عنوان شرط
if grep -q "^root:" /etc/passwd; then
    echo "root exists"
fi`
        },
        tip: 'در اسکریپت‌های Bash ترجیحاً از [[ ]] استفاده کنید؛ داخل [ ] متغیرها را حتماً نقل‌قول کنید وگرنه مقدار خالی یا دارای فاصله باعث خطا می‌شود.'
    },
    {
        id: 'bash-if-else',
        num: '56',
        title: 'Bash If...Else',
        group: 'Bash Scripting',
        summary: 'ساختار if در Bash بر اساس کد خروجی دستور تصمیم می‌گیرد؛ ۰ به معنی موفقیت و غیرصفر به معنی شکست است. با ترکیب [[ ]]، آزمون فایل‌ها و دستورها می‌توان منطق شرطی خوانا و ایمن نوشت.',
        points: [
            'ساختار پایه: if condition; then commands; fi؛ شرط یک دستور است و اگر کد خروجی آن ۰ باشد، شاخه then اجرا می‌شود.',
            'برای چند حالت از elif condition; then ... و برای حالت پیش‌فرض از else ... استفاده می‌شود؛ ساختار با fi بسته می‌شود.',
            'در [[ ]] در Bash می‌توان عملگرهای منطقی && و || و آزمون‌های فایل را مستقیماً نوشت؛ در [ ] از -a و -o استفاده می‌شود که استفاده از [[]] خواناتر است.',
            'شرط‌های عددی از -eq، -ne، -lt، -le، -gt و -ge و شرط‌های رشته‌ای از == و != و -z و -n استفاده می‌کنند.',
            'برای بررسی موفقیت یک دستور می‌توان از خود دستور به‌عنوان شرط استفاده کرد: if grep -q "error" app.log; then ...; fi.',
            'ترکیب کوتاه با || و && برای شرط‌های ساده رایج است: [ -d "$dir" ] || mkdir -p "$dir"؛ اما برای منطق پیچیده‌تر if خواناتر است.',
            'نکته نحوی مهم: بین [ و ] و عملوندها فاصله لازم است و قبل از then باید ; یا خط جدید باشد.'
        ],
        table: {
            headers: ['الگو', 'معنی'],
            rows: [
                ['[ -f "$file" ]', 'فایل معمولی وجود دارد'],
                ['[ -d "$dir" ]', 'پوشه وجود دارد'],
                ['[ -z "$var" ]', 'رشته خالی است'],
                ['[ -n "$var" ]', 'رشته غیرخالی است'],
                ['[ "$a" -eq "$b" ]', 'برابری عددی'],
                ['[[ $name == "Ali" ]]', 'برابری رشته‌ای'],
                ['[[ $s =~ ^[0-9]+$ ]]', 'تطابق regex'],
                ['if cmd; then', 'اجرای دستور و بررسی کد خروجی']
            ]
        },
        code: {
            caption: 'ساختار if، elif و else',
            lang: 'bash',
            source: `#!/bin/bash
file="$1"

if [ -z "$file" ]; then
    echo "Usage: $0 <file>" >&2
    exit 1
elif [ ! -e "$file" ]; then
    echo "File does not exist: $file" >&2
    exit 1
elif [ -d "$file" ]; then
    echo "$file is a directory"
else
    echo "$file is a file"
fi

# شرط عددی
score=85
if [ "$score" -ge 90 ]; then
    echo "Grade A"
elif [ "$score" -ge 75 ]; then
    echo "Grade B"
else
    echo "Grade C"
fi

# شرط بر اساس کد خروجی دستور
if grep -q "ERROR" app.log; then
    echo "Errors found"
fi`
        },
        extra: {
            caption: 'شرط‌های ترکیبی و یک‌خطی',
            lang: 'bash',
            source: `# ساخت پوشه در صورت نبودن
if [ ! -d "$dir" ]; then
    mkdir -p "$dir"
fi

# همان کار به‌صورت کوتاه (شرط کاذب باعث اجرای بعدی می‌شود)
[ -d "$dir" ] || mkdir -p "$dir"

# فقط در صورت موفقیت اجرا شود
cd "/tmp" && echo "Changed directory"

# بررسی همزمان دو شرط
if [[ -f "$conf" && -r "$conf" ]]; then
    echo "Config is ready"
fi`
        },
        tip: 'کد خروجی ۰ در Bash یعنی موفقیت؛ این را با بولی true/false در زبان‌های دیگر اشتباه نگیرید. همیشه متغیرها را داخل [ ] نقل‌قول کنید و در [[]] نیازی به نقل‌قول نیست.'
    },
    {
        id: 'bash-case',
        num: '57',
        title: 'Bash Case',
        group: 'Bash Scripting',
        summary: 'ساختار case برای انتخاب چندشاخه‌ای بر اساس تطابق یک مقدار با الگوهای glob طراحی شده است. این ساختار جایگزین خواناتر و منظم‌تر زنجیره طولانی if/elif برای مقادیر گسسته مثل دستورها، پسوندها و گزینه‌هاست.',
        points: [
            'ساختار پایه: case "$variable" in pattern1) commands ;; pattern2) commands ;; *) default ;; esac است.',
            'الگوها الگوی glob هستند نه regex؛ * هر رشته، ? یک کاراکتر و [a-z] یک کلاس کاراکتر را مطابقت می‌دهد و | چند الگو را به هم وصل می‌کند.',
            'هر شاخه با ;; تمام می‌شود؛ در Bash 4+ می‌توان از ;& برای ادامه اجرا به شاخه بعدی یا ;;& برای تست شاخه‌های بعدی استفاده کرد.',
            'شاخه * به‌عنوان حالت پیش‌فرض عمل می‌کند و معمولاً در انتها قرار می‌گیرد؛ اگر هیچ شاخه‌ای مطابقت نکند و * نباشد، case با کد موفقیت تمام می‌شود.',
            'مقدار متغیر در case بدون نقل‌قول هم بررسی می‌شود، اما نقل‌قول کردن آن عادت خوبی است و از تفسیر ناخواسته جلوگیری می‌کند.',
            'می‌توان با case ورودی را اعتبارسنجی کرد یا بر اساس پسوند فایل، نام دستور، پاسخ بله/خیر و پارامترهای خط فرمان تصمیم گرفت.',
            'دقت کنید که الگوهای case نسبت به حروف حساس هستند؛ برای پاسخ بله می‌توان الگوهای [yY] یا [Yy][Ee][Ss] را نوشت.'
        ],
        table: {
            headers: ['نمونه الگو', 'تطبیق با'],
            rows: [
                ['start', 'دقیقاً start'],
                ['start|begin', 'start یا begin'],
                ['*.txt', 'هر چیزی که به .txt ختم شود'],
                ['file?.log', 'file1.log، fileA.log و ...'],
                ['[Yy]|[Yy][Ee][Ss]', 'y، Y، yes، Yes و ...'],
                ['*', 'هر مقدار (پیش‌فرض)'],
                [';;', 'پایان شاخه'],
                [';& / ;;&', 'ادامه اجرا / تست شاخه‌های بعدی (Bash 4+)']
            ]
        },
        code: {
            caption: 'استفاده از case برای دستورها و پسوند فایل‌ها',
            lang: 'bash',
            source: `#!/bin/bash
command="$1"

case "$command" in
    start)
        echo "Starting service..."
        ;;
    stop)
        echo "Stopping service..."
        ;;
    restart)
        echo "Restarting service..."
        ;;
    status|check)
        echo "Checking status..."
        ;;
    "")
        echo "Usage: $0 {start|stop|restart|status}" >&2
        exit 1
        ;;
    *)
        echo "Unknown command: $command" >&2
        exit 1
        ;;
esac

file="$2"
case "$file" in
    *.tar.gz|*.tgz) echo "gzip tar archive" ;;
    *.zip)          echo "zip archive" ;;
    *.txt|*.md)     echo "text file" ;;
    *)              echo "other file" ;;
esac`
        },
        extra: {
            caption: 'تأیید پاسخ بله/خیر و fallthrough',
            lang: 'bash',
            source: `read -r -p "Continue? [y/N] " answer
case "$answer" in
    [Yy]|[Yy][Ee][Ss])
        echo "Continuing"
        ;;
    *)
        echo "Cancelled"
        exit 0
        ;;
esac

# نمونه fallthrough در Bash 4+
case "$level" in
    debug) echo "debug"; ;&
    info)  echo "info"; ;;
    warn)  echo "warn"; ;;
esac`
        },
        tip: 'در case الگوها regex نیستند؛ اگر به regex نیاز دارید از [[ $var =~ regex ]] یا if استفاده کنید. فراموش کردن ;; می‌تواند باعث ادامه ناخواسته اجرای شاخه بعدی شود.'
    },
    {
        id: 'bash-loops',
        num: '58',
        title: 'Bash Loops',
        group: 'Bash Scripting',
        summary: 'حلقه‌ها در Bash اجازه تکرار دستورها را روی فهرست‌ها، شمارنده‌ها، خطوط فایل و شرط‌ها می‌دهند. انواع for، while و until به همراه روش‌های امن خواندن فایل و مدیریت break/continue ابزار اصلی خودکارسازی هستند.',
        points: [
            'حلقه for item in list روی هر عضو فهرست تکرار می‌کند؛ فهرست می‌تواند کلمات صریح، خروجی دستور، glob فایل یا brace expansion مثل {1..5} باشد.',
            'شکل C-style: for ((i=0; i<5; i++)); do ...; done برای شمارنده عددی مناسب است.',
            'حلقه while condition; do ...; done تا وقتی شرط موفق باشد و until condition; do ...; done تا وقتی شرط ناموفق باشد تکرار می‌کند.',
            'برای پردازش خطوط یک فایل از الگوی while IFS= read -r line; do ...; done < file استفاده کنید؛ -r از تفسیر backslash جلوگیری می‌کند.',
            'برای پردازش امن فایل‌ها با نام‌های خاص از glob مستقیم یا find -print0 و read -d \'\' استفاده کنید و از for f in $(ls) پرهیز کنید.',
            'دستور break از حلقه خارج می‌شود و continue به تکرار بعدی می‌رود؛ می‌توان تعداد سطح را هم مشخص کرد.',
            'حلقه‌ای که از پایپ تغذیه می‌شود در ساب‌شل اجرا می‌شود و متغیرهای تغییرکرده بعد از حلقه در شل جاری باقی نمی‌مانند؛ برای جلوگیری از این مشکل از ورودی فایل یا فرآیند جایگزین (process substitution) استفاده کنید.'
        ],
        table: {
            headers: ['نوع حلقه', 'ساختار'],
            rows: [
                ['for در فهرست', 'for x in a b c; do ...; done'],
                ['for با glob', 'for f in *.txt; do ...; done'],
                ['for با brace', 'for i in {1..5}; do ...; done'],
                ['for C-style', 'for ((i=0; i<5; i++)); do ...; done'],
                ['while', 'while [ condition ]; do ...; done'],
                ['until', 'until [ condition ]; do ...; done'],
                ['خواندن خطوط', 'while IFS= read -r line; do ...; done < file'],
                ['کنترل', 'break و continue']
            ]
        },
        code: {
            caption: 'انواع حلقه در Bash',
            lang: 'bash',
            source: `#!/bin/bash
# for روی فهرست و brace expansion
for name in Ali Sara Reza; do
    echo "Hello, $name"
done

for i in {1..3}; do
    echo "Number: $i"
done

# for با شمارنده C-style
for ((i = 0; i < 3; i++)); do
    echo "Index: $i"
done

# while شمارنده
count=1
while [ "$count" -le 3 ]; do
    echo "Count: $count"
    count=$((count + 1))
done

# ساخت فایل نمونه و خواندن خطوط آن
printf 'line1\\nline2\\n' > input.txt
while IFS= read -r line; do
    echo "Line: $line"
done < "input.txt"

# until تا رسیدن به شرط
n=3
until [ "$n" -eq 0 ]; do
    echo "n=$n"
    n=$((n - 1))
done`
        },
        extra: {
            caption: 'پردازش امن فایل‌ها و break/continue',
            lang: 'bash',
            source: `# پیمایش امن فایل‌ها حتی با فاصله در نام
find . -maxdepth 1 -type f -name "*.txt" -print0 |
while IFS= read -r -d '' file; do
    echo "Found: $file"
done

# continue و break
for i in 1 2 3 4 5; do
    if [ "$i" -eq 2 ]; then
        continue
    fi
    if [ "$i" -eq 5 ]; then
        break
    fi
    echo "Processing $i"
done`
        },
        tip: 'هرگز خروجی ls را داخل for ندهید، چون نام فایل‌های دارای فاصله یا خط جدید می‌شکند؛ از glob استفاده کنید یا از find -print0 با read -r -d \'\'.'
    },
    {
        id: 'bash-functions',
        num: '59',
        title: 'Bash Functions',
        group: 'Bash Scripting',
        summary: 'توابع در Bash قطعه‌کدهای نام‌دار و قابل‌تکرار هستند که ورودی را از آرگومان‌های موقعیتی می‌گیرند و نتیجه را از stdout یا کد خروجی برمی‌گردانند. استفاده از توابع کد را خوانا، ماژولار و قابل‌تست می‌کند.',
        points: [
            'تعریف تابع به دو شکل name() { commands; } و function name { commands; } است؛ تابع باید قبل از اولین فراخوانی در مسیر اجرای اسکریپت تعریف شده باشد.',
            'آرگومان‌های تابع مثل اسکریپت با $1، $2، $#، $@ و $* قابل دسترسی‌اند؛ این متغیرها در هر فراخوانی مقدار جدید می‌گیرند.',
            'return در تابع فقط کد خروجی (۰ تا ۲۵۵) را برمی‌گرداند، نه مقدار دلخواه؛ برای برگرداندن داده از echo/printf استفاده کنید و با $(func) بگیرید.',
            'متغیرهای داخل تابع به‌طور پیش‌فرض سراسری هستند مگر با local تعریف شوند؛ استفاده از local برای متغیرهای موقت ضروری است.',
            'فراخوانی تابع با fail می‌تواند با && یا if بررسی شود؛ برای خروج با خطا از return 1 یا exit در صورت لزوم استفاده کنید.',
            'توابع می‌توانند بازگشتی باشند، هرچند در Bash بازگشت عمیق خطر پر شدن پشته یا اجرای کند دارد؛ برای حلقه‌های ساده بهتر است از while استفاده کنید.',
            'برای استفاده از تابع در اسکریپت‌های دیگر می‌توان تعریف‌ها را در فایل جداگانه‌ای نوشت و با source یا . بارگذاری کرد؛ export -f تابع را به پردازش‌های فرزند Bash منتقل می‌کند.'
        ],
        table: {
            headers: ['ساختار', 'نقش'],
            rows: [
                ['name() { ...; }', 'تعریف تابع'],
                ['name arg1 arg2', 'فراخوانی تابع'],
                ['$1، $2، $@', 'آرگومان‌های تابع'],
                ['$#', 'تعداد آرگومان‌ها'],
                ['local var=value', 'متغیر محدود به تابع'],
                ['return N', 'تنظیم کد خروجی تابع'],
                ['echo "$result"', 'برگرداندن مقدار از طریق stdout'],
                ['result=$(func)', 'گرفتن خروجی تابع']
            ]
        },
        code: {
            caption: 'تعریف و فراخوانی تابع',
            lang: 'bash',
            source: `#!/bin/bash
set -euo pipefail

# تابع با متغیر محلی و مقدار پیش‌فرض
greet() {
    local name="\${1:-Guest}"
    echo "Hello, $name!"
}

# تابعی که خروجی محاسبه را برمی‌گرداند
add() {
    local a="$1"
    local b="$2"
    echo $((a + b))
}

# تابع با کد خروجی خطا
usage() {
    echo "Usage: $0 <file>" >&2
    return 1
}

# فراخوانی‌ها
greet
greet "Ali"

sum=$(add 4 5)
echo "Sum: $sum"

if [ "$#" -eq 0 ]; then
    usage
    exit 1
fi

# تابع برای لاگ‌گیری
log() {
    printf "[%s] %s\\n" "$(date +%H:%M:%S)" "$*"
}
log "Script started"`
        },
        extra: {
            caption: 'تابع با آرگومان‌های متعدد و بررسی خطا',
            lang: 'bash',
            source: `# پیمایش همه آرگومان‌ها با نقل‌قول امن
print_all() {
    local arg
    for arg in "$@"; do
        echo "Arg: $arg"
    done
}
print_all "first arg" "second arg"

# استفاده از return در شرط
is_number() {
    [[ "$1" =~ ^[0-9]+$ ]] || return 1
}

if is_number "123"; then
    echo "Number is valid"
fi`
        },
        tip: 'مقدار برگشتی تابع را با echo برنگردانید اگر خطا هم ممکن است رخ دهد؛ کد خروجی و خروجی متنی را جدا نگه دارید و همیشه $@ را داخل نقل‌قول بگذارید ("$@").'
    },
    {
        id: 'bash-script-arguments',
        num: '60',
        title: 'Bash Script Arguments',
        group: 'Bash Scripting',
        summary: 'آرگومان‌های خط فرمان به اسکریپت در متغیرهای موقعیتی مثل $1، $2 و $@ در دسترس هستند. پردازش درست آن‌ها با shift، حلقه while و case یا getopts، اسکریپت را به ابزاری واقعی و قابل استفاده تبدیل می‌کند.',
        points: [
            '$1 تا $9 آرگومان‌های اول تا نهم هستند؛ برای شماره‌های دو رقمی به بالا باید از ${10} و مشابه آن استفاده کنید.',
            '$0 نام اسکریپت (یا مسیر فراخوانی) است، $# تعداد آرگومان‌ها را می‌دهد و $@ همه آرگومان‌ها را به‌صورت جداگانه نگه می‌دارد.',
            'تفاوت $@ و $* در نقل‌قول است: "$@" هر آرگومان را حفظ می‌کند در حالی که "$*" همه را با اولین کاراکتر IFS به هم می‌چسباند؛ تقریباً همیشه "$@" را می‌خواهید.',
            'دستور shift آرگومان‌ها را به سمت چپ جابه‌جا می‌کند ($2 به $1 می‌آید) و $# یکی کم می‌شود؛ shift N چند موقعیت جابه‌جا می‌کند.',
            'برای گزینه‌ها معمولاً با while [[ $# -gt 0 ]] و case "$1" حلقه می‌زنیم، گزینه را بررسی و در صورت نیاز shift می‌کنیم.',
            'دستور getopts برای گزینه‌های کوتاه POSIX (مثل -v و -o value) مناسب است؛ گزینه‌های بلند (--verbose) با getopts به‌راحتی پشتیبانی نمی‌شوند و معمولاً دستی پردازش می‌شوند.',
            'همیشه تعداد و نوع آرگومان‌ها را اعتبارسنجی کنید و در صورت خطا پیام usage روی stderr چاپ و با کد غیرصفر خارج شوید.'
        ],
        table: {
            headers: ['متغیر / کار', 'معنی'],
            rows: [
                ['$0', 'نام اسکریپت'],
                ['$1 ... $9', 'آرگومان‌های موقعیتی'],
                ['${10}', 'آرگومان دهم به بعد'],
                ['$#', 'تعداد آرگومان‌ها'],
                ['"$@"', 'همه آرگومان‌ها با حفظ مرزها'],
                ['"$*"', 'همه آرگومان‌ها به‌صورت یک رشته'],
                ['shift', 'حذف آرگومان اول و جابه‌جایی'],
                ['shift 2', 'حذف دو آرگومان اول'],
                ['getopts "vh" opt', 'خواندن گزینه‌های کوتاه']
            ]
        },
        code: {
            caption: 'دریافت و پردازش آرگومان‌ها',
            lang: 'bash',
            source: `#!/bin/bash
set -euo pipefail

echo "Script: $0"
echo "Arguments count: $#"

# نمایش همه آرگومان‌ها به‌صورت امن
for arg in "$@"; do
    echo "Arg: $arg"
done

# دسترسی به آرگومان‌های شماره‌دار
echo "First: \${1:-<none>}"
echo "Second: \${2:-<none>}"
echo "Tenth: \${10:-<none>}"

# پردازش ساده گزینه‌ها
verbose=0
output=""
files=()

while [[ $# -gt 0 ]]; do
    case "$1" in
        -v|--verbose)
            verbose=1
            shift
            ;;
        -o|--output)
            if [[ $# -lt 2 ]]; then
                echo "Missing value for $1" >&2
                exit 2
            fi
            output="$2"
            shift 2
            ;;
        --)
            shift
            break
            ;;
        -*)
            echo "Unknown option: $1" >&2
            exit 2
            ;;
        *)
            files+=("$1")
            shift
            ;;
    esac
done

echo "Verbose: $verbose, Output: $output, Files: \${#files[@]}"`
        },
        extra: {
            caption: 'استفاده از getopts برای گزینه‌های کوتاه',
            lang: 'bash',
            source: `#!/bin/bash
verbose=0
name=""

while getopts ":vn:" opt; do
    case "$opt" in
        v) verbose=1 ;;
        n) name="$OPTARG" ;;
        :) echo "Option -$OPTARG needs a value" >&2; exit 2 ;;
        \\?) echo "Unknown option: -$OPTARG" >&2; exit 2 ;;
    esac
done
shift $((OPTIND - 1))

echo "verbose=$verbose name=$name remaining=$*"`
        },
        tip: 'وقتی می‌خواهید همه آرگومان‌ها را به تابع یا دستور دیگری پاس بدهید، همیشه از "$@" استفاده کنید؛ نوشتن $@ یا "$*" می‌تواند مرز آرگومان‌های دارای فاصله را از بین ببرد.'
    },
    {
        id: 'bash-read',
        num: '61',
        title: 'Bash Read Input (read)',
        group: 'Bash Scripting',
        summary: 'دستور read ورودی کاربر یا خطوط ورودی استاندارد را می‌خواند و در متغیرها ذخیره می‌کند. گزینه‌های آن امکان نمایش پیام، مخفی کردن ورودی، تعیین مهلت و خواندن آرایه یا خطوط فایل را فراهم می‌کنند.',
        points: [
            'ساختار پایه: read variable؛ اگر مقدار ورودی شامل فاصله باشد، کلمات اضافی در آخرین متغیر قرار می‌گیرند مگر چند متغیر بدهید.',
            'گزینه -r باید تقریباً همیشه استفاده شود تا backslashها تفسیر نشوند؛ read -r line مقدار خط را عیناً می‌خواند.',
            'گزینه -p "prompt" پیام را قبل از خواندن چاپ می‌کند و -s ورودی را مخفی می‌کند (مناسب رمز عبور)؛ برای چاپ خط جدید پس از -s می‌توان echo زد.',
            'گزینه -t seconds مهلت انتظار تعیین می‌کند و در صورت پایان زمان کد خروجی غیرصفر برمی‌گرداند؛ -n N تعداد کاراکتر و -d DELIM جداکننده را تعیین می‌کند.',
            'گزینه -a array ورودی را در آرایه می‌ریزد و -u fd از توصیف‌گر فایل مشخص می‌خواند.',
            'متغیر IFS جداکننده فیلدهای ورودی را تعیین می‌کند؛ IFS= read -r line فضای ابتدا و انتهای خط را حفظ می‌کند.',
            'خواندن در حلقه با read در صورت رسیدن به EOF کد خروجی غیرصفر می‌دهد، بنابراین while IFS= read -r line به‌خوبی پایان فایل را تشخیص می‌دهد.'
        ],
        table: {
            headers: ['گزینه', 'نقش'],
            rows: [
                ['-r', 'خواندن خام بدون تفسیر backslash'],
                ['-p PROMPT', 'نمایش پیام قبل از خواندن'],
                ['-s', 'مخفی کردن ورودی'],
                ['-t SECONDS', 'مهلت زمانی'],
                ['-n N', 'خواندن حداکثر N کاراکتر'],
                ['-d DELIM', 'تعیین جداکننده پایان ورودی'],
                ['-a ARRAY', 'ریختن ورودی در آرایه'],
                ['-u FD', 'خواندن از توصیف‌گر فایل مشخص']
            ]
        },
        code: {
            caption: 'خواندن ورودی کاربر و فایل',
            lang: 'bash',
            source: `#!/bin/bash
# خواندن نام با پیام
read -r -p "Your name: " name
echo "Hello, $name"

# خواندن رمز عبور بدون نمایش
read -r -s -p "Password: " password
echo
echo "Password length: \${#password}"

# خواندن با مهلت 5 ثانیه
if read -r -t 5 -p "Continue? [y/N] " answer; then
    echo "You answered: $answer"
else
    echo "Timeout, assuming no"
    answer="n"
fi

# خواندن چند مقدار در آرایه
read -r -a parts <<< "one two three"
echo "Second item: \${parts[1]}"

# خواندن خط‌به‌خط یک فایل
while IFS= read -r line; do
    echo "Line: $line"
done < "notes.txt"`
        },
        extra: {
            caption: 'خواندن امن با جداکننده و بررسی EOF',
            lang: 'bash',
            source: `# حفظ فاصله‌های ابتدا و انتهای خط
IFS= read -r line < file.txt

# خواندن چند متغیر از یک خط
IFS=':' read -r user pass uid gid <<< "ali:secret:1000:1000"
echo "$user $uid"

# خواندن داده تا جداکننده NUL
# (وقتی ورودی find -print0 است)
# while IFS= read -r -d '' file; do ...; done

# بررسی پاسخ بله
read -r -p "Continue? [y/N] " ans
if [[ "$ans" =~ ^[Yy]$ ]]; then
    echo "Proceeding"
fi`
        },
        tip: 'از read بدون -r فقط زمانی استفاده کنید که واقعاً تفسیر backslash را می‌خواهید؛ در اسکریپت‌های حرفه‌ای تقریباً همیشه read -r صحیح است.'
    },
    {
        id: 'bash-exit-codes',
        num: '62',
        title: 'Bash Exit Codes',
        group: 'Bash Scripting',
        summary: 'هر دستور در Bash یک کد خروجی از ۰ تا ۲۵۵ برمی‌گرداند که موفقیت یا نوع خطا را نشان می‌دهد. پایش درست این کدها با $?، exit، set -e و pipefail پایه ساخت اسکریپت‌های مطمئن و قابل اتکاست.',
        points: [
            'کد خروجی ۰ به معنی موفقیت است و هر مقدار ۱ تا ۲۵۵ نشان‌دهنده نوعی خطا یا وضعیت خاص است؛ مقدار آخرین دستور در $? ذخیره می‌شود.',
            'دستور exit N اسکریپت را با کد N ترک می‌کند؛ اگر N ندهید، کد آخرین دستور استفاده می‌شود و exit بدون مقدار در تابع فقط از تابع خارج نمی‌شود بلکه کل اسکریپت را پایان می‌دهد.',
            'کدهای رایج: ۱ خطای عمومی، ۲ استفاده نادرست یا آرگومان نامعتبر، ۱۲۶ فایل غیرقابل اجرا، ۱۲۷ دستور پیدا نشد و ۱۲۸+N خاتمه به وسیله سیگنال N.',
            'در پایپ‌لاین، $? معمولاً کد خروجی آخرین دستور را می‌دهد؛ برای دیدن کد همه مراحل از آرایه PIPESTATUS و برای شکست کل پایپ‌لاین در صورت خطای هر مرحله از set -o pipefail استفاده کنید.',
            'دستور set -e اسکریپت را در صورت شکست هر دستور متوقف می‌کند، اما در شرط‌ها (if، while)، سمت چپ && و || و بعضی زمینه‌ها اعمال نمی‌شود.',
            'ترکیب set -euo pipefail در ابتدای اسکریپت‌های جدی رایج است: e توقف در خطا، u خطا در متغیر تعریف‌نشده و pipefail شکست پایپ‌لاین.',
            'توابع با return N کد خروجی تعیین می‌کنند و برای بررسی موفقیت یک دستور در شرط می‌توان از خود آن استفاده کرد: if command; then ...'
        ],
        table: {
            headers: ['کد / ابزار', 'معنی'],
            rows: [
                ['0', 'موفقیت'],
                ['1', 'خطای عمومی'],
                ['2', 'استفاده نادرست از دستور یا گزینه'],
                ['126', 'فایل قابل اجرا نیست'],
                ['127', 'دستور پیدا نشد'],
                ['128+N', 'خاتمه توسط سیگنال N'],
                ['$?', 'کد خروجی آخرین دستور'],
                ['PIPESTATUS', 'کد خروجی هر بخش پایپ‌لاین'],
                ['set -e / pipefail', 'توقف در خطا / شکست پایپ‌لاین']
            ]
        },
        code: {
            caption: 'بررسی و استفاده از کد خروجی',
            lang: 'bash',
            source: `#!/bin/bash
set -euo pipefail

# بررسی کد خروجی دستور در شرط
if ls /nonexistent 2>/dev/null; then
    echo "Unexpected success"
else
    echo "Status: $?"
fi

# اجرای متناوب با || و &&
mkdir -p /tmp/demo || exit 1
cd /tmp/demo || exit 1
touch ok.txt

# استفاده از دستور به‌عنوان شرط
if grep -q "error" app.log; then
    echo "Found errors"
fi

# نمایش کد خروجی مراحل پایپ‌لاین
printf "alpha\\nbeta\\n" | grep beta | wc -l
echo "Pipeline statuses: \${PIPESTATUS[*]}"

# خروج با کد مشخص (در پایان اسکریپت)
if [ ! -f "config.ini" ]; then
    echo "config.ini missing" >&2
    exit 2
fi`
        },
        extra: {
            caption: 'الگوی خطای قابل پیش‌بینی در اسکریپت',
            lang: 'bash',
            source: `#!/bin/bash
set -euo pipefail

require_command() {
    if ! command -v "$1" > /dev/null 2>&1; then
        echo "Required command not found: $1" >&2
        exit 127
    fi
}

require_command curl
require_command jq

# کد خروجی دلخواه از تابع
valid_port() {
    [[ "$1" =~ ^[0-9]+$ ]] || return 1
    [ "$1" -ge 1 ] && [ "$1" -le 65535 ] || return 1
}

if ! valid_port "8080"; then
    exit 1
fi`
        },
        tip: 'در اسکریپت‌های حرفه‌ای به set -e اعتماد کور نکنید و خطاهای مهم را صریح بررسی کنید؛ همچنین در پایپ‌لاین‌ها از pipefail استفاده کنید تا خطای مراحل میانی پنهان نماند.'
    },
    {
        id: 'bash-arrays',
        num: '63',
        title: 'Bash Arrays',
        group: 'Bash Scripting',
        summary: 'آرایه‌ها در Bash مجموعه‌ای از مقادیر را با شاخص عددی (شاخص‌دار) یا کلید رشته‌ای (انجمنی) نگه می‌دارند. آرایه‌ها برای نگهداری فهرست فایل‌ها، آرگومان‌ها و تنظیمات بسیار مفیدند.',
        points: [
            'آرایه شاخص‌دار با arr=(one two three) یا declare -a arr ساخته می‌شود؛ شاخص از ۰ شروع می‌شود و عنصر i با ${arr[i]} خوانده می‌شود.',
            'همه عناصر با "${arr[@]}" (جداگانه و امن) یا "${arr[*]}" (با IFS به هم چسبیده) به دست می‌آیند؛ تقریباً همیشه "${arr[@]}" صحیح است.',
            'تعداد عناصر ${#arr[@]}، فهرست شاخص‌ها ${!arr[@]} و طول یک عنصر ${#arr[i]} است؛ برای افزودن عنصر از arr+=(new) استفاده کنید.',
            'برش آرایه با ${arr[@]:start:length} انجام می‌شود و حذف یک عنصر با unset \'arr[i]\' است؛ پس از حذف، شاخص‌ها ممکن است پیوسته نباشند.',
            'آرایه‌های انجمنی در Bash 4+ با declare -A map ساخته می‌شوند و کلیدهای رشته‌ای دارند: map[key]=value، ${map[key]} و ${!map[@]} برای کلیدها.',
            'در حلقه‌ها باید عناصر را با for item in "${arr[@]}" پیمایش کرد و کلیدهای آرایه انجمنی را با for key in "${!map[@]}"؛ ترتیب کلیدها تضمین‌شده نیست.',
            'آرایه‌ها در Bash می‌توانند تو در تو نباشند؛ برای ساختار پیچیده‌تر از نام‌گذاری کلیدها مثل "user.name" یا ابزارهایی مثل jq و Python استفاده کنید.'
        ],
        table: {
            headers: ['عملیات', 'نحو'],
            rows: [
                ['تعریف', 'arr=(a b c)'],
                ['خواندن عنصر', '${arr[0]}'],
                ['همه عناصر', '"${arr[@]}"'],
                ['تعداد عناصر', '${#arr[@]}'],
                ['فهرست شاخص‌ها', '${!arr[@]}'],
                ['افزودن', 'arr+=(d)'],
                ['برش', '${arr[@]:1:2}'],
                ['حذف عنصر', 'unset \'arr[1]\''],
                ['آرایه انجمنی', 'declare -A map=([k]=v)']
            ]
        },
        code: {
            caption: 'کار با آرایه‌های شاخص‌دار و انجمنی',
            lang: 'bash',
            source: `#!/bin/bash
# آرایه شاخص‌دار
fruits=(apple banana cherry)

echo "First: \${fruits[0]}"
echo "All: \${fruits[@]}"
echo "Count: \${#fruits[@]}"

# افزودن و پیمایش امن
fruits+=(date)
for fruit in "\${fruits[@]}"; do
    echo "- $fruit"
done

# برش آرایه
echo "Slice: \${fruits[@]:1:2}"

# شاخص‌ها و حذف
echo "Indices: \${!fruits[@]}"
unset 'fruits[1]'

# آرایه انجمنی
declare -A config
config[host]="localhost"
config[port]="8080"

echo "Host: \${config[host]}"
for key in "\${!config[@]}"; do
    echo "$key = \${config[$key]}"
done`
        },
        extra: {
            caption: 'ساخت آرایه از خروجی و بررسی عضویت',
            lang: 'bash',
            source: `# ریختن خروجی دستور در آرایه (هر خط یک عنصر)
mapfile -t lines < <(ls -1)
echo "Lines: \${#lines[@]}"

# آرگومان‌های اسکریپت در آرایه
args=("$@")
echo "Argument count: \${#args[@]}"

# بررسی وجود کلید در آرایه انجمنی
if [[ -v config[port] ]]; then
    echo "port is set"
fi`
        },
        tip: 'همیشه "${arr[@]}" را در نقل‌قول بگذارید؛ نوشتن ${arr[@]} بدون نقل‌قول باعث می‌شود عناصر دارای فاصله به چند آرگومان شکسته شوند.'
    },
    {
        id: 'bash-strings',
        num: '64',
        title: 'Bash Strings',
        group: 'Bash Scripting',
        summary: 'رشته‌ها پرکاربردترین نوع داده در اسکریپت‌های Bash هستند. بسط پارامترها امکان گرفتن طول، برش، جایگزینی، حذف پیشوند/پسوند و تغییر حروف را بدون اجرای پردازش اضافه فراهم می‌کند.',
        points: [
            'رشته‌ها با نقل‌قول دوگانه بسط متغیر می‌یابند و با نقل‌قول تک کاملاً لفظی می‌مانند؛ طول رشته با ${#var} به دست می‌آید.',
            'زیررشته با ${var:offset:length} گرفته می‌شود؛ offset از ۰ شروع می‌شود و می‌تواند منفی باشد (از انتها) اگر فاصله بگذارید.',
            'جایگزینی با ${var/old/new} اولین تطابق و با ${var//old/new} همه تطابق‌ها را عوض می‌کند؛ اگر new خالی باشد حذف می‌شود.',
            'حذف پیشوند با ${var#pattern} (کوتاه‌ترین) و ${var##pattern} (بلندترین) و حذف پسوند با ${var%pattern} و ${var%%pattern} انجام می‌شود.',
            'تغییر حروف با ${var^} (اولین حرف بزرگ)، ${var^^} (همه بزرگ)، ${var,} و ${var,,} انجام می‌شود؛ صفت‌های declare -l/-u هم روی کل متغیر اثر می‌گذارند.',
            'برای تقسیم رشته به آرایه با read -r -a arr <<< "$str" یا IFS=, read -r -a arr <<< "$str" کار کنید؛ برای اتصال عناصر می‌توان از printf یا تنظیم IFS استفاده کرد.',
            'بررسی محتوا با [[ $str == *sub* ]] (glob) یا [[ $str =~ regex ]] انجام می‌شود؛ برای حذف فاصله‌های اضافه و پردازش پیشرفته‌تر می‌توان از sed/awk/grep کمک گرفت.'
        ],
        table: {
            headers: ['بسط', 'نتیجه'],
            rows: [
                ['${#s}', 'طول رشته'],
                ['${s:2:4}', 'زیررشته از شاخص ۲ به طول ۴'],
                ['${s/old/new}', 'جایگزینی اولین تطابق'],
                ['${s//old/new}', 'جایگزینی همه تطابق‌ها'],
                ['${s#prefix}', 'حذف کوتاه‌ترین پیشوند'],
                ['${s##*/}', 'حذف بلندترین پیشوند تا آخرین /'],
                ['${s%.*}', 'حذف کوتاه‌ترین پسوند'],
                ['${s^^} / ${s,,}', 'همه بزرگ / همه کوچک'],
                ['${s:-default}', 'مقدار پیش‌فرض']
            ]
        },
        code: {
            caption: 'عملیات رشته‌ای با بسط پارامتر',
            lang: 'bash',
            source: `#!/bin/bash
text="Hello Bash World"
file="/var/log/app.tar.gz"

# طول
echo "Length: \${#text}"

# زیررشته
echo "\${text:0:5}"
echo "\${text:6}"

# جایگزینی
echo "\${text/World/Bash}"
echo "\${file//\\//_}"

# حذف پیشوند و پسوند
echo "\${file##*/}"
echo "\${file%.*}"

# تغییر حروف
echo "\${text^^}"
echo "\${text,,}"

# بررسی محتوا
if [[ "$text" == *"Bash"* ]]; then
    echo "Contains Bash"
fi

letters_re='^[A-Za-z ]+$'
if [[ "$text" =~ $letters_re ]]; then
    echo "Only letters and spaces"
fi`
        },
        extra: {
            caption: 'تقسیم، اتصال و حذف فاصله‌های اضافه',
            lang: 'bash',
            source: `# تقسیم با جداکننده
csv="ali,30,tehran"
IFS=, read -r -a fields <<< "$csv"
echo "User: \${fields[0]}, City: \${fields[2]}"

# اتصال عناصر آرایه
printf -v joined "%s, " "\${fields[@]}"
echo "\${joined%, }"

# حذف فاصله‌های ابتدا و انتها با sed
raw="   hello world   "
trimmed=$(printf '%s' "$raw" | sed 's/^[[:space:]]*//; s/[[:space:]]*$//')
echo "[$trimmed]"`

        },
        tip: 'برای کارهای سنگین متنی مثل پردازش CSV یا جایگزینی چندخطی، بسط پارامتر Bash را به سادگی محدود نگه دارید و از awk یا sed استفاده کنید؛ خوانایی و قابلیت نگهداری مهم‌تر است.'
    },
    {
        id: 'bash-here-documents',
        num: '65',
        title: 'Bash Here Documents',
        group: 'Bash Scripting',
        summary: 'Here Document روشی برای فرستادن متن چندخطی به ورودی استاندارد یک دستور در همان اسکریپت است. این امکان برای ساخت فایل پیکربندی، ارسال درخواست به ابزارهای متنی و نوشتن متن‌های چندخطی بدون escapeهای پیچیده بسیار کارآمد است.',
        points: [
            'ساختار <<EOF ... EOF محتوای چندخطی را تا رسیدن به خطی که فقط شامل EOF است به stdin دستور می‌فرستد؛ نام جداکننده می‌تواند هر رشته‌ای باشد.',
            'در here-document بدون نقل‌قول (<<EOF) متغیرها، $(...) و backslashها بسط می‌یابند؛ در شکل نقل‌قول‌شده (<<\'EOF\') متن کاملاً لفظی و بدون بسط است.',
            'عملگر <<-EOF تب‌های ابتدای خطوط محتوا را حذف می‌کند (فقط تب، نه فاصله) و برای خوانایی داخل تابع‌ها یا حلقه‌ها مفید است.',
            'Here String با <<< یک رشته یا متغیر را به stdin می‌فرستد: read -r line <<< "hello" یا grep pattern <<< "$text".',
            'می‌توان here-document را به فایل هدایت کرد: cat > config.ini <<EOF ... EOF یا به یک دستور مثل mysql، sqlite3، python یا ssh داد.',
            'برای جلوگیری از تزریق یا بسط ناخواسته، هر وقت متن نباید با متغیرهای شل تغییر کند از جداکننده نقل‌قول‌شده استفاده کنید؛ مراقب داده‌های نامطمئن که داخل بسط قرار می‌گیرند باشید.',
            'جداکننده پایان باید تنها در خط و بدون فاصله اضافه باشد؛ اگر داخل محتوا لازم است خطی مشابه جداکننده بیاید، نام جداکننده دیگری انتخاب کنید.'
        ],
        table: {
            headers: ['شکل', 'رفتار'],
            rows: [
                ['<<EOF', 'بسط متغیرها و $(...) فعال'],
                ["<<'EOF'", 'متن کاملاً لفظی'],
                ['<<-EOF', 'حذف تب‌های ابتدای خطوط'],
                ['<<< "text"', 'Here String به stdin'],
                ['cat > file <<EOF', 'نوشتن here-doc در فایل'],
                ['cat >> file <<EOF', 'افزودن here-doc به فایل'],
                ['command <<EOF', 'ورودی چندخطی به دستور']
            ]
        },
        code: {
            caption: 'ساخت فایل و ارسال ورودی با here-document',
            lang: 'bash',
            source: `#!/bin/bash
name="MyApp"
port=8080

# ساخت فایل پیکربندی با بسط متغیرها
cat > app.conf <<EOF
name=$name
port=$port
started_at=$(date +%F)
EOF

echo "--- app.conf ---"
cat app.conf

# متن لفظی بدون بسط
cat > literal.txt <<'EOF'
$name should stay as-is
$(date) should not run
EOF

# Here String به دستور
grep -q "port" <<< "$(cat app.conf)" && echo "port found"

# ارسال here-document به read
read -r first second <<EOF
hello world
EOF
echo "first=$first second=$second"`
        },
        extra: {
            caption: 'پیکربندی چندخطی و اسکریپت راه دور',
            lang: 'bash',
            source: `# فایل SQL چندخطی برای sqlite3
sqlite3 app.db <<'SQL'
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
INSERT INTO users (name) VALUES ('Ali');
SQL

# اجرای چند دستور روی سرور راه دور
# ssh user@host bash -s <<'REMOTE'
# echo "Host: $(hostname)"
# df -h /
# REMOTE`
        },
        tip: 'اگر محتوای here-document شامل داده کاربر است، از بسط مستقیم آن در فایل‌های حساس یا دستورهای مخرب پرهیز کنید؛ نقل‌قول جداکننده از تفسیر دستورها و متغیرها جلوگیری می‌کند.'
    },
    {
        id: 'bash-trap',
        num: '66',
        title: 'Bash Trap Signals (trap)',
        group: 'Bash Scripting',
        summary: 'دستور trap یک تابع یا دستور را به رویدادها و سیگنال‌هایی مثل EXIT، INT، TERM و ERR گره می‌زند تا اسکریپت بتواند پاکسازی انجام دهد یا خاتمه را به‌درستی مدیریت کند. این ابزار برای اسکریپت‌هایی که فایل موقت یا قفل می‌سازند ضروری است.',
        points: [
            'ساختار trap \'commands\' SIGNAL... است؛ با trap -p می‌توان trapهای فعلی را دید، با trap -l فهرست سیگنال‌ها را گرفت و با trap - SIGNAL trap را بازنشانی کرد.',
            'رویداد EXIT هنگام خروج عادی یا خطا اجرا می‌شود و جای مناسبی برای حذف فایل‌های موقت و بستن منابع است؛ در EXIT می‌توان از $? برای دیدن کد خروجی استفاده کرد.',
            'سیگنال‌های INT (Ctrl+C، شماره ۲) و TERM (درخواست خاتمه، شماره ۱۵) باید مدیریت شوند تا اسکریپت قبل از خروج پاکسازی کند؛ HUP هم برای قطع ترمینال یا reload کاربرد دارد.',
            'trap \'\' SIGNAL باعث نادیده گرفته شدن سیگنال می‌شود؛ SIGKILL (شماره ۹) و SIGSTOP قابل گرفته شدن نیستند.',
            'رویداد ERR (با set -Ee برای انتشار در تابع و ساب‌شل) هنگام شکست دستور اجرا می‌شود؛ با $LINENO می‌توان شماره خط خطا را چاپ کرد.',
            'توابع پاکسازی باید idempotent باشند (اجرای دوباره خطا ندهد) و در trap EXIT اگر می‌خواهید trap دیگری هم اجرا شود دقت کنید.',
            'در heredoc و دستورهای trap از نقل‌قول مناسب استفاده کنید تا متغیرها در زمان اجرای رویداد بسط یابند نه زمان تعریف trap؛ trap \'echo "$msg"\' INT درست است، نه trap "echo $msg" INT.'
        ],
        table: {
            headers: ['رویداد / سیگنال', 'شماره', 'کاربرد'],
            rows: [
                ['EXIT', '-', 'خروج عادی یا خطا'],
                ['INT', '2', 'وقفه Ctrl+C'],
                ['TERM', '15', 'درخواست خاتمه'],
                ['HUP', '1', 'قطع ترمینال / reload'],
                ['ERR', '-', 'وقوع دستور ناموفق'],
                ['trap -l', '-', 'فهرست سیگنال‌ها'],
                ['trap -p', '-', 'نمایش trapهای فعلی'],
                ['trap - INT', '-', 'بازنشانی trap قبلی']
            ]
        },
        code: {
            caption: 'پاکسازی و مدیریت سیگنال‌ها با trap',
            lang: 'bash',
            source: `#!/bin/bash
set -Eeuo pipefail

# گزارش خطا با شماره خط
trap 'echo "Error at line $LINENO" >&2' ERR

# ساخت پوشه موقت
work_dir="$(mktemp -d)"

cleanup() {
    local status=$?
    rm -rf "$work_dir"
    echo "Cleaned up (exit status: $status)"
}

# پاکسازی در هر خروجی
trap cleanup EXIT

# توقف تمیز با Ctrl+C یا SIGTERM
handle_signal() {
    echo "Interrupted, cleaning up..."
    exit 130
}
trap handle_signal INT TERM

# کار اصلی
echo "Working in $work_dir"
touch "$work_dir/temp.txt"
sleep 1`
        },
        extra: {
            caption: 'قفل‌گذاری و پاکسازی در اسکریپت پشتیبان',
            lang: 'bash',
            source: `#!/bin/bash
set -Eeuo pipefail

lockfile="/tmp/backup.lock"
tmpfile="$(mktemp)"
locked=0

cleanup() {
    rm -f "$tmpfile"
    if [ "$locked" -eq 1 ]; then
        rmdir "$lockfile" 2>/dev/null || true
    fi
}
trap cleanup EXIT

# توقف در صورت اجرای همزمان
if ! mkdir "$lockfile" 2>/dev/null; then
    echo "Another backup is already running" >&2
    exit 1
fi
locked=1

echo "Backup running..."
# ... دستورهای پشتیبان‌گیری ...`
        },
        tip: 'در trap EXIT مراقب باشید دستورهای پاک‌سازی خودشان خطا ندهند، چون با set -e ممکن است قبل از پاکسازی کامل خارج شوید؛ از if یا || true در پاکسازی استفاده کنید و همیشه با یک تست اجرایی trap را بررسی کنید.'
    },
    {
        id: 'bash-cron',
        num: '67',
        title: 'Bash Schedule (cron)',
        group: 'Bash Scripting',
        summary: 'cron سرویس زمان‌بندی در لینوکس است که دستورها و اسکریپت‌ها را در زمان‌های مشخص به‌طور خودکار اجرا می‌کند. یادگیری نحو crontab، تنظیم محیط اجرا و ثبت لاگ برای خودکارسازی‌های واقعی ضروری است.',
        points: [
            'هر خط crontab پنج فیلد زمان دارد: دقیقه (۰-۵۹)، ساعت (۰-۲۳)، روز ماه (۱-۳۱)، ماه (۱-۱۲) و روز هفته (۰-۷، که ۰ و ۷ هر دو یکشنبه هستند) و سپس دستور اجرا می‌آید.',
            'مقادیر می‌توانند عدد مشخص، فهرست با کاما (1,15)، بازه با خط تیره (9-17) یا گام با اسلش (*/5) باشند؛ ستاره یعنی همه مقادیر.',
            'برای ویرایش crontab کاربر از crontab -e، برای دیدن آن از crontab -l و برای حذف کامل از crontab -r استفاده کنید؛ این دستورها به crontab کاربر جاری مربوط‌اند.',
            'عبارت‌های ویژه مثل @reboot، @daily، @midnight، @weekly، @monthly و @hourly میان‌بُرهای رایج هستند.',
            'cron محیط بسیار محدودی دارد و PATH کامل، متغیرهای محیطی شل تعاملی و تنظیمات پروفایل کاربر را معمولاً ندارد؛ در crontab یا اسکریپت مسیرها را مطلق بنویسید و PATH را تنظیم کنید.',
            'خروجی‌های استاندارد به ایمیل کاربر ارسال می‌شود؛ آن را به فایل لاگ یا /dev/null هدایت کنید تا ایمیل‌های ناخواسته تولید نشود یا لاگ داشته باشید.',
            'برای جلوگیری از اجرای همزمان نمونه‌های قبلی از flock استفاده کنید؛ سرویس cron باید فعال باشد (systemctl status cron یا crond) و در موارد پیچیده‌تر می‌توان از systemd timers استفاده کرد.'
        ],
        table: {
            headers: ['فیلد', 'محدوده', 'نمونه'],
            rows: [
                ['دقیقه', '0-59', '*/5 یعنی هر ۵ دقیقه'],
                ['ساعت', '0-23', '2 یعنی ساعت ۲ بامداد'],
                ['روز ماه', '1-31', '1 یعنی روز اول ماه'],
                ['ماه', '1-12', '6 یعنی ژوئن / خرداد-تیر'],
                ['روز هفته', '0-7', '1 دوشنبه، 0/7 یکشنبه'],
                ['@daily', '-', 'معادل 0 0 * * *'],
                ['@reboot', '-', 'یک بار پس از راه‌اندازی'],
                ['--', '-', 'جدا کردن دستور از زمان‌بندی']
            ]
        },
        code: {
            caption: 'نمونه‌های crontab',
            lang: 'bash',
            source: `# ویرایش crontab کاربر فعلی
crontab -e

# نمونه خطوط crontab:
# هر روز ساعت 2:30 بامداد پشتیبان‌گیری
30 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1

# هر 5 دقیقه بررسی سلامت سرویس
*/5 * * * * /usr/local/bin/check-service.sh >/dev/null 2>&1

# دوشنبه‌ها ساعت 9 صبح گزارش هفتگی
0 9 * * 1 /usr/local/bin/weekly-report.sh >> /var/log/report.log 2>&1

# یک بار پس از هر بوت
@reboot /usr/local/bin/start-worker.sh

# دیدن زمان‌بندی‌های فعلی
crontab -l`
        },
        extra: {
            caption: 'اسکریپت پوششی مناسب cron با قفل و PATH',
            lang: 'bash',
            source: `#!/bin/bash
set -euo pipefail

# cron ممکن است PATH کامل نداشته باشد
export PATH="/usr/local/bin:/usr/bin:/bin:$PATH"

log_file="/var/log/backup.log"
lock_file="/tmp/backup-cron.lock"

# جلوگیری از اجرای همزمان
exec 9>"$lock_file"
if ! flock -n 9; then
    echo "$(date): previous backup still running" >> "$log_file"
    exit 0
fi

{
    echo "=== $(date) backup started ==="
    /usr/local/bin/backup.sh
    echo "=== $(date) backup finished ==="
} >> "$log_file" 2>&1`
        },
        tip: 'قبل از سپردن کار به cron، اسکریپت را دستی با همان محیط محدود اجرا کنید (مثلاً env -i PATH=/usr/bin:/bin ./script.sh) تا وابستگی پنهان به متغیرهای شل یا پوشه جاری مشخص شود.'
    }
);
