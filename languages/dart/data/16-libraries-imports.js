(function () {
    const add = dartGroup('Dart Libraries and Imports');

    add(547, 'Dart Libraries', 'کتابخانه واحد سازمان‌دهی کد در دارت است که فایل‌ها، کلاس‌ها، توابع و متغیرها را با قاعده‌های دسترسی مشخص گروه‌بندی می‌کند.',
        ['هر فایل Dart یک کتابخانه است مگر با part به کتابخانهٔ دیگری متصل شود.', 'کتابخانه‌ها با import استفاده می‌شوند.', 'اعضای عمومی و خصوصی در سطح کتابخانه تعریف می‌شوند.'],
        String.raw`import 'dart:math';

void main() {
  print(math.max(3, 7));
}`,
        String.raw`7`,
        'کد را به کتابخانه‌های کوچک با مسئولیت روشن تقسیم کنید.');

    add(548, 'Dart Core Libraries', 'دارت مجموعه‌ای از کتابخانه‌های هسته مانند dart:core، dart:math، dart:async، dart:convert و dart:io دارد.',
        ['dart:core به‌طور خودکار import می‌شود.', 'dart:io فقط در سمت سرور و دسکتاپ در دسترس است.', 'dart:html مختص وب است.'],
        String.raw`import 'dart:math';

void main() {
  print(math.sqrt(16));
}`,
        String.raw`4.0`,
        'برای هر قابلیت کتابخانهٔ استاندارد متناظر را import کنید.');

    add(549, 'Library Declaration', 'اعلان کتابخانه با دستور library و در صورت نیاز نام اختیاری انجام می‌شود و اگر حذف شود نام از مسیر فایل مشتق می‌شود.',
        ['نحو: library my_library;', 'نام باید شناسهٔ معتبر باشد.', 'در Dart 3library نام‌گذاری برای بیشتر فایل‌ها اختیاری است.'],
        String.raw`library my_utils;

String hello() => 'سلام';

void main() {
  print(hello());
}`,
        String.raw`سلام`,
        'برای more خوانایی می‌توانید نام کتابخانه را حذف و به نام فایل تکیه کنید.');

    add(550, 'Library Imports', 'وارد کردن کتابخانه با دستور import و مسیر رشته‌ای انجام می‌شود تا اعضای عمومی آن در فایل جاری در دسترس باشند.',
        ['مسیر می‌تواند dart:...، package:... یا نسبی باشد.', 'چند import مجاز است.', 'import در بالای فایل قرار می‌گیرد.'],
        String.raw`import 'dart:convert';

void main() {
  print(jsonEncode({'ok': true}));
}`,
        String.raw`{"ok":true}`,
        'فقط کتابخانه‌هایی را import کنید که واقعاً استفاده می‌شوند.');

    add(551, 'Import Statements', 'دستور import نام کتابخانه و در صورت نیاز پیشوند یا محدودکنندهٔ show/hide را مشخص می‌کند.',
        ['نحو: import uri as prefix;', 'می‌توان show یا hide اضافه کرد.', 'import باید قبل از کد اجرایی باشد.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.pi.toStringAsFixed(2));
}`,
        String.raw`3.14`,
        'پیشوند نام‌های عمومی را از تداخل محافظت می‌کند.');

    add(552, 'Relative Imports', 'وارد کردن نسبی با مسیر فایل نسبت به فایل جاری انجام می‌شود و برای فایل‌های هم‌پروژه مناسب است.',
        ['نحو: import models/user.dart;', 'مسیر با ./ یا ../ یا نام فایل شروع می‌شود.', 'برای کتابخانه‌های خارجی از package استفاده کنید.'],
        String.raw`// lib/models/user.dart
class User {
  final String name;
  User(this.name);
}

// lib/main.dart
import 'models/user.dart';

void main() {
  print(User('Ali').name);
}`,
        String.raw`Ali`,
        'مسیرهای نسبی را کوتاه و منطبق با ساختار پوشه نگه دارید.');

    add(553, 'Package Imports', 'وارد کردن بسته‌ای با پیشوند package: و نام بسته همراه با مسیر داخل lib انجام می‌شود.',
        ['نحو: package:my_app/utils.dart', 'نام بسته در pubspec.yaml تعریف می‌شود.', 'برای کدهای قابل استفادهٔ مجدد و وابستگی‌ها رایج است.'],
        String.raw`// lib/src/logger.dart
void log(String message) => print('[LOG] ' + message);

// test/logger_test.dart
import 'package:my_app/src/logger.dart';

void main() {
  log('ok');
}`,
        String.raw`[LOG] ok`,
        'برای پرهیز از مسیرهای شکننده از package imports استفاده کنید.');

    add(554, 'Library Prefixes', 'پیشوند کتابخانه با as تعریف می‌شود و اعضای کتابخانه با نام پیشوند قابل دسترسی‌اند.',
        ['نحو: import dart:math as math;', 'از تداخل نام جلوگیری می‌کند.', 'پیشوند می‌تواند هر شناسهٔ معتبر باشد.'],
        String.raw`import 'dart:math' as m;

void main() {
  print(m.min(5, 2));
  print(m.max(5, 2));
}`,
        String.raw`2
5`,
        'پیشوند کوتاه و معنادار مانند math یا convert انتخاب کنید.');

    add(555, 'Import Aliases', 'نام مستعار یا alias همان پیشوند کتابخانه است که امکان دسترسی با نام کوتاه‌تر یا جلوگیری از تضاد نام را می‌دهد.',
        ['با as در دستور import تعریف می‌شود.', 'در کل فایل ثابت است.', 'می‌توان دو کتابخانه با نام‌های مشابه را با alias جدا کرد.'],
        String.raw`import 'dart:math' as math;

void main() {
  var circle = 2 * math.pi * 5;
  print(circle.toStringAsFixed(1));
}`,
        String.raw`31.4`,
        'برای کدهای عمومی alias را واضح انتخاب کنید.');

    add(556, 'show Keyword', 'کلمهٔ کلیدی show در import مشخص می‌کند فقط اعضای نام‌برده‌شده از کتابخانه وارد شوند.',
        ['نحو: import dart:math show sqrt;', 'بقیهٔ اعضا در دسترس نیستند.', 'می‌توان چند نام را با کاما آورد.'],
        String.raw`import 'dart:math' show sqrt, pi;

void main() {
  print(sqrt(9));
  print(pi.toStringAsFixed(2));
}`,
        String.raw`3.0
3.14`,
        'show وابستگی 실제 استفاده‌شده را شفاف می‌کند.');

    add(557, 'hide Keyword', 'کلمهٔ کلیدی hide اعضای مشخصی را از کتابخانهٔ واردشده پنهان می‌کند.',
        ['نحو: import dart:math hide tan;', 'بقیهٔ اعضا در دسترس می‌مانند.', 'برای جلوگیری از تداخل نام مفید است.'],
        String.raw`import 'dart:math' hide max;

void main() {
  print(min(4, 9));
}`,
        String.raw`4`,
        'hide را وقتی به‌کار ببرید که نام متضاد با کد شما دارد.');

    add(558, 'Export Statements', 'دستور export اعضای یک کتابخانه را بدون تعریف آن‌ها در فایل جاری، برای مصرف‌کنندگان کتابخانه بازصادر می‌کند.',
        ['نحو: export models/user.dart;', 'برای ساخت فایل barrel یا نقطهٔ ورود کتابخانه رایج است.', 'می‌توان show و hide را با export هم به کار برد.'],
        String.raw`// lib/models/user.dart
class User {}

// lib/models.dart
export 'user.dart';

// main.dart
import 'models.dart';

void main() {
  print(User());
}`,
        String.raw`Instance of 'User'`,
        'export باعث می‌شود مصرف‌کننده یک import ساده داشته باشد.');

    add(559, 'Library Exports', 'صادر کردن کتابخانه یعنی تعیین اینکه کدام اعضا و کتابخانه‌ها برای مصرف‌کنندگان بیرونی قابل مشاهده باشند.',
        ['اعضای عمومی کتابخانه صادر می‌شوند.', 'با export و show می‌توان سطح API را کنترل کرد.', 'اعضای _ هرگز صادر نمی‌شوند.'],
        String.raw`// lib/math_utils.dart
int square(int x) => x * x;

// lib/math.dart
export 'math_utils.dart' show square;

// main.dart
import 'math.dart';

void main() {
  print(square(6));
}`,
        String.raw`36`,
        'API عمومی کتابخانه را تا حد امکان باریک و مستند نگه دارید.');

    add(560, 'Part Directives', 'دستور part فایل دیگری را به کتابخانهٔ جاری متصل می‌کند تا اعضای خصوصی بین آن‌ها به اشتراک گذاشته شود.',
        ['نحو: part «models/user.g.dart»;', 'فایل part نمی‌تواند import مستقل داشته باشد.', 'برای تولید کد و تقسیم فایل بزرگ استفاده می‌شود.'],
        String.raw`// lib/app.dart
part 'piece.dart';

String greeting() => helper();

void main() {
  print(greeting());
}

// lib/piece.dart
part of 'app.dart';

String helper() => 'سلام';`,
        String.raw`سلام`,
        'فایل‌های part را فقط وقتی استفاده کنید که به اشتراک اعضای خصوصی نیاز دارید.');

    add(561, 'part of Directive', 'دستور part of در فایل قطعه مشخص می‌کند که این فایل متعلق به کدام کتابخانهٔ اصلی است.',
        ['نحو: part of «app.dart»;', 'باید با part در فایل اصلی جفت باشد.', 'فایل part از importهای والد استفاده می‌کند.'],
        String.raw`// lib/main_lib.dart
import 'dart:math';
part 'math_part.dart';

void main() {
  print(distance());
}

// lib/math_part.dart
part of 'main_lib.dart';

double distance() => sqrt(25);`,
        String.raw`5.0`,
        'امروزه بیشتر برای فایل‌های تولیدشده مانند *.g.dart استفاده می‌شود.');

    add(562, 'Deferred Imports', 'وارد کردن تأخیری با deferred as کتابخانه را فقط هنگام اولین استفاده بارگذاری می‌کند و برای کاهش حجم اولیه در وب مفید است.',
        ['نحو: import «heavy.dart» deferred as heavy;', 'فراخوانی با heavy.loadLibrary() بارگذاری می‌شود.', 'سپس اعضا با پیشوند قابل استفاده‌اند.'],
        String.raw`import 'dart:math' deferred as math;

Future<void> main() async {
  await math.loadLibrary();
  print(math.max(2, 3));
}`,
        String.raw`3`,
        'deferred import بیشتر در Dart web کاربرد دارد تا بار اولیه کم شود.');

    add(563, 'Lazy Loading', 'بارگذاری تنبل یعنی کتابخانه یا داده فقط زمانی بارگذاری شود که واقعاً نیاز است و نه در شروع برنامه.',
        ['deferred import نمونهٔ بارگذاری تنبل کد است.', 'Future و Stream نیز محاسبات را تنبل اجرا می‌کنند.', 'بهبود زمان راه‌اندازی را ممکن می‌کند.'],
        String.raw`import 'dart:math' deferred as math;

Future<void> main() async {
  print('قبل');
  await math.loadLibrary();
  print(math.sqrt(16));
}`,
        String.raw`قبل
4.0`,
        'بارگذاری تنبل وقتی مفید است که بخش سنگین همیشه لازم نباشد.');

    add(564, 'Library Privacy', 'حریم خصوصی در سطح کتابخانه است: اعضای شروع‌شده با _ فقط در همان کتابخانه و فایل‌های part آن قابل دسترسی‌اند.',
        ['بین فایل‌های معمولی که import می‌کنند اعضای _ دیده نمی‌شوند.', 'partها همان کتابخانه‌اند و _ را می‌بینند.', 'این قاعده در کلاس‌ها و سطح بالا یکسان است.'],
        String.raw`// lib/a.dart
String _secret() => 'مخفی';
String publicInfo() => _secret();

void main() {
  print(publicInfo());
}`,
        String.raw`مخفی`,
        'جزئیات پیاده‌سازی را با _ از API عمومی جدا کنید.');

    add(565, 'Private Identifiers', 'شناسه‌های خصوصی نام‌هایی هستند که با زیرخط شروع می‌شوند و فقط در کتابخانهٔ تعریف‌کننده قابل استفاده‌اند.',
        ['شامل کلاس، تابع، متغیر، فیلد و متد می‌شود.', 'از بیرون کتابخانه در دسترس نیستند.', 'در تست‌ها می‌توان با part یا قرار دادن تست در همان کتابخانه دسترسی داشت.'],
        String.raw`class Account {
  double _balance = 0;
  void deposit(double x) => _balance += x;
  double get balance => _balance;
}

void main() {
  var a = Account()..deposit(20);
  print(a.balance);
}`,
        String.raw`20.0`,
        'هر چیزی که مصرف‌کننده لازم ندارد را خصوصی کنید.');

    add(566, 'Public APIs', 'API عمومی مجموعه‌ای از کلاس‌ها، توابع و اعضایی است که کتابخانه برای استفادهٔ بیرونی تضمین و مستند می‌کند.',
        ['اعضای بدون _ بخشی از API هستند.', 'تغییرات ناسازگار در آن‌ها نسخهٔ اصلی را می‌شکند.', 'باید نام‌گذاری و نوع‌دهی روشن داشته باشند.'],
        String.raw`class UserService {
  final List<String> _users = [];
  void add(String name) => _users.add(name);
  int get count => _users.length;
}

void main() {
  var service = UserService()..add('Ali');
  print(service.count);
}`,
        String.raw`1`,
        'برای API عمومی مستندسازی و تست قراردادی انجام دهید.');

    add(567, 'Library Organization', 'سازمان‌دهی کتابخانه یعنی تقسیم کد به فایل‌ها و پوشه‌های منطقی با نام‌گذاری و وابستگی‌های روشن.',
        ['هر کتابخانه را روی یک مسئله متمرکز کنید.', 'وابستگی‌ها را یک‌طرفه نگه دارید تا حلقه ایجاد نشود.', 'از فایل‌های barrel برای صادرات منظم استفاده کنید.'],
        String.raw`// lib/src/utils/math.dart
double average(List<num> values) {
  if (values.isEmpty) return 0;
  return values.reduce((a, b) => a + b) / values.length;
}

void main() {
  print(average([2, 4, 6]));
}`,
        String.raw`4.0`,
        'ساختار پوشه را ساده و متناسب با اندازهٔ پروژه نگه دارید.');

    add(568, 'Creating Custom Libraries', 'ساخت کتابخانهٔ سفارشی یعنی نوشتن فایل‌های Dart با API عمومی مشخص و import کردن آن‌ها در بخش‌های دیگر برنامه.',
        ['توابع و کلاس‌های عمومی را بدون _ تعریف کنید.', 'اعضای کمکی را private نگه دارید.', 'فقط وابستگی‌های لازم را import کنید.'],
        String.raw`// lib/utils/format.dart
String formatPrice(int price) => price.toString() + ' تومان';

// lib/main.dart
import 'utils/format.dart';

void main() {
  print(formatPrice(5000));
}`,
        String.raw`5000 تومان`,
        'هر کتابخانه را طوری بنویسید که بدون دانستن جزئیات داخلی قابل استفاده باشد.');

    add(569, 'Library Documentation', 'مستندسازی کتابخانه با کامنت‌های /// در ابتدای فایل و اعضای عمومی انجام می‌شود و dart doc از آن مستندات HTML می‌سازد.',
        ['هدف کتابخانه را در بالای فایل توضیح دهید.', 'اعضای عمومی را با /// مستند کنید.', 'مثال‌های کوتاه و محدودیت‌ها را ذکر کنید.'],
        String.raw`/// توابع کمکی برای قالب‌بندی متن.
library text_utils;

/// متن را با حرف بزرگ شروع می‌کند.
String capitalize(String value) {
  if (value.isEmpty) return value;
  return value.substring(0, 1).toUpperCase() + value.substring(1);
}

void main() {
  print(capitalize('dart'));
}`,
        String.raw`Dart`,
        'کامنت‌های /// را به‌روز نگه دارید تا مستندات با کد هم‌خوان بمانند.');
})();
