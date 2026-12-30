(function () {
    const add = dartGroup('Dart Basic Syntax');

    add(25, 'Dart Syntax', 'نحو دارت از زبان‌هایی مانند جاوا و جاوااسکریپت الهام گرفته و بر خوانایی و ایمنی نوع تأکید دارد.',
        ['هر دستور معمولاً با نقطه‌ویرگول تمام می‌شود.', 'بلوک‌های کد با آکولاد مشخص می‌شوند.', 'دارت به حساسیت حروف بزرگ و کوچک اهمیت می‌دهد.'],
        String.raw`void main() {
  int count = 3;
  print(count);
}`,
        String.raw`3`,
        'ساختار برنامه را ساده نگه دارید و از نام‌های معنادار استفاده کنید.');

    add(26, 'Dart Program Structure', 'یک برنامهٔ دارت از دستورات import، اعلان‌های سطح بالا و تابع main تشکیل می‌شود.',
        ['import کتابخانه‌ها در ابتدای فایل می‌آید.', 'می‌توان کلاس‌ها و توابع را در سطح بالا تعریف کرد.', 'اجرای برنامه همیشه از main شروع می‌شود.'],
        String.raw`import 'dart:math' as math;

int square(int n) => n * n;

void main() {
  print(square(4));
}`,
        String.raw`16`,
        'ترتیب importها را استاندارد نگه دارید تا کد تمیز بماند.');

    add(27, 'Dart main() Function', 'تابع main نقطهٔ ورود اجرای هر برنامهٔ دارت است و می‌تواند آرگومان‌ها و مقدار بازگشتی داشته باشد.',
        ['main می‌تواند void یا Future<void> باشد.', 'آرگومان‌های خط فرمان به‌صورت List<String> دریافت می‌شوند.', 'بدون main برنامه اجرا نمی‌شود.'],
        String.raw`void main() {
  print('Program started');
}`,
        String.raw`Program started`,
        'در برنامه‌های وب، main در فایل entrypoint صدا زده می‌شود.');

    add(28, 'Dart Statements', 'دستور یا statement یک عمل کامل مانند اعلان متغیر، شرط، حلقه یا فراخوانی تابع است.',
        ['دستورها با ; از هم جدا می‌شوند.', 'بلوک‌ها می‌توانند چند دستور را گروه‌بندی کنند.', 'در Dart هر اعلان نیز یک statement است.'],
        String.raw`void main() {
  int a = 10;
  a = a + 5;
  print(a);
}`,
        String.raw`15`,
        'انتهای هر دستور را با semicolon مشخص کنید.');

    add(29, 'Dart Expressions', 'عبارت یا expression مقداری تولید می‌کند و می‌تواند شامل متغیر، عملگر و فراخوانی تابع باشد.',
        ['عبارت‌ها مقدار دارند و درون دستورها استفاده می‌شوند.', 'عملگرها تقدم و ترتیب خاصی دارند.', 'توابع پیکانی بدنه را به‌صورت یک expression می‌نویسند.'],
        String.raw`void main() {
  int result = (2 + 3) * 4;
  print(result);
}`,
        String.raw`20`,
        'پرانتز تقدم عملگرها را روشن می‌کند.');

    add(30, 'Dart Code Blocks', 'بلوک کد مجموعه‌ای از دستورات بین آکولاد است و دامنهٔ متغیرهای محلی را تعیین می‌کند.',
        ['متغیر تعریف‌شده در بلوک بیرون آن قابل دسترسی نیست.', 'بلوک‌ها در توابع، شرط‌ها و حلقه‌ها استفاده می‌شوند.', 'بلوک‌های تودرتو دامنه‌های جدا دارند.'],
        String.raw`void main() {
  int x = 1;
  {
    int x = 2;
    print('inner: $x');
  }
  print('outer: $x');
}`,
        String.raw`inner: 2
outer: 1`,
        'سایه‌انداختن متغیرها می‌تواند خوانایی را کم کند.');

    add(31, 'Dart Identifiers', 'شناسه نامی است که برای متغیر، تابع، کلاس و کتابخانه انتخاب می‌شود و قواعد مشخصی دارد.',
        ['شناسه با حرف، _ یا $ شروع می‌شود و شامل رقم هم می‌شود.', 'کلمات کلیدی نمی‌توانند شناسه باشند.', 'حروف بزرگ و کوچک متفاوت هستند.'],
        String.raw`void main() {
  String firstName = 'Ali';
  int _age = 20;
  print('$firstName: $_age');
}`,
        String.raw`Ali: 20`,
        'نام‌های معنادار انتخاب کنید و از نام‌های تک‌حرفی غیرضروری پرهیز کنید.');

    add(32, 'Dart Keywords', 'کلمات کلیدی دارت معانی خاصی در زبان دارند و نمی‌توانند به‌عنوان شناسهٔ معمولی استفاده شوند.',
        ['کلماتی مانند if، class، return و final کلمات کلیدی هستند.', 'بعضی کلمات contextual هستند و در جای خاص معنا دارند.', 'شناسه‌های رزروشده در فصل بعد بررسی می‌شوند.'],
        String.raw`void main() {
  final String message = 'Keywords are reserved';
  print(message);
}`,
        String.raw`Keywords are reserved`,
        'ویرایشگرها کلمات کلیدی را با رنگ متفاوت نشان می‌دهند.');

    add(33, 'Dart Reserved Words', 'واژه‌های رزروشده واژه‌هایی هستند که استفاده از آن‌ها به‌عنوان شناسه ممنوع است یا رفتار خاصی دارد.',
        ['واژه‌هایی مانند var، dynamic، mixin و await رزرو شده‌اند.', 'برخی واژه‌ها فقط در زمینه‌های خاص رزرو هستند.', 'در نسخه‌های جدید دارت ممکن است فهرست تغییر کند.'],
        String.raw`void main() {
  // var class = 1; // خطا
  var value = 1;
  print(value);
}`,
        String.raw`1`,
        'برای نام‌گذاری از واژه‌های رزروشده استفاده نکنید.');

    add(34, 'Dart Naming Conventions', 'قراردادهای نام‌گذاری دارت شامل lowerCamelCase برای متغیرها و upperCamelCase برای کلاس‌ها است.',
        ['نام توابع و متغیرها lowerCamelCase است.', 'نام کلاس‌ها و نوع‌ها UpperCamelCase است.', 'نام ثابت‌ها معمولاً lowerCamelCase یا SCREAMING_SNAKE_CASE در سطح ماژول است.'],
        String.raw`class UserProfile {
  final String firstName;
  UserProfile(this.firstName);
}

void main() {
  print(UserProfile('Sara').firstName);
}`,
        String.raw`Sara`,
        'دستور dart format و linter قراردادها را بررسی می‌کنند.');

    add(35, 'Dart Semicolons', 'نقطه‌ویرگول پایان دستور را مشخص می‌کند و در دارت اجباری است.',
        ['فراموش کردن ; خطای کامپایل است.', 'بعد از تعریف کلاس یا تابع آکولاد پایانی ; لازم نیست.', 'در importها و دستورات ساده ; می‌آید.'],
        String.raw`void main() {
  int x = 5;
  print(x);
}`,
        String.raw`5`,
        'ویرایشگرها معمولاً محل کمبود semicolon را نشان می‌دهند.');

    add(36, 'Dart Comments', 'کامنت‌ها متن‌هایی برای توضیح کد هستند و توسط کامپایلر نادیده گرفته می‌شوند.',
        ['سه نوع کامنت تک‌خطی، چندخطی و مستندسازی وجود دارد.', 'کامنت‌های مستندسازی با /// شروع می‌شوند.', 'کامنت خوب «چرایی» کد را توضیح می‌دهد.'],
        String.raw`void main() {
  // نقطهٔ شروع برنامه
  print('Comments are ignored');
}`,
        String.raw`Comments are ignored`,
        'کد خودتوضیح بهتر از کامنت‌های زیاد است.');

    add(37, 'Single-Line Comments', 'کامنت تک‌خطی با // شروع می‌شود و تا پایان همان خط ادامه دارد.',
        ['می‌توان آن را در انتهای خط کد هم نوشت.', 'کامنت تک‌خطی در محاسبهٔ کد اثری ندارد.', 'برای توضیح کوتاه مناسب است.'],
        String.raw`void main() {
  int total = 2 * 3; // محاسبهٔ ضرب
  print(total);
}`,
        String.raw`6`,
        'از کامنت انتهای خط برای توضیح کوتاه استفاده کنید.');

    add(38, 'Multi-Line Comments', 'کامنت چندخطی بین /* و */ قرار می‌گیرد و می‌تواند چند خط را بپوشاند.',
        ['در دارت کامنت‌های چندخطی تودرتو پشتیبانی می‌شوند.', 'برای غیرفعال کردن موقت بخشی از کد مفید است.', 'کامنت مستندسازی برای توضیح API بهتر است.'],
        String.raw`void main() {
  /*
    این برنامه مقدار 7 را چاپ می‌کند.
  */
  print(7);
}`,
        String.raw`7`,
        'کامنت‌های چندخطی طولانی را کوتاه و مرتب نگه دارید.');

    add(39, 'Documentation Comments', 'کامنت مستندسازی با /// نوشته می‌شود و ابزار dart doc از آن مستندات می‌سازد.',
        ['/// قبل از اعلان کلاس، تابع یا متغیر می‌آید.', 'می‌توان از Markdown و ارجاع [symbol] استفاده کرد.', 'dart doc این توضیحات را به HTML تبدیل می‌کند.'],
        String.raw`/// مجموع دو عدد صحیح را برمی‌گرداند.
int addNumbers(int a, int b) => a + b;

void main() {
  print(addNumbers(2, 3));
}`,
        String.raw`5`,
        'مستندسازی عمومی API را جدی بگیرید.');

    add(40, 'Dart Output', 'در دارت برای نمایش اطلاعات به کاربر از print یا کتابخانهٔ dart:io استفاده می‌شود.',
        ['print مقدار را به شکل خوانا به stdout می‌نویسد.', 'stdout کنترل بیشتری روی نوشتن می‌دهد.', 'برای برنامه‌های وب از console یا DOM استفاده می‌شود.'],
        String.raw`void main() {
  print('Hello');
  print(42);
  print(true);
}`,
        String.raw`Hello
42
true`,
        'print هم برای نمایش و هم برای اشکال‌زدایی ساده مفید است.');

    add(41, 'print() Function', 'تابع print یک تابع سطح بالا است که هر شیء را با toString به خروجی استاندارد می‌نویسد.',
        ['print در dart:core تعریف شده و نیاز به import ندارد.', 'در انتهای خروجی یک newline اضافه می‌کند.', 'می‌تواند چند مقدار را با هم چاپ کند.'],
        String.raw`void main() {
  print('Result: ' + (5 * 6).toString());
  print('Done');
}`,
        String.raw`Result: 30
Done`,
        'برای فرمت‌دهی پیچیده‌تر از رشته‌های درون‌یابی‌شده استفاده کنید.');

    add(42, 'Standard Output', 'خروجی استاندارد یا stdout جریانی برای نوشتن متن برنامه است و با dart:io کنترل مستقیم آن ممکن است.',
        ['print به stdout می‌نویسد.', 'stdout.write متن را بدون newline می‌نویسد.', 'برای نوشتن خطا از stderr استفاده می‌شود.'],
        String.raw`import 'dart:io';

void main() {
  stdout.write('Hello ');
  stdout.writeln('World');
}`,
        String.raw`Hello World`,
        'این قابلیت فقط در برنامه‌های غیروب در دسترس است.');

    add(43, 'Dart Input', 'ورودی در دارت بسته به نوع برنامه از stdin، آرگومان‌های خط فرمان یا کتابخانه‌های وب خوانده می‌شود.',
        ['در خط فرمان stdin.readLineSync() متن می‌خواند.', 'آرگومان‌ها به main(List<String> args) می‌آیند.', 'در برنامه‌های وب ورودی از رویدادهای DOM می‌آید.'],
        String.raw`import 'dart:io';

void main() {
  stdout.write('Name: ');
  String? name = stdin.readLineSync();
  print('Hello, ' + (name ?? 'guest'));
}`,
        String.raw`Name: Hello, guest`,
        'در این نمونه بدون ورودی، مقدار پیش‌فرض guest چاپ می‌شود.');

    add(44, 'Standard Input', 'ورودی استاندارد یا stdin جریانی برای خواندن داده از کاربر یا پایپ‌لاین است.',
        ['stdin.readLineSync() یک خط را برمی‌گرداند و در پایان null می‌دهد.', 'برای خواندن بایت‌ها از stdin.readByteSync استفاده می‌شود.', 'همیشه خروجی null را مدیریت کنید.'],
        String.raw`import 'dart:io';

void main() {
  String? line = stdin.readLineSync();
  print(line == null ? 'No input' : line.toUpperCase());
}`,
        String.raw`No input`,
        'هنگام اجرا در ترمینال می‌توانید یک خط وارد کنید.');

    add(45, 'Command-Line Arguments', 'آرگومان‌های خط فرمان از طریق پارامتر args در main در دسترس برنامه قرار می‌گیرند.',
        ['args یک List<String> است.', 'dar run bin/main.dart ali 20 آرگومان‌ها را می‌فرستد.', 'آرگومان‌ها همیشه رشته هستند و باید تبدیل شوند.'],
        String.raw`void main(List<String> args) {
  if (args.isEmpty) {
    print('No arguments');
  } else {
    print('Count: ' + args.length.toString());
  }
}`,
        String.raw`No arguments`,
        'در صورت نیاز آرگومان‌ها را با int.tryParse به عدد تبدیل کنید.');

    add(46, 'Dart String Interpolation', 'درون‌یابی رشته به شما اجازه می‌دهد مقدار متغیرها و عبارات را داخل رشته قرار دهید.',
        ['با $name مقدار یک متغیر درج می‌شود.', 'برای عبارت‌ها از ${...} استفاده می‌شود.', 'این قابلیت جایگزین تمیز concatenation است.'],
        String.raw`void main() {
  String name = 'Mina';
  int age = 21;
  print('$name is $age');
}`,
        String.raw`Mina is 21`,
        'برای درج عبارت پیچیده از آکولاد بعد از $ استفاده کنید.');

    add(47, 'Dart String Templates', 'قالب رشته یا string template همان رشته‌های چندخطی و درون‌یابی‌شده در دارت است.',
        ['رشته‌های سه‌نقل‌قولی امکان نوشتن متن چندخطی را می‌دهند.', 'درون‌یابی هم در رشته‌های معمولی و هم چندخطی کار می‌کند.', 'می‌توان برای جلوگیری از تفسیر escape از raw string استفاده کرد.'],
        String.raw`void main() {
  String title = 'Report';
  String text = '''
Title: $title
Status: OK
''';
  print(text.trim());
}`,
        String.raw`Title: Report
Status: OK`,
        'برای رشته‌های خام از r قبل از نقل‌قول استفاده کنید.');

    add(48, 'Dart Assertions', 'assert برای بررسی شرط‌هایی است که باید در حالت debug برقرار باشند و در production معمولاً غیرفعال است.',
        ['assert در حالت توسعه اجرا می‌شود.', 'با dart run --enable-asserts قابل فعال‌سازی است.', 'نباید برای اعتبارسنجی ورودی کاربر استفاده شود.'],
        String.raw`void main() {
  int age = 20;
  assert(age >= 18, 'Age must be at least 18');
  print('Assertion passed');
}`,
        String.raw`Assertion passed`,
        'assert را برای بررسی فرض‌های داخلی برنامه به کار ببرید.');

    add(49, 'Dart Syntax Errors', 'خطای نحوی زمانی رخ می‌دهد که کد با قواعد زبان هماهنگ نباشد و کامپایلر یا analyzer آن را گزارش می‌کند.',
        ['نبود semicolon یا پرانتز بسته از خطاهای رایج است.', 'analyzer خطا را قبل از اجرا نشان می‌دهد.', 'خطای نحوی مانع کامپایل برنامه می‌شود.'],
        String.raw`void main() {
  // print('missing semicolon') // این خط خطای نحوی دارد
  print('Syntax is valid');
}`,
        String.raw`Syntax is valid`,
        'پیام خطای analyzer را کامل بخوانید تا ریشهٔ مشکل را پیدا کنید.');

    add(50, 'Dart Formatting', 'فرمت‌دهی کد ظاهر یکنواخت و خوانایی را حفظ می‌کند و با دستور dart format انجام می‌شود.',
        ['dart format فایل‌ها را با سبک رسمی دارت مرتب می‌کند.', 'می‌توان از فرمت خودکار در ویرایشگر استفاده کرد.', 'قالب‌بندی بخشی از Effective Dart است.'],
        String.raw`void main() {
  var total=1+2;
  print('Total: $total');
}`,
        String.raw`Total: 3`,
        'دستور dart format . را روی پروژه اجرا کنید.');
})();
