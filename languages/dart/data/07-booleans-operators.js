(function () {
    const add = dartGroup('Dart Booleans and Operators');

    add(162, 'Dart Booleans', 'بولین نوعی داده با دو مقدار true و false است که در تصمیم‌گیری و کنترل جریان برنامه نقش اساسی دارد.',
        ['نوع bool فقط دو مقدار دارد.', 'حاصل مقایسه‌ها bool است.', 'در دارت شرط‌ها فقط bool می‌پذیرند.'],
        String.raw`void main() {
  bool isOpen = true;
  bool isClosed = false;
  print(isOpen);
  print(isClosed);
}`,
        String.raw`true
false`,
        'از نام‌های is..., has... و can... برای متغیرهای بولین استفاده کنید.');

    add(163, 'Boolean Values', 'مقادیر بولین true و false هستند و می‌توان آن‌ها را از عبارات منطقی یا تابع‌ها دریافت کرد.',
        ['true و false کلمات کلیدی هستند.', 'نتیجهٔ مقایسه‌ها بولین است.', 'مقادیر دیگر به bool تبدیل نمی‌شوند.'],
        String.raw`void main() {
  bool valid = 10 > 5;
  print(valid);
  print(!valid);
}`,
        String.raw`true
false`,
        'در دارت نمی‌توان از اعداد یا رشته‌ها به‌عنوان شرط بولین استفاده کرد.');

    add(164, 'Boolean Expressions', 'عبارت بولین ترکیبی از مقادیر و عملگرهای منطقی است که مقدار true یا false تولید می‌کند.',
        ['مقایسه و عملگرهای &&، ||، ! نمونه‌اند.', 'short-circuit باعث می‌شود بخش دوم در صورت نیاز ارزیابی شود.', 'پرانتز تقدم را روشن می‌کند.'],
        String.raw`void main() {
  int age = 20;
  bool hasId = true;
  bool allowed = age >= 18 && hasId;
  print(allowed);
}`,
        String.raw`true`,
        'شرط‌های پیچیده را با پرانتز یا متغیرهای میانی خواناتر کنید.');

    add(165, 'Boolean Operations', 'عملیات بولین شامل AND، OR و NOT است که با &&، || و ! انجام می‌شوند.',
        ['&& فقط وقتی true می‌دهد که هر دو طرف true باشند.', '|| اگر یک طرف true باشد true می‌دهد.', '! مقدار را برعکس می‌کند.'],
        String.raw`void main() {
  bool a = true;
  bool b = false;
  print(a && b);
  print(a || b);
  print(!b);
}`,
        String.raw`false
true
true`,
        'عملگر شرطی ?: جایگزین فشردهٔ if/else برای مقادیر ساده است.');

    add(166, 'Dart Operators', 'عملگرها نمادهایی هستند که عملیات روی مقادیر مانند محاسبه، مقایسه، منطق و تخصیص را انجام می‌دهند.',
        ['دسته‌ها: حسابی، مقایسه، منطقی، بیتی، تخصیص و نوع.', 'عملگرها اولویت و جهت ارزیابی دارند.', 'بعضی عملگرها را می‌توان روی کلاس‌ها بارگذاری کرد.'],
        String.raw`void main() {
  int a = 8;
  int b = 3;
  print(a + b);
  print(a > b);
  print(a % b);
}`,
        String.raw`11
true
2`,
        'برای آشنایی کامل هر دسته را در درس‌های بعدی بخوانید.');

    add(167, 'Arithmetic Operators', 'عملگرهای حسابی شامل +، -، *، /، ~/ و % برای محاسبات عددی استفاده می‌شوند.',
        ['+ جمع، - تفریق و * ضرب است.', '/ تقسیم اعشاری و ~/ تقسیم صحیح است.', '% باقیمانده را برمی‌گرداند.'],
        String.raw`void main() {
  int a = 9;
  int b = 4;
  print(a + b);
  print(a - b);
  print(a * b);
  print(a / b);
  print(a ~/ b);
  print(a % b);
}`,
        String.raw`13
5
36
2.25
2
1`,
        'خروجی / همیشه double است حتی اگر تقسیم دقیق باشد.');

    add(168, 'Assignment Operators', 'عملگر تخصیص مقدار را در متغیر ذخیره می‌کند و نسخه‌های مرکب آن محاسبه و تخصیص را ترکیب می‌کنند.',
        ['= مقدار ساده را اختصاص می‌دهد.', '+=، -=، *= و /= محاسبه و جایگزینی انجام می‌دهند.', '??= فقط در صورت null بودن مقدار می‌دهد.'],
        String.raw`void main() {
  int total = 10;
  total += 5;
  total *= 2;
  print(total);
}`,
        String.raw`30`,
        'عملگرهای مرکب کد را کوتاه‌تر و خواناتر می‌کنند.');

    add(169, 'Comparison Operators', 'عملگرهای مقایسه شامل ==، !=، <، >، <= و >= هستند و همیشه مقدار bool برمی‌گردانند.',
        ['== برابری مقدار را بررسی می‌کند.', 'برای اشیای سفارشی می‌توان == را override کرد.', 'مرتبه‌ای بودن با < و > روی اعداد و رشته‌ها کار می‌کند.'],
        String.raw`void main() {
  int a = 5;
  int b = 8;
  print(a == b);
  print(a != b);
  print(a < b);
  print(a >= b);
}`,
        String.raw`false
true
true
false`,
        'برای مقایسهٔ ترتیب اشیای سفارشی از Comparable و compareTo استفاده کنید.');

    add(170, 'Logical Operators', 'عملگرهای منطقی &&، || و ! مقادیر بولین را ترکیب یا معکوس می‌کنند.',
        ['&& و || ارزیابی کوتاه‌مدت دارند.', 'می‌توان نامتغیرها را در ?. و شرایط امن به کار برد.', 'برای شرط‌های چندبخشی از پرانتز استفاده کنید.'],
        String.raw`void main() {
  bool loggedIn = true;
  bool isAdmin = false;
  print(loggedIn && (isAdmin || true));
  print(!isAdmin);
}`,
        String.raw`true
true`,
        'ترتیب ارزیابی && و || را با پرانتز صریح کنید.');

    add(171, 'Type Test Operators', 'عملگرهای آزمون نوع شامل is، is! و as هستند و برای بررسی و تبدیل نوع در زمان اجرا کاربرد دارند.',
        ['is سازگاری نوع را بررسی می‌کند.', 'is! نتیجهٔ منفی می‌دهد.', 'as تبدیل صریح انجام می‌دهد.'],
        String.raw`void main() {
  Object value = 'Dart';
  print(value is String);
  print(value is! int);
  print((value as String).length);
}`,
        String.raw`true
true
4`,
        'قبل از as مطمئن شوید نوع درست است یا از is استفاده کنید.');

    add(172, 'Null Operators', 'عملگرهای null به مدیریت مقادیر null کمک می‌کنند و شامل ?.، ??، ??= و ! هستند.',
        ['?. دسترسی امن به عضو را ممکن می‌کند.', '?? مقدار جایگزین برای null می‌دهد.', '??= فقط وقتی مقدار null است تخصیص می‌دهد.'],
        String.raw`void main() {
  String? name;
  print(name?.length);
  print(name ?? 'unknown');
  name ??= 'Dart';
  print(name);
}`,
        String.raw`null
unknown
Dart`,
        'از عملگرهای null برای کد کوتاه و ایمن استفاده کنید.');

    add(173, 'Null-Aware Operators', 'عملگرهای آگاه از null رفتار امن در برابر null را فراهم می‌کنند و از خطای زمان اجرا جلوگیری می‌نمایند.',
        ['?. در صورت null بودن کل زنجیره را متوقف می‌کند.', '?? زنجیرهٔ جایگزین می‌دهد.', '...? برای spread ایمن در مجموعه‌هاست.'],
        String.raw`void main() {
  List<int>? numbers;
  print(numbers?.length ?? 0);
  List<int> extra = [1, 2];
  print([0, ...?numbers, ...extra]);
}`,
        String.raw`0
[0, 1, 2]`,
        'null-aware spread از خطای null در ساخت مجموعه جلوگیری می‌کند.');

    add(174, 'Conditional Operator', 'عملگر شرطی با نوشتن شرط ? مقدار۱ : مقدار۲ یکی از دو مقدار را انتخاب می‌کند.',
        ['معادل کوتاه if/else است.', 'فقط برای یک عبارت مناسب است نه چند دستور.', 'می‌توان آن را تودرتو کرد اما خوانایی کاهش می‌یابد.'],
        String.raw`void main() {
  int age = 17;
  String status = age >= 18 ? 'بزرگسال' : 'کودک';
  print(status);
}`,
        String.raw`کودک`,
        'شرط‌های پیچیده را با if/else یا switch بنویسید.');

    add(175, 'Ternary Operator', 'عملگر سه‌گانه یا ternary همان ?: است و سه بخش شرط، نتیجهٔ true و نتیجهٔ false دارد.',
        ['در عبارت‌ها قابل استفاده است.', 'هر دو شاخه باید از نظر نوع سازگار باشند.', 'برای مقدار پیش‌فرض سریع مناسب است.'],
        String.raw`void main() {
  int stock = 0;
  print(stock > 0 ? 'موجود' : 'ناموجود');
  print((stock > 0 ? 10 : 20) + 5);
}`,
        String.raw`ناموجود
25`,
        'برای تصمیم‌های چندحالته از switch expression استفاده کنید.');

    add(176, 'Increment Operators', 'عملگر ++ مقدار متغیر عددی را یک واحد افزایش می‌دهد و می‌تواند پیشوندی یا پسوندی باشد.',
        ['++x ابتدا افزایش سپس مقدار را برمی‌گرداند.', 'x++ مقدار فعلی سپس افزایش می‌دهد.', 'روی اعداد صحیح و اعشاری کار می‌کند.'],
        String.raw`void main() {
  int count = 5;
  print(count++);
  print(count);
  print(++count);
}`,
        String.raw`5
6
7`,
        'تفاوت پیشوند و پسوند در عبارت‌های بزرگ‌تر مهم می‌شود.');

    add(177, 'Decrement Operators', 'عملگر -- مقدار متغیر را یک واحد کاهش می‌دهد و پیشوندی و پسوندی است.',
        ['--x ابتدا کاهش سپس برگردان.', 'x-- ابتدا مقدار قبلی را برمی‌گرداند.', 'در حلقه‌ها برای شمارش معکوس کاربرد دارد.'],
        String.raw`void main() {
  int count = 3;
  print(count--);
  print(count);
  print(--count);
}`,
        String.raw`3
2
1`,
        'در حلقه‌ها از --i برای شمارش معکوس استفاده کنید.');

    add(178, 'Unary Operators', 'عملگرهای یکانی روی یک عملوند کار می‌کنند و شامل -، !، ~، ++ و -- هستند.',
        ['-x علامت عدد را برعکس می‌کند.', '!x مقدار بولین را معکوس می‌کند.', '~x بیت‌ها را معکوس می‌کند.'],
        String.raw`void main() {
  int x = 5;
  print(-x);
  print(!true);
  print(~0);
}`,
        String.raw`-5
false
-1`,
        'عملگرهای یکانی را با فاصله و پرانتز واضح بنویسید.');

    add(179, 'Bitwise Operators', 'عملگرهای بیتی روی نمایش دودویی اعداد صحیح عمل می‌کنند و شامل &، |، ^ و ~ هستند.',
        ['& AND بیتی است.', '| OR بیتی و ^ XOR است.', '~ مکمل بیتی است.'],
        String.raw`void main() {
  int a = 0b1010;
  int b = 0b1100;
  print(a & b);
  print(a | b);
  print(a ^ b);
}`,
        String.raw`8
14
6`,
        'عملگرهای بیتی در پرچم‌ها و برنامه‌های سطح پایین رایج‌اند.');

    add(180, 'Shift Operators', 'عملگرهای شیفت << و >> بیت‌های یک عدد صحیح را به چپ یا راست منتقل می‌کنند.',
        ['<< معادل ضرب در توان‌های ۲ است.', '>> بیت‌ها را به راست می‌برد.', '>>> شیفت پر کردن صفر دارد.'],
        String.raw`void main() {
  int value = 4;
  print(value << 1);
  print(value >> 1);
  print(-8 >>> 1);
}`,
        String.raw`8
2
9223372036854775804`,
        'خروجی >>> برای اعداد منفی با >> متفاوت است.');

    add(181, 'Cascade Operator', 'عملگر cascade با .. اجازه می‌دهد چند عملیات روی یک شیء انجام دهید و خود شیء را برگردانید.',
        ['.. متد یا فیلد را فراخوانی می‌کند و شیء اصلی را برمی‌گرداند.', 'زنجیرهٔ آن کد ساخت اشیا را فشرده می‌کند.', 'قابل استفاده برای List، StringBuffer و کلاس‌ها.'],
        String.raw`void main() {
  var list = <int>[]
    ..add(1)
    ..add(2)
    ..add(3);
  print(list);
}`,
        String.raw`[1, 2, 3]`,
        'برای فراخوانی متدهای تنظیماتی متعدد cascade خوانایی را بالا می‌برد.');

    add(182, 'Cascade Notation', 'نوشتار cascade با .. برای زنجیره‌سازی عملیات بدون تکرار نام شیء استفاده می‌شود.',
        ['در هر خط می‌توان ..newField یا ..method نوشت.', 'اگر متد مقداری برگرداند، cascade آن را نادیده می‌گیرد.', 'برای ساخت پیکربندی‌ها مناسب است.'],
        String.raw`class User {
  String name = '';
  int age = 0;
}

void main() {
  var user = User()
    ..name = 'Ali'
    ..age = 25;
  print(user.name + ' ' + user.age.toString());
}`,
        String.raw`Ali 25`,
        'در cascade اولیه‌سازی فیلدها نقطه‌ویرگول فقط در پایان زنجیره می‌آید.');

    add(183, 'Null-Aware Cascade', 'کاسکید آگاه از null با ?.. اجازه می‌دهد زنجیرهٔ عملیات را فقط روی شیء غیرnull اجرا کنید.',
        ['اگر شیء null باشد کل زنجیره کوتاه می‌شود.', 'در ادامهٔ زنجیره از .. استفاده می‌شود.', 'برای پیکربندی اختیاری مفید است.'],
        String.raw`void main() {
  StringBuffer? buffer;
  buffer?..write('Hi');
  buffer = StringBuffer();
  buffer..write('Hello')..write(' Dart');
  print(buffer.toString());
}`,
        String.raw`Hello Dart`,
        'در کاسکید آگاه از null، اولین عملگر ?.. و بقیه .. هستند.');

    add(184, 'Operator Precedence', 'اولویت عملگرها تعیین می‌کند کدام عملگر ابتدا ارزیابی شود.',
        ['ضرب و تقسیم قبل از جمع و تفریق‌اند.', 'عملگرهای تکانی بالاترین اولویت را دارند.', 'پرانتز اولویت را صریح تغییر می‌دهد.'],
        String.raw`void main() {
  int a = 2 + 3 * 4;
  int b = (2 + 3) * 4;
  print(a);
  print(b);
}`,
        String.raw`14
20`,
        'برای جلوگیری از ابهام از پرانتز استفاده کنید.');

    add(185, 'Operator Associativity', 'جهت شرکت‌پذیری عملگرها مشخص می‌کند که عملگرهای هم‌اولویت از چپ به راست یا راست به چپ ارزیابی شوند.',
        ['بیشتر عملگرهای حسابی چپ‌شرکت‌پذیرند.', 'تخصیص = و ?: راست‌شرکت‌پذیرند.', 'ترکیب پرانتز و ترتیب را روشن می‌کند.'],
        String.raw`void main() {
  int a = 10 - 3 - 2;
  int b = 10 - (3 - 2);
  print(a);
  print(b);
}`,
        String.raw`5
9`,
        'ترکیب عملگرهای هم‌اولویت با پرانتز خوانا می‌شود.');

    add(186, 'Operator Overloading', 'عملگر بارگذاری‌شده یعنی تعریف رفتار عملگر برای کلاس سفارشی با کلمهٔ کلیدی operator.',
        ['عملگرهای +، -، == و [] را می‌توان روی کلاس تعریف کرد.', 'باید امضای متد با نوع بازگشتی درست باشد.', 'برخی عملگرها مانند ?? را نمی‌توان بارگذاری کرد.'],
        String.raw`class Point {
  final int x;
  final int y;
  Point(this.x, this.y);

  Point operator +(Point other) => Point(x + other.x, y + other.y);

  @override
  String toString() => '($x, $y)';
}

void main() {
  print(Point(1, 2) + Point(3, 4));
}`,
        String.raw`(4, 6)`,
        'فقط وقتی عملگر معنای طبیعی و روشنی دارد آن را بارگذاری کنید.');
})();
