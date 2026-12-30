(function () {
    const add = dartGroup('Dart Core Libraries');

    add(570, 'Dart Core Library', 'کتابخانهٔ هستهٔ دارت شامل نوع‌های پایه، مجموعه‌ها، رشته‌ها، خطاها و ابزارهای ورودی/خروجی پایه است و بدون import در دسترس است.',
        ['Object، String، int، double، bool و Null در dart:core هستند.', 'List، Map و Set نیز بخشی از هسته‌اند.', 'بسیاری از توابع پرکاربرد مانند print در آن تعریف شده‌اند.'],
        String.raw`void main() {
  String name = 'Dart';
  int version = 3;
  print(name + ' ' + version.toString());
}`,
        String.raw`Dart 3`,
        'برای استفاده از قابلیت‌های بیشتر، کتابخانهٔ مناسب را import کنید.');

    add(571, 'dart:core', 'کتابخانهٔ dart:core پایه‌ای‌ترین کتابخانهٔ دارت است که به‌طور خودکار به هر برنامه اضافه می‌شود.',
        ['نوع‌های Object، num، int، double، String، bool، List، Set، Map.', 'استثناها و Errorها.', 'توابعی مانند print، identical و Uri.'],
        String.raw`void main() {
  List<int> nums = [1, 2, 3];
  print(nums.reduce((a, b) => a + b));
}`,
        String.raw`6`,
        'نیازی به نوشتن import dart:core نیست اما می‌توانید برای شفافیت بنویسید.');

    add(572, 'dart:async', 'کتابخانهٔ dart:async ابزارهای برنامه‌نویسی ناهمگام مانند Future، Stream، Completer، Timer و scheduleMicrotask را فراهم می‌کند.',
        ['Future و Stream نوع‌های اصلی هستند.', 'Timer برای زمان‌بندی کار است.', 'Completer کنترل دستی Future را ممکن می‌کند.'],
        String.raw`import 'dart:async';

Future<void> main() async {
  var value = await Future.value(42);
  print(value);
}`,
        String.raw`42`,
        'برای استفاده از Future و Stream در فایل‌هایی که dart:core کافی نیست، dart:async را import کنید.');

    add(573, 'dart:collection', 'کتابخانهٔ dart:collection مجموعه‌های تخصصی مانند Queue، LinkedList، HashMap و LinkedHashMap را ارائه می‌دهد.',
        ['Queue برای صف و deque مناسب است.', 'LinkedHashMap ترتیب درج را حفظ می‌کند.', 'SplayTreeMap درخت متوازن مرتب دارد.'],
        String.raw`import 'dart:collection';

void main() {
  var queue = Queue<int>();
  queue.addAll([1, 2, 3]);
  print(queue.removeFirst());
  print(queue);
}`,
        String.raw`1\n{2, 3}`,
        'برای صف از Queue استفاده کنید نه List با removeAt(0).');

    add(574, 'dart:convert', 'کتابخانهٔ dart:convert برای تبدیل داده‌ها میان JSON، UTF-8، Base64 و فرمت‌های دیگر استفاده می‌شود.',
        ['jsonEncode و jsonDecode برای JSON.', 'utf8 برای کدگذاری UTF-8.', 'base64Encode و base64Decode برای Base64.'],
        String.raw`import 'dart:convert';

void main() {
  var data = {'name': 'Ali', 'age': 20};
  var encoded = jsonEncode(data);
  print(encoded);
  print(jsonDecode(encoded)['name']);
}`,
        String.raw`{"name":"Ali","age":20}\nAli`,
        'برای داده‌های شبکه و فایل‌ها از dart:convert استفاده کنید.');

    add(575, 'dart:developer', 'کتابخانهٔ dart:developer ابزارهای اشکال‌زدایی مانند log، inspect، Timeline و registerExtension را فراهم می‌کند.',
        ['log برای لاگ ساختاریافته با سطح و نام است.', 'Timeline برای اندازه‌گیری عملکرد است.', 'این کتابخانه در محیط توسعه مفید است.'],
        String.raw`import 'dart:developer' as dev;

void main() {
  dev.log('شروع برنامه', name: 'app');
  print('ok');
}`,
        String.raw`ok`,
        'برای لاگ تولیدی معمولاً از پکیج logging یا ابزار پروژه استفاده کنید.');

    add(576, 'dart:math', 'کتابخانهٔ dart:math توابع و ثابت‌های ریاضی مانند sqrt، pow، sin، cos، min، max و Random را فراهم می‌کند.',
        ['math.pi و math.e ثابت‌ها هستند.', 'Random برای تولید اعداد تصادفی است.', 'توابع مثلثاتی بر حسب رادیان کار می‌کنند.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.sqrt(81));
  print(math.pow(2, 5));
  print(math.max(3, 7));
}`,
        String.raw`9.0\n32\n7`,
        'برای استفاده از اعضای کتابخانه به نام math با پیشوند import کنید.');

    add(577, 'dart:typed_data', 'کتابخانهٔ dart:typed_data نوع‌های دادهٔ باینری با اندازهٔ ثابت مانند Uint8List، Int32List و ByteData را تعریف می‌کند.',
        ['برای کار با بایت‌ها و پروتکل‌های باینری لازم است.', 'Uint8List آرایه‌ای از بایت‌های بدون علامت است.', 'ByteData دید چندنوعی روی بافر می‌دهد.'],
        String.raw`import 'dart:typed_data';

void main() {
  var bytes = Uint8List.fromList([65, 66, 67]);
  print(bytes);
  print(bytes.length);
}`,
        String.raw`[65, 66, 67]\n3`,
        'برای خواندن فایل باینری یا تصویر از TypedData استفاده کنید.');

    add(578, 'dart:io', 'کتابخانهٔ dart:io برای ورودی/خروجی فایل، دایرکتوری، سوکت، HTTP و فرآیندها در محیط‌های غیروب مانند سرور و دسکتاپ استفاده می‌شود.',
        ['File و Directory برای سیستم فایل هستند.', 'HttpClient و HttpServer برای شبکه هستند.', 'در وب در دسترس نیست.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('sample.txt');
  await file.writeAsString('سلام');
  print(await file.readAsString());
  await file.delete();
}`,
        String.raw`سلام`,
        'در کد وب به‌جای dart:io از APIهای وب استفاده کنید.');

    add(579, 'dart:isolate', 'کتابخانهٔ dart:isolate برای ساخت isolateها، ارتباط با پیام و اجرای موازی محاسبات سنگین استفاده می‌شود.',
        ['Isolate.spawn اجرای موازی می‌سازد.', 'ReceivePort و SendPort کانال پیام هستند.', 'حافظه بین isolateها مشترک نیست.'],
        String.raw`import 'dart:isolate';

void worker(SendPort port) => port.send('سلام');

Future<void> main() async {
  var port = ReceivePort();
  await Isolate.spawn(worker, port.sendPort);
  print(await port.first);
  port.close();
}`,
        String.raw`سلام`,
        'برای کارهای CPU-bound از isolate و برای I/O از async استفاده کنید.');

    add(580, 'dart:ffi', 'کتابخانهٔ dart:ffi امکان فراخوانی کد بومی C و تعامل با کتابخانه‌های بومی را در پلتفرم‌های پشتیبانی‌شده فراهم می‌کند.',
        ['DynamicLibrary برای بارگذاری کتابخانه است.', 'Pointer و Struct برای تعامل با حافظه بومی.', 'نیازمند آشنایی با ABI و امنیت حافظه است.'],
        String.raw`import 'dart:ffi';

void main() {
  // نمونهٔ مفهومی: بارگذاری کتابخانهٔ بومی
  print('FFI در دسترس است');
}`,
        String.raw`FFI در دسترس است`,
        'FFI را فقط وقتی لازم است به کار ببرید و کد بومی را با دقت مدیریت کنید.');

    add(581, 'dart:html', 'کتابخانهٔ dart:html برای دسترسی به DOM، رویدادها، Canvas، Storage و APIهای مرورگر در برنامه‌های وب قدیمی استفاده می‌شود.',
        ['برای وب است و در سرور در دسترس نیست.', 'در پروژه‌های جدید اغلب از package:web استفاده می‌شود.', 'با js_interop و web ترکیب می‌شود.'],
        String.raw`// مخصوص برنامه وب
// import 'dart:html';
// document.querySelector('#title')!.textContent = 'سلام';

void main() {
  print('نمونه وب');
}`,
        String.raw`نمونه وب`,
        'برای پروژه‌های جدید وب package:web و dart:js_interop توصیه می‌شود.');

    add(582, 'dart:js_interop', 'کتابخانهٔ dart:js_interop تعامل نوع‌امن با JavaScript را با نوع‌هایی مانند JSString، JSNumber و JSObject فراهم می‌کند.',
        ['برای فراخوانی APIهای مرورگر.', 'از @JS و external استفاده می‌شود.', 'در وب و Wasm کاربرد دارد.'],
        String.raw`import 'dart:js_interop';

@JS('console.log')
external void log(JSString message);

void main() {
  log('سلام از Dart'.toJS);
}`,
        String.raw`سلام از Dart`,
        'استفاده از js_interop نسبت به dart:js قدیمی امن‌تر و مدرن‌تر است.');

    add(583, 'dart:wasm', 'کتابخانهٔ dart:wasm برای تعامل با WebAssembly در محیط‌های پشتیبانی‌شده استفاده می‌شود و اجرای کد باینری را ممکن می‌کند.',
        ['مکمل dart:js_interop است.', 'در محیط‌های وب و runtimeهای خاص کاربرد دارد.', 'API آن به نسخهٔ ابزار و پلتفرم وابسته است.'],
        String.raw`void main() {
  print('WebAssembly برای اجرای سریع در مرورگر');
}`,
        String.raw`WebAssembly برای اجرای سریع در مرورگر`,
        'برای تعامل Wasm از مستندات نسخهٔ Dart خود استفاده کنید.');

    add(584, 'Core Library APIs', 'APIهای کتابخانه‌های هسته شامل کلاس‌ها، توابع و ثابت‌هایی هستند که رفتار استاندارد دارت را تعریف می‌کنند.',
        ['مستندات رسمی api.dart.dev مرجع کامل است.', 'بسیاری از APIها در dart:core و dart:async قرار دارند.', 'نسخهٔ زبان و SDK را در نظر بگیرید.'],
        String.raw`void main() {
  var text = '  Dart  ';
  print(text.trim().toLowerCase());
  print(Uri.parse('https://example.com').host);
}`,
        String.raw`dart\nexample.com`,
        'برای هر API، نوع پارامترها و رفتار خطا را در مستندات بررسی کنید.');

    add(585, 'Date and Time', 'دارت برای کار با تاریخ و زمان کلاس‌های DateTime و Duration و ابزارهای قالب‌بندی دارد.',
        ['DateTime یک لحظهٔ زمانی است.', 'Duration یک بازهٔ زمانی است.', 'برای منطقهٔ زمانی و تقویم از intl استفاده کنید.'],
        String.raw`void main() {
  var now = DateTime(2026, 12, 30, 10, 30);
  var duration = Duration(hours: 2, minutes: 15);
  print(now.add(duration));
}`,
        String.raw`2026-12-30 12:45:00.000`,
        'برای تاریخ‌های محلی و UTC، isUtc را در نظر بگیرید.');

    add(586, 'DateTime', 'کلاس DateTime یک نقطهٔ زمانی با تاریخ و ساعت را نمایش می‌دهد و امکانات مقایسه، محاسبه و تبدیل منطقهٔ زمانی دارد.',
        ['DateTime.now زمان فعلی را می‌دهد.', 'DateTime.utc زمان جهانی می‌سازد.', 'parse و tryParse رشته را به زمان تبدیل می‌کنند.'],
        String.raw`void main() {
  var date = DateTime(2026, 1, 15);
  print(date.year);
  print(date.month);
  print(date.day);
  print(date.weekday);
}`,
        String.raw`2026\n1\n15\n4`,
        'weekday از ۱ (دوشنبه) تا ۷ (یکشنبه) است.');

    add(587, 'Duration', 'کلاس Duration یک بازهٔ زمانی بر حسب میکروثانیه نگه می‌دارد و برای محاسبات زمانی و تایمرها استفاده می‌شود.',
        ['با ثانیه، دقیقه، ساعت یا روز ساخته می‌شود.', 'دارای inSeconds، inMinutes و مقایسه است.', 'می‌توان آن را به DateTime اضافه یا کم کرد.'],
        String.raw`void main() {
  var d = Duration(hours: 1, minutes: 30);
  print(d.inMinutes);
  print(d.inSeconds);
  print(d + Duration(minutes: 15));
}`,
        String.raw`90\n5400\n1:45:00.000000`,
        'Duration تغییرناپذیر است؛ عملیات آن مقدار جدید برمی‌گرداند.');

    add(588, 'Date Formatting', 'قالب‌بندی تاریخ در دارت هسته محدود است و برای قالب‌های پیشرفته از پکیج intl یا متدهای toString استفاده می‌شود.',
        ['toIso8601String خروجی استاندارد می‌دهد.', 'می‌توان اجزا را دستی قالب‌بندی کرد.', 'DateFormat در پکیج intl قالب‌های locale-aware دارد.'],
        String.raw`void main() {
  var d = DateTime(2026, 3, 7, 9, 5);
  var text = d.year.toString() + '/' +
      d.month.toString().padLeft(2, '0') + '/' +
      d.day.toString().padLeft(2, '0');
  print(text);
  print(d.toIso8601String());
}`,
        String.raw`2026/03/07\n2026-03-07T09:05:00.000`,
        'برای نمایش به کاربر فارسی از intl و locale مناسب استفاده کنید.');

    add(589, 'Date Calculations', 'محاسبات تاریخ با add، subtract، difference و مقایسه‌های isAfter و isBefore انجام می‌شود.',
        ['DateTime.add یک Duration اضافه می‌کند.', 'difference فاصلهٔ دو تاریخ را Duration می‌دهد.', 'مقایسه با isBefore، isAfter و == انجام می‌شود.'],
        String.raw`void main() {
  var start = DateTime(2026, 1, 1);
  var end = DateTime(2026, 1, 11);
  print(end.difference(start).inDays);
  print(start.add(Duration(days: 5)));
  print(end.isAfter(start));
}`,
        String.raw`10\n2026-01-06 00:00:00.000\ntrue`,
        'در محاسبهٔ روزها، ساعت و منطقهٔ زمانی را در نظر بگیرید.');

    add(590, 'JSON', 'JSON فرمت متنی استاندارد تبادل داده است و در دارت با کتابخانهٔ dart:convert کدگذاری و رمزگشایی می‌شود.',
        ['JSON از نوع‌های رشته، عدد، بولین، null، لیست و شیء پشتیبانی می‌کند.', 'jsonEncode و jsonDecode توابع اصلی هستند.', 'نوع‌های Dart باید به Map/List و بازگشت تبدیل شوند.'],
        String.raw`import 'dart:convert';

void main() {
  var jsonText = '{"name":"Sara","scores":[18,20]}';
  var data = jsonDecode(jsonText) as Map<String, dynamic>;
  print(data['name']);
  print((data['scores'] as List).length);
}`,
        String.raw`Sara\n2`,
        'خروجی jsonDecode از نوع dynamic است و باید با دقت تبدیل شود.');

    add(591, 'JSON Encoding', 'کدگذاری JSON با jsonEncode شیءهای Dart مانند Map و List را به رشتهٔ JSON تبدیل می‌کند.',
        ['Map<String, dynamic> به شیء JSON تبدیل می‌شود.', 'لیست‌ها به آرایه تبدیل می‌شوند.', 'اشیای سفارشی باید به Map تبدیل شوند.'],
        String.raw`import 'dart:convert';

void main() {
  var user = {
    'name': 'Ali',
    'active': true,
    'roles': ['user', 'admin'],
  };
  print(jsonEncode(user));
}`,
        String.raw`{"name":"Ali","active":true,"roles":["user","admin"]}`,
        'برای خوانایی بیشتر می‌توانید از JsonEncoder.withIndent استفاده کنید.');

    add(592, 'JSON Decoding', 'رمزگشایی JSON با jsonDecode رشته را به ساختارهای Dart یعنی Map، List، String، num، bool و null تبدیل می‌کند.',
        ['نتیجه از نوع dynamic است.', 'برای اطمینان از نوع، cast یا type check انجام دهید.', 'خطای فرمت با FormatException گزارش می‌شود.'],
        String.raw`import 'dart:convert';

void main() {
  String text = '{"id":7,"ok":true}';
  Map<String, dynamic> data = jsonDecode(text);
  int id = data['id'] as int;
  print(id + 1);
}`,
        String.raw`8`,
        'ورودی JSON نامعتبر را در try/catch بررسی کنید.');

    add(593, 'JSON Serialization', 'سریال‌سازی JSON یعنی تبدیل شیءهای برنامه به ساختار قابل ذخیره یا ارسال و بازسازی آن‌ها در سمت مقصد.',
        ['مدل‌ها معمولاً متد toJson و سازندهٔ fromJson دارند.', 'jsonEncode/Decode کار تبدیل نهایی را انجام می‌دهند.', 'برای پروژه‌های بزرگ از code generation استفاده می‌شود.'],
        String.raw`import 'dart:convert';

class User {
  final String name;
  final int age;
  User(this.name, this.age);
  Map<String, dynamic> toJson() => {'name': name, 'age': age};
}

void main() {
  print(jsonEncode(User('Sara', 22).toJson()));
}`,
        String.raw`{"name":"Sara","age":22}`,
        'تبدیل را در مدل متمرکز کنید تا تکرار نداشته باشید.');

    add(594, 'Custom JSON Conversion', 'تبدیل سفارشی JSON یعنی نوشتن سازنده و متدهای اختصاصی برای مدل‌هایی با فیلدهای محاسبه‌شده، تاریخ یا نوع‌های تودرتو.',
        ['fromJson داده را اعتبارسنجی و تبدیل می‌کند.', 'toJson فقط فیلدهای قابل ذخیره را برمی‌گرداند.', 'برای enum و DateTime تبدیل صریح بنویسید.'],
        String.raw`class Event {
  final String title;
  final DateTime date;
  Event(this.title, this.date);

  factory Event.fromJson(Map<String, dynamic> json) {
    return Event(json['title'] as String, DateTime.parse(json['date'] as String));
  }

  Map<String, dynamic> toJson() => {
        'title': title,
        'date': date.toIso8601String(),
      };
}

void main() {
  var json = {'title': 'جلسه', 'date': '2026-01-01T10:00:00.000'};
  print(Event.fromJson(json).date.year);
}`,
        String.raw`2026`,
        'در fromJson برای فیلدهای اجباری خطای واضح بدهید.');

    add(595, 'Regular Expressions', 'عبارت‌های باقاعده الگوهایی برای جستجو، تطبیق و جایگزینی متن هستند و با کلاس RegExp در دارت استفاده می‌شوند.',
        ['RegExp الگو را از رشته یا الگو می‌سازد.', 'متدهای hasMatch، firstMatch و allMatches دارند.', 'پرچم‌ها مانند caseSensitive و multiLine رفتار را تغییر می‌دهند.'],
        String.raw`void main() {
  var pattern = RegExp(r'\d+');
  print(pattern.hasMatch('order 42'));
  print(pattern.allMatches('a1b22').map((m) => m.group(0)).toList());
}`,
        String.raw`true\n[1, 22]`,
        'از رشتهٔ خام r برای الگوهای regex استفاده کنید تا escape ساده‌تر باشد.');

    add(596, 'RegExp', 'کلاس RegExp یک الگوی باقاعده را نمایش می‌دهد و امکان بررسی، یافتن و جایگزینی تطبیق‌ها را فراهم می‌کند.',
        ['سازنده: RegExp(pattern, caseSensitive: true)', 'pattern می‌تواند String یا RegExp باشد.', 'isUnicode و multiLine هم قابل تنظیم‌اند.'],
        String.raw`void main() {
  var re = RegExp(r'^[a-z]+$', caseSensitive: false);
  print(re.hasMatch('Dart'));
  print(re.hasMatch('Dart3'));
}`,
        String.raw`true\nfalse`,
        'برای regexهای پیچیده از multiLine و dotAll آگاهانه استفاده کنید.');

    add(597, 'RegExp Patterns', 'الگوهای RegExp از اجزایی مانند کلاس‌های کاراکتر، تکرار، گروه، anchor و انتخاب تشکیل می‌شوند.',
        ['[a-z] محدوده، \\d رقم و \\w کاراکتر کلمه است.', 'ستاره و + تکرار را کنترل می‌کنند.', '^ و $ ابتدا و انتهای خط را می‌بندند.'],
        String.raw`void main() {
  var email = RegExp(r'^[\w.]+@[\w]+\.[a-z]{2,}$');
  print(email.hasMatch('ali@example.com'));
  print(email.hasMatch('bad-email'));
}`,
        String.raw`true\nfalse`,
        'الگو را با تست‌های متنوع بسنجید و از regexهای خیلی پیچیده پرهیز کنید.');

    add(598, 'RegExp Matching', 'تطبیق regex با hasMatch، firstMatch، allMatches و string.matchAsPrefix انجام می‌شود.',
        ['hasMatch فقط وجود تطبیق را می‌دهد.', 'firstMatch اولین تطبیق را برمی‌گرداند.', 'allMatches همهٔ تطبیق‌ها را lazy می‌دهد.'],
        String.raw`void main() {
  var re = RegExp(r'\d+');
  var text = 'a12b345';
  var first = re.firstMatch(text);
  print(first?.group(0));
  print(re.allMatches(text).length);
}`,
        String.raw`12\n2`,
        'firstMatch ممکن است null برگرداند؛ با ?. امن دسترسی بگیرید.');

    add(599, 'RegExp Groups', 'گروه‌های پرانتزی بخش‌هایی از تطبیق را جدا می‌کنند و با group(index) یا groupNamed قابل دسترسی‌اند.',
        ['group(0) کل تطبیق است.', 'گروه‌های بعدی با 1، 2 و ... شماره می‌گیرند.', 'گروه نام‌دار با (?<name>...) تعریف می‌شود.'],
        String.raw`void main() {
  var re = RegExp(r'(\d{4})-(\d{2})-(\d{2})');
  var m = re.firstMatch('2026-12-30')!;
  print(m.group(1));
  print(m.group(2));
  print(m.group(3));
}`,
        String.raw`2026\n12\n30`,
        'گروه‌ها را برای استخراج بخش‌های ساختارمند متن به کار ببرید.');
})();
