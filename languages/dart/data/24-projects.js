(function () {
    const add = dartGroup('Dart Projects and Practical Development');

    add(804, 'Dart Console Application', 'برنامهٔ کنسولی دارت از main، ورودی args و کتابخانهٔ dart:io برای تعامل با ترمینال و فایل استفاده می‌کند.',
        ['ورودی و خروجی را جدا و قابل تست طراحی کنید.', 'کد خروجی و خطاها را مدیریت کنید.', 'با dart run اجرا و با dart compile exe توزیع کنید.'],
        String.raw`import 'dart:io';

void main(List<String> args) {
  var name = args.isEmpty ? 'دوست' : args.first;
  stdout.writeln('سلام ' + name);
}`,
        String.raw`سلام دوست`,
        'منطق را در توابع خالص بنویسید تا تست کنسول ساده باشد.');

    add(805, 'Dart Calculator', 'ماشین‌حساب دارت یک تمرین کلاسیک برای تمرین تابع‌ها، شرط‌ها، ورودی و مدیریت خطا است.',
        ['عملگرها را در map یا switch مدیریت کنید.', 'تقسیم بر صفر و ورودی نامعتبر را بررسی کنید.', 'نمایش نتیجه را با قالب مناسب انجام دهید.'],
        String.raw`double calculate(double a, double b, String op) {
  return switch (op) {
    '+' => a + b,
    '-' => a - b,
    '*' => a * b,
    '/' => b == 0 ? throw ArgumentError('تقسیم بر صفر') : a / b,
    _ => throw ArgumentError('عملگر نامعتبر'),
  };
}

void main() {
  print(calculate(8, 2, '+'));
  print(calculate(8, 2, '/'));
}`,
        String.raw`10.0
4.0`,
        'ورودی را قبل از محاسبه اعتبارسنجی و خطا را به پیام کاربر تبدیل کنید.');

    add(806, 'Dart Number Guessing Game', 'بازی حدس عدد از ورودی کاربر، عدد تصادفی، حلقه و بازخورد بزرگ‌تر/کوچک‌تر استفاده می‌کند.',
        ['عدد هدف را با Random تولید کنید.', 'تا حدس درست ادامه دهید.', 'تعداد تلاش‌ها را محدود یا بشمارید.'],
        String.raw`import 'dart:math';

void main() {
  var target = Random(1).nextInt(10) + 1;
  var guess = 4;
  var tries = 0;
  while (true) {
    tries++;
    if (guess == target) {
      print('درست در ' + tries.toString() + ' تلاش');
      break;
    }
    if (guess < target) {
      print('بزرگ‌تر');
    } else {
      print('کوچک‌تر');
    }
    break;
  }
}`,
        String.raw`بزرگ‌تر`,
        'در نسخهٔ واقعی از stdin.readLineSync بخوانید و ورودی نامعتبر را دوباره بخواهید.');

    add(807, 'Dart To-Do Application', 'برنامهٔ کارها شامل افزودن، نمایش، علامت‌زدن انجام‌شده و حذف کار است و برای تمرین مدل و مجموعه‌ها مناسب است.',
        ['مدل Todo با شناسه، عنوان و وضعیت تعریف کنید.', 'عملیات را در کلاس مدیریت کنید.', 'داده‌ها را در فایل یا JSON ذخیره کنید.'],
        String.raw`class Todo {
  final int id;
  final String title;
  bool done;
  Todo(this.id, this.title, {this.done = false});
}

void main() {
  var todos = <Todo>[];
  todos.add(Todo(1, 'خواندن دارت'));
  var second = Todo(2, 'تمرین');
  second.done = true;
  todos.add(second);
  print(todos.where((t) => !t.done).map((t) => t.title).toList());
}`,
        String.raw`[خواندن دارت]`,
        'شناسه‌ها را یکتا نگه دارید و تغییر وضعیت را از طریق سرویس انجام دهید.');

    add(808, 'Dart Contact Management Application', 'برنامهٔ مدیریت مخاطبان شامل ذخیرهٔ نام، تلفن، جستجو، حذف و جلوگیری از تکراری است.',
        ['مدل Contact با اعتبارسنجی بسازید.', 'جستجو را روی نام و شماره انجام دهید.', 'داده‌ها را در JSON یا پایگاه داده ذخیره کنید.'],
        String.raw`class Contact {
  final String name;
  final String phone;
  Contact(this.name, this.phone);
}

void main() {
  var contacts = <Contact>[
    Contact('Ali', '09120000000'),
    Contact('Sara', '09121111111'),
  ];
  var found = contacts.where((c) => c.name.contains('Sa')).toList();
  print(found.first.phone);
}`,
        String.raw`09121111111`,
        'شماره تلفن را رشته نگه دارید نه عدد تا صفر ابتدایی حفظ شود.');

    add(809, 'Dart File Management Application', 'برنامهٔ مدیریت فایل با dart:io پوشه‌ها را می‌سازد، فایل‌ها را می‌خواند، کپی یا حذف می‌کند و مسیرها را مدیریت می‌کند.',
        ['مسیرها را با path join امن بسازید.', 'وجود و دسترسی فایل را بررسی کنید.', 'از حذف ناخواسته جلوگیری کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var dir = Directory('demo_files');
  await dir.create(recursive: true);
  var file = File('demo_files/note.txt');
  await file.writeAsString('سلام');
  print(await file.path.endsWith('note.txt'));
  await dir.delete(recursive: true);
}`,
        String.raw`true`,
        'عملیات مخرب را فقط روی مسیرهای تأییدشده انجام دهید.');

    add(810, 'Dart JSON Application', 'برنامهٔ JSON داده‌های مدل را به JSON تبدیل، ذخیره و بازیابی می‌کند و برای تنظیمات و API مفید است.',
        ['مدل به Map تبدیل شود.', 'jsonEncode و jsonDecode را در try/catch استفاده کنید.', 'نوع فیلدها را اعتبارسنجی کنید.'],
        String.raw`import 'dart:convert';

class Note {
  final String title;
  final bool pinned;
  Note(this.title, this.pinned);
  Map<String, dynamic> toJson() => {'title': title, 'pinned': pinned};
}

void main() {
  var text = jsonEncode(Note('خرید', true).toJson());
  var map = jsonDecode(text) as Map<String, dynamic>;
  print(map['title']);
  print(map['pinned']);
}`,
        String.raw`خرید
true`,
        'برای دادهٔ ذخیره‌شده همیشه مسیر مهاجرت نسخهٔ مدل را در نظر بگیرید.');

    add(811, 'Dart REST API Client', 'کلاینت REST API درخواست‌های HTTP را ارسال، پاسخ را بررسی و دادهٔ JSON را به مدل تبدیل می‌کند.',
        ['از پکیج http یا HttpClient استفاده کنید.', 'وضعیت پاسخ و خطای شبکه را بررسی کنید.', 'هدرها و timeout را تنظیم کنید.'],
        String.raw`import 'dart:convert';
import 'dart:io';

Future<void> main() async {
  var client = HttpClient();
  var req = await client.getUrl(Uri.parse('https://example.com'));
  var res = await req.close();
  var body = await res.transform(utf8.decoder).join();
  print(res.statusCode == 200);
  print(body.isNotEmpty);
  client.close();
}`,
        String.raw`true
true`,
        'کلید API را در کد کلاینت عمومی قرار ندهید و در سرور نگه دارید.');

    add(812, 'Dart HTTP Server', 'سرور HTTP دارت با HttpServer.bind ساخته می‌شود و درخواست‌ها را مسیریابی و پاسخ می‌دهد.',
        ['متد و مسیر را بررسی کنید.', 'پاسخ JSON با وضعیت suitable بدهید.', 'خطاها را لاگ و پاسخ مناسب برگردانید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8090);
  await for (var req in server) {
    req.response.statusCode = req.uri.path == '/health' ? 200 : 404;
    req.response.write(req.uri.path == '/health' ? 'ok' : 'not found');
    await req.response.close();
  }
}`,
        String.raw`ok`,
        'سرور را با grace و خطای قابل مشاهده اجرا کنید و پورت را قابل تنظیم بسازید.');

    add(813, 'Dart WebSocket Application', 'برنامهٔ WebSocket شامل سرور ارتقای اتصال و کلاینت دوطرفه برای پیام‌رسانی لحظه‌ای است.',
        ['WebSocketTransformer اتصال HTTP را ارتقا می‌دهد.', 'پیام‌ها را validate و broadcast کنید.', 'بستن اتصال و خطا را مدیریت کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8091);
  server.listen((request) async {
    if (WebSocketTransformer.isUpgradeRequest(request)) {
      var ws = await WebSocketTransformer.upgrade(request);
      ws.listen((msg) => ws.add('echo: ' + msg.toString()));
    }
  });
}`,
        String.raw`echo: سلام`,
        'پیام‌های نامعتمد را محدود و احراز هویت اتصال را فراموش نکنید.');

    add(814, 'Dart Package Development', 'توسعهٔ پکیج شامل طراحی API در lib، تست، مستندات، مدیریت نسخه و انتشار یا استفادهٔ محلی است.',
        ['ساختار lib/src و export عمومی را رعایت کنید.', 'تست و analyze را در CI اجرا کنید.', 'CHANGELOG و README را به‌روز نگه دارید.'],
        String.raw`// lib/math_utils.dart
export 'src/sum.dart';

// lib/src/sum.dart
int sum(int a, int b) => a + b;
void main() {
  print('API عمومی پکیج را کوچک و روشن نگه دارید');
}`,
        String.raw`API عمومی پکیج را کوچک و روشن نگه دارید`,
        'همهٔ جزئیات داخلی lib/src را export نکنید.');

    add(815, 'Dart Custom Library', 'کتابخانهٔ سفارشی مجموعه‌ای از کلاس‌ها و توابع مرتبط در یک فایل یا پوشه است که با import استفاده می‌شود.',
        ['کد مشترک را در کتابخانه جدا کنید.', 'نام‌گذاری و مسئولیت کتابخانه را روشن کنید.', 'وابستگی‌های چرخه‌ای نسازید.'],
        String.raw`// lib/validators.dart
bool isEmail(String text) {
  return RegExp(r'^[^@]+@[^@]+\.[^@]+$').hasMatch(text);
}

// main.dart
// import 'validators.dart';
void main() {
  print(isEmail('a@example.com'));
}`,
        String.raw`true`,
        'کتابخانه را بر اساس مسئولیت تقسیم کنید نه صرفاً تعداد خطوط.');

    add(816, 'Dart Unit Testing Project', 'پروژهٔ تست واحد ساختار test، وابستگی test، تست‌های مستقل و اجرای dart test را شامل می‌شود.',
        ['هر رفتار را با تست کوچک بسنجید.', 'حالت‌های مرزی را پوشش دهید.', 'تست‌ها را در CI اجرا کنید.'],
        String.raw`// test/validator_test.dart
// import 'package:test/test.dart';
// import 'package:my_pkg/validators.dart';
// void main() {
//   test('ایمیل معتبر', () {
//     expect(isEmail('a@example.com'), isTrue);
//   });
// }
void main() {
  print('تست‌های واحد سریع و مستقل‌اند');
}`,
        String.raw`تست‌های واحد سریع و مستقل‌اند`,
        'برای هر باگ یک تست رگرسیون اضافه کنید.');

    add(817, 'Dart Asynchronous Application', 'برنامهٔ ناهمگام دارت از Future، async/await، Stream و مدیریت خطا برای کارهای I/O استفاده می‌کند.',
        ['کارهای مستقل را می‌توان با Future.wait موازی کرد.', 'خطاها را در try/catch یا catchError بگیرید.', 'منابع async را ببندید.'],
        String.raw`Future<int> fetchValue(int id) async {
  await Future<void>.delayed(Duration(milliseconds: 1));
  return id * 10;
}

Future<void> main() async {
  var values = await Future.wait([fetchValue(1), fetchValue(2)]);
  print(values);
}`,
        String.raw`[10, 20]`,
        'درخواست‌های مستقل را موازی کنید اما محدودیت منابع را در نظر بگیرید.');

    add(818, 'Dart Stream Processing Project', 'پردازش جریان با Stream و متدهای map، where، fold، listen و async* انجام می‌شود.',
        ['Stream می‌تواند چندین رویداد async بدهد.', 'با async* جریان بسازید.', 'اشتراک را در زمان مناسب cancel کنید.'],
        String.raw`Stream<int> numbers() async* {
  for (var i = 1; i <= 5; i++) {
    yield i;
  }
}

Future<void> main() async {
  await for (var n in numbers().where((x) => x.isEven)) {
    print(n);
  }
}`,
        String.raw`2
4`,
        'برای جریان‌های بی‌پایان محدودیت و لغو اشتراک را فراهم کنید.');

    add(819, 'Dart CLI Utility', 'ابزار خط فرمان دارت وظیفه‌ای خودکار مانند پردازش فایل، تبدیل فرمت یا تولید گزارش را با آرگومان‌ها انجام می‌دهد.',
        ['آرگومان‌ها را با args یا دستی تجزیه کنید.', 'پیام‌های help و خطای روشن بدهید.', 'خروجی ماشینی و کد خروج درست داشته باشید.'],
        String.raw`import 'dart:io';

void main(List<String> args) {
  if (args.contains('--help') || args.isEmpty) {
    stdout.writeln('استفاده: tool <path>');
    return;
  }
  var file = File(args.first);
  stdout.writeln(file.existsSync() ? 'یافت شد' : 'یافت نشد');
}`,
        String.raw`استفاده: tool <path>`,
        'ابزار CLI را با تست‌های اجرایی روی ورودی و خروجی آزمایش کنید.');

    add(820, 'Dart Backend Project', 'پروژهٔ بک‌اند دارت شامل API، لایهٔ سرویس، مخزن داده، پیکربندی، احراز هویت و تست است.',
        ['API را از منطق کسب‌وکار جدا کنید.', 'خطاها را به پاسخ‌های استاندارد تبدیل کنید.', 'سلامت و لاگ را اضافه کنید.'],
        String.raw`// ساختار پیشنهادی:
// bin/server.dart
// lib/config.dart
// lib/routes/
// lib/services/
// lib/repositories/
// test/
void main() {
  print('بک‌اند قابل نگهداری لایه‌های روشن و تست دارد');
}`,
        String.raw`بک‌اند قابل نگهداری لایه‌های روشن و تست دارد`,
        'پیکربندی حساس را از متغیر محیطی بخوانید و در لاگ چاپ نکنید.');

    add(821, 'Dart Web Application', 'برنامهٔ وب دارت شامل کد UI، دسترسی به DOM با package:web و مدیریت وضعیت و رویدادهاست.',
        ['UI را از منطق جدا کنید.', 'ورودی کاربر را در DOM امن رندر کنید.', 'خروجی را برای production کامپایل و بهینه کنید.'],
        String.raw`// web/main.dart با package:web:
// import 'package:web/web.dart' as web;
// void main() {
//   web.document.body?.textContent = 'سلام وب';
// }
void main() {
  print('برنامهٔ وب با HTML و Dart ساخته و به JS/Wasm کامپایل می‌شود');
}`,
        String.raw`برنامهٔ وب با HTML و Dart ساخته و به JS/Wasm کامپایل می‌شود`,
        'از درج HTML خام با ورودی کاربر پرهیز کنید تا XSS رخ ندهد.');

    add(822, 'Dart Native Interoperability Project', 'پروژهٔ هم‌کاری بومی شامل کتابخانهٔ C، تعریف FFI، مدیریت حافظه و بسته‌بندی کتابخانه برای پلتفرم‌های هدف است.',
        ['امضاها و ساختارها را دقیق تطبیق دهید.', 'حافظه را تخصیص و آزاد کنید.', 'خطاهای بومی را به استثنای دارت تبدیل کنید.'],
        String.raw`// نمونهٔ قرارداد:
// int32_t add(int32_t a, int32_t b) { return a + b; }
// در دارت:
// typedef NativeAdd = Int32 Function(Int32, Int32);
// typedef DartAdd = int Function(int, int);
// final add = lib.lookupFunction<NativeAdd, DartAdd>('add');
void main() {
  print('هم‌کاری بومی موفق نیازمند تست روی هر پلتفرم است');
}`,
        String.raw`هم‌کاری بومی موفق نیازمند تست روی هر پلتفرم است`,
        'کد بومی را با ابزارهای امنیتی و تست مرزی بررسی کنید و حافظه را نشتی ندهید.');
})();
