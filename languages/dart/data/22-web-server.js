(function () {
    const add = dartGroup('Dart Web and Server Development');

    add(745, 'Dart Web Development', 'توسعهٔ وب با دارت شامل ساخت برنامه‌های مرورگری با کامپایل به JavaScript یا Wasm و ساخت سرویس‌های سمت سرور با dart:io و پکیج‌هاست.',
        ['کد وب با HTML و package:web کار می‌کند.', 'کد سرور با dart:io یا فریم‌ورک‌هایی مانند shelf اجرا می‌شود.', 'منطق مشترک را می‌توان بین کلاینت و سرور به اشتراک گذاشت.'],
        String.raw`// ساختار نمونهٔ وب:
// web/index.html
// web/main.dart
// اجرا در توسعه: dart run build_runner serve web
void main() {
  print('دارت هم برای وب و هم برای سرور استفاده می‌شود');
}`,
        String.raw`دارت هم برای وب و هم برای سرور استفاده می‌شود`,
        'منطق دامنه را از DOM و I/O جدا کنید تا قابل تست و قابل حمل باشد.');

    add(746, 'Dart Web Compilation', 'کامپایل وب دارت کد را با dart compile js یا dart compile wasm به خروجی قابل اجرا در مرورگر تبدیل می‌کند.',
        ['خروجی JS در همهٔ مرورگرهای مدرن اجرا می‌شود.', 'خروجی Wasm به مرورگر پشتیبان نیاز دارد.', 'فایل HTML باید اسکریپت خروجی را بارگذاری کند.'],
        String.raw`// dart compile js web/main.dart -o web/main.dart.js
// یا:
// dart compile wasm web/main.dart -o web/main.wasm
void main() {
  print('خروجی کامپایل وب با اسکریپت HTML بارگذاری می‌شود');
}`,
        String.raw`خروجی کامپایل وب با اسکریپت HTML بارگذاری می‌شود`,
        'کامپایل تولیدی را با ابزار پروژه یا build_runner خودکار کنید.');

    add(747, 'Dart Web Runtime', 'زمان اجرای وب دارت شامل کتابخانه‌های پشتیبان، سرویس‌های async، GC و پل ارتباطی با مرورگر است.',
        ['کد دارت پس از کامپایل در runtime مرورگر اجرا می‌شود.', 'برنامه‌های وب به دسترسی شبکه/فایل مرورگر محدودند.', 'حافظه توسط runtime JS/Wasm مدیریت می‌شود.'],
        String.raw`import 'dart:async';

Future<void> main() async {
  var value = await Future.value(5);
  print(value * 2);
}`,
        String.raw`10`,
        'APIهایی که در dart:io هستند در وب وجود ندارند؛ سازگاری پلتفرم را بررسی کنید.');

    add(748, 'Dart Web Libraries', 'کتابخانه‌های وب دارت شامل dart:js_interop، package:web، dart:html قدیمی و کتابخانه‌های async هستند.',
        ['package:web جایگزین مدرن dart:html است.', 'dart:js_interop برای تعامل JS.', 'dart:async و dart:convert در وب هم کار می‌کنند.'],
        String.raw`import 'dart:convert';

void main() {
  var data = jsonDecode('{"title":"سلام"}') as Map<String, dynamic>;
  print(data['title']);
}`,
        String.raw`سلام`,
        'برای کد جدید وب از package:web و dart:js_interop استفاده کنید.');

    add(749, 'JavaScript Compilation', 'کامپایل به JavaScript با dart compile js یا dart2js انجام می‌شود و کد دارت را به JS بهینه‌شده برای مرورگر تبدیل می‌کند.',
        ['dart2js برای خروجی بهینهٔ production است.', 'گزینه‌های source maps و minify دارند.', 'خروجی می‌تواند به ماژول ES یا اسکریپت معمولی باشد.'],
        String.raw`// dart compile js -O2 web/main.dart -o web/main.dart.js
// خروجی minified برای production
void main() {
  print('کد دارت در مرورگر به JavaScript تبدیل می‌شود');
}`,
        String.raw`کد دارت در مرورگر به JavaScript تبدیل می‌شود`,
        'برای debugging از source map و برای production از بهینه‌سازی استفاده کنید.');

    add(750, 'WebAssembly Compilation', 'کامپایل به WebAssembly با dart compile wasm کد دارت را به Wasm و JS پشتیبان تبدیل می‌کند تا در مرورگر سریع‌تر اجرا شود.',
        ['خروجی شامل wasm و js است.', 'Wasm برای عملکرد بهتر و نوع‌امنی مفید است.', 'بارگذاری با API مرورگر انجام می‌شود.'],
        String.raw`// dart compile wasm web/main.dart -o web/main.wasm
// فایل js کنار آن باید بارگذاری شود.
void main() {
  print('Wasm یکی از اهداف کامپایل دارت است');
}`,
        String.raw`Wasm یکی از اهداف کامپایل دارت است`,
        'سازگاری مرورگر هدف و اندازهٔ خروجی را قبل از انتخاب Wasm بسنجید.');

    add(751, 'Dart Web Interoperability', 'هم‌کاری وب دارت اجازه می‌دهد کد دارت با DOM، رویدادها و کتابخانه‌های JS در مرورگر کار کند.',
        ['interop از طریق js_interop و extension type انجام می‌شود.', 'اجرای callback و Promise باید نوع‌امن باشد.', 'کد وب نباید به APIهای dart:io تکیه کند.'],
        String.raw`import 'dart:js_interop';

@JS('window.alert')
external void alert(String message);

void main() {
  // alert('سلام');
  print('فراخوانی API مرورگر از طریق interop انجام می‌شود');
}`,
        String.raw`فراخوانی API مرورگر از طریق interop انجام می‌شود`,
        'نام‌های خارجی را با دقت تعریف و ورودی‌های نامعتمد را در مرورگر اعتبارسنجی کنید.');

    add(752, 'Browser APIs', 'APIهای مرورگر شامل DOM، Fetch، LocalStorage، Canvas، History، WebSocket و Timers است که با package:web قابل استفاده‌اند.',
        ['document و window اعضای اصلی‌اند.', 'رویدادها با addEventListener مدیریت می‌شوند.', 'دسترسی به فایل محدود و مبتنی بر انتخاب کاربر است.'],
        String.raw`// با package:web:
// import 'package:web/web.dart' as web;
// web.window.console.log('سلام'.toJS);
// web.localStorage.setItem('key', 'value');
void main() {
  print('API مرورگر از طریق package:web در دسترس است');
}`,
        String.raw`API مرورگر از طریق package:web در دسترس است`,
        'به localStorage دادهٔ حساس ذخیره نکنید و ورودی DOM را امن رندر کنید.');

    add(753, 'Dart Server Development', 'توسعهٔ سرور با دارت شامل ساخت برنامه‌های کنسولی، سرورهای HTTP، APIهای REST و سرویس‌های شبکه با dart:io است.',
        ['سرورها روی پورت مشخص گوش می‌دهند.', 'درخواست‌ها را اعتبارسنجی و پاسخ مناسب تولید کنید.', 'برای نگهداری بهتر از لایه‌بندی استفاده کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.anyIPv4, 8080);
  print('در حال گوش دادن روی 8080');
}`,
        String.raw`در حال گوش دادن روی 8080`,
        'سرور را با مدیریت سیگنال و خطا و لاگ‌های ساختاریافته آمادهٔ تولید کنید.');

    add(754, 'Dart Command-Line Applications', 'برنامه‌های خط فرمان دارت با main(List<String> args) ورودی می‌گیرند و از dart:io برای کنسول و فایل استفاده می‌کنند.',
        ['args را تجزیه و اعتبارسنجی کنید.', 'کد خروج با exitCode قابل تنظیم است.', 'خروجی خطا را به stderr بفرستید.'],
        String.raw`import 'dart:io';

void main(List<String> args) {
  if (args.isEmpty) {
    stderr.writeln('نام لازم است');
    exitCode = 64;
    return;
  }
  stdout.writeln('سلام ' + args.first);
}`,
        String.raw`سلام علی`,
        'CLI خوب help روشن، کد خروج درست و پیام خطای قابل فهم دارد.');

    add(755, 'Dart Backend Development', 'توسعهٔ بک‌اند با دارت شامل سرور HTTP، مسیریابی، پایگاه داده، احراز هویت، لاگ و استقرار است.',
        ['لایه‌بندی کنترلر، سرویس و مخزن را رعایت کنید.', 'اعتبارسنجی ورودی و مدیریت خطا لازم است.', 'تنظیمات را از محیط بخوانید نه کد.'],
        String.raw`// نمونهٔ سادهٔ ساختار بک‌اند:
// bin/server.dart
// lib/routes/users.dart
// lib/services/user_service.dart
// lib/data/user_repository.dart
void main() {
  print('بک‌اند خوب از لایه‌های قابل تست ساخته می‌شود');
}`,
        String.raw`بک‌اند خوب از لایه‌های قابل تست ساخته می‌شود`,
        'رمز و کلید را در مخزن قرار ندهید و از متغیر محیطی استفاده کنید.');

    add(756, 'HTTP Servers', 'سرور HTTP درخواست‌های کلاینت را روی پورت دریافت و با وضعیت، هدر و بدنهٔ مناسب پاسخ می‌دهد.',
        ['HttpServer.bind نقطهٔ شروع است.', 'request.method و request.uri درخواست را توصیف می‌کنند.', 'پاسخ با response.statusCode و write ارسال می‌شود.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8081);
  await for (var request in server) {
    request.response.statusCode = HttpStatus.ok;
    request.response.write('سلام ' + request.method);
    await request.response.close();
  }
}`,
        String.raw`سلام GET`,
        'همیشه پاسخ را ببندید و بدنهٔ درخواست‌های بزرگ را با محدودیت بخوانید.');

    add(757, 'REST APIs', 'REST API مجموعه‌ای از منابع با مسیرها و متدهای HTTP است که عملیات CRUD و وضعیت را با استانداردها منتقل می‌کند.',
        ['GET خواندن، POST ساخت، PUT/PATCH به‌روزرسانی و DELETE حذف است.', 'وضعیت‌های 200، 201، 204، 400، 404 و 500 معنا دارند.', 'پاسخ معمولاً JSON است.'],
        String.raw`// قرارداد نمونه:
// GET /api/todos => 200 [ ... ]
// POST /api/todos => 201 { "id": 1 }
// DELETE /api/todos/1 => 204
void main() {
  print('REST بر منابع، متدهای HTTP و وضعیت روشن تأکید دارد');
}`,
        String.raw`REST بر منابع، متدهای HTTP و وضعیت روشن تأکید دارد`,
        'قرارداد API را مستند کنید و نسخه‌بندی را از ابتدا در نظر بگیرید.');

    add(758, 'HTTP Requests', 'درخواست HTTP سمت سرور یا کلاینت شامل متد، URL، هدرها و بدنهٔ اختیاری است.',
        ['HttpClient در dart:io جزئیات اتصال را می‌دهد.', 'Content-Type و Authorization را درست تنظیم کنید.', 'پاسخ و خطای شبکه را مدیریت کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var client = HttpClient();
  var req = await client.postUrl(Uri.parse('https://example.com/api'));
  req.headers.contentType = ContentType.json;
  req.write('{"name":"Ali"}');
  var res = await req.close();
  print(res.statusCode);
  await res.drain<void>();
  client.close();
}`,
        String.raw`200`,
        'درخواست‌های شبکه‌ای را timeout و try/catch بدهید.');

    add(759, 'HTTP Responses', 'پاسخ HTTP شامل کد وضعیت، هدرها و بدنه است و باید با محتوای درخواست هماهنگ باشد.',
        ['statusCode وضعیت را مشخص می‌کند.', 'هدر Content-Type نوع بدنه را می‌گوید.', 'برای JSON از jsonEncode استفاده کنید.'],
        String.raw`import 'dart:convert';
import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8082);
  await for (var request in server) {
    request.response
      ..statusCode = HttpStatus.notFound
      ..headers.contentType = ContentType.json
      ..write(jsonEncode({'error': 'پیدا نشد'}));
    await request.response.close();
  }
}`,
        String.raw`{"error":"پیدا نشد"}`,
        'پیام‌های خطای داخلی را بدون افشای جزئیات حساس به کاربر برگردانید.');

    add(760, 'Routing', 'مسیریابی نگاشت مسیر و متد HTTP به هندلر مناسب است و می‌تواند پارامتر مسیر و پرس‌وجو داشته باشد.',
        ['مسیرها را به‌صورت ساختارمند تعریف کنید.', 'مسیر ناموجود 404 و متد نامناسب 405 می‌دهد.', 'پارامترها را اعتبارسنجی کنید.'],
        String.raw`String? route(String method, String path) {
  if (method == 'GET' && path == '/') return 'خانه';
  if (method == 'GET' && path == '/health') return 'ok';
  return null;
}

void main() {
  print(route('GET', '/health'));
  print(route('POST', '/health') ?? 'not found');
}`,
        String.raw`ok
not found`,
        'برای مسیرهای پیچیده از یک router یا فریم‌ورک استفاده کنید تا کد پراکنده نشود.');

    add(761, 'Middleware', 'میان‌افزار لایه‌ای است که درخواست را پیش یا پس از هندلر پردازش می‌کند؛ مانند لاگ، احراز هویت، CORS و مدیریت خطا.',
        ['middleware زنجیره‌ای اجرا می‌شود.', 'می‌تواند درخواست را رد یا پاسخ را تغییر دهد.', 'next را همیشه در مسیر درست صدا بزنید.'],
        String.raw`typedef Handler = String Function(String path);

String Function(String) logger(Handler next) {
  return (path) {
    print('درخواست: ' + path);
    return next(path);
  };
}

void main() {
  Handler home = (path) => 'سلام';
  var wrapped = logger(home);
  print(wrapped('/'));
}`,
        String.raw`درخواست: /
سلام`,
        'ترتیب middleware در احراز هویت و CORS اهمیت دارد.');

    add(762, 'JSON APIs', 'APIهای JSON داده را با Content-Type application/json دریافت و ارسال می‌کنند و ورودی را اعتبارسنجی می‌کنند.',
        ['body را با utf8.decoder و jsonDecode بخوانید.', 'نوع فیلدها را بررسی و خطای 400 بدهید.', 'خروجی را با jsonEncode بنویسید.'],
        String.raw`import 'dart:convert';

void main() {
  var raw = '{"name":"Sara","age":22}';
  var data = jsonDecode(raw) as Map<String, dynamic>;
  var name = data['name'] is String ? data['name'] as String : 'ناشناس';
  print(jsonEncode({'message': 'سلام ' + name, 'valid': true}));
}`,
        String.raw`{"message":"سلام Sara","valid":true}`,
        'هرگز به نوع dynamic اعتماد نکنید؛ قبل از cast اعتبارسنجی کنید.');

    add(763, 'WebSocket Communication', 'WebSocket ارتباط دوطرفه و پایدار روی یک اتصال را فراهم می‌کند و در dart:io با WebSocketTransformer و WebSocket قابل استفاده است.',
        ['ارتباط ابتدا با HTTP آغاز و سپس ارتقا می‌یابد.', 'پیام‌ها می‌توانند متنی یا باینری باشند.', 'بستن اتصال و مدیریت خطا مهم است.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8083);
  server.listen((request) async {
    if (WebSocketTransformer.isUpgradeRequest(request)) {
      var socket = await WebSocketTransformer.upgrade(request);
      socket.listen((data) => socket.add('echo: ' + data.toString()));
    }
  });
  print('WebSocket آماده است');
}`,
        String.raw`WebSocket آماده است`,
        'برای اتصال‌های زیاد، heartbeat و محدودیت پیام را در نظر بگیرید.');

    add(764, 'Database Connectivity', 'اتصال به پایگاه داده در دارت با درایورهای پکیج مانند postgres، mysql_client یا sqlite انجام می‌شود و نیازمند مدیریت اتصال و پارامتر امن است.',
        ['از پارامترسازی کوئری برای جلوگیری از تزریق استفاده کنید.', 'اتصال‌ها را ببندید یا pool کنید.', 'اعتبارنامه را از تنظیمات محیطی بخوانید.'],
        String.raw`// نمونهٔ مفهومی با درایور SQL:
// var result = await db.query(
//   'SELECT id, name FROM users WHERE id = ?',
//   [userId],
// );
// print(result.length);
void main() {
  print('کوئری پارامتری امنیت و کارایی را بهتر می‌کند');
}`,
        String.raw`کوئری پارامتری امنیت و کارایی را بهتر می‌کند`,
        'هیچ‌گاه رشتهٔ SQL را با ورودی کاربر الحاق نکنید.');

    add(765, 'Server-Side Packages', 'پکیج‌های سمت سرور دارت شامل shelf، dart_frog، postgres، redis، dotenv و ابزارهای لاگ و تست هستند.',
        ['shelf سرور و middleware ساده و قابل ترکیب می‌دهد.', 'dart_frog ساختار پروژهٔ سرور ارائه می‌کند.', 'پکیج‌ها را از نظر نگهداری و امنیت بررسی کنید.'],
        String.raw`// وابستگی‌های رایج سرور در pubspec.yaml:
// shelf: ^1.4.0
// shelf_router: ^1.1.0
// dotenv: ^4.0.0
void main() {
  print('فریم‌ورک را بر اساس نیاز واقعی انتخاب کنید');
}`,
        String.raw`فریم‌ورک را بر اساس نیاز واقعی انتخاب کنید`,
        'وابستگی‌های سرور را به‌روز و کم نگه دارید و لایسنس‌ها را بررسی کنید.');

    add(766, 'Server Deployment', 'استقرار سرور دارت شامل ساخت artifact، تنظیم متغیرهای محیطی، کانتینر، پروکسی معکوس، HTTPS و پایش است.',
        ['کد را با dart compile exe یا در کانتینر اجرا کنید.', 'متغیرهای محیطی را در پلتفرم تنظیم کنید.', 'لاگ‌ها و سلامت سرویس را پایش کنید.'],
        String.raw`// نمونهٔ اجرای کانتینر مفهومی:
// docker build -t dart-api .
// docker run -e PORT=8080 -p 8080:8080 dart-api
void main() {
  print('در استقرار، امنیت پیکربندی و پایش را فراموش نکنید');
}`,
        String.raw`در استقرار، امنیت پیکربندی و پایش را فراموش نکنید`,
        'پورت را از متغیر محیطی بخوانید و secret را در ایمیج قرار ندهید.');

    add(767, 'Production Builds', 'ساخت تولیدی دارت خروجی بهینه، بدون debug و با وابستگی‌های قفل‌شده تولید می‌کند.',
        ['برای سرور از dart compile exe استفاده کنید.', 'برای وب از dart compile js -O2 یا wasm استفاده کنید.', 'pubspec.lock و نسخهٔ SDK را ثابت نگه دارید.'],
        String.raw`// ساخت تولیدی:
// dart pub get
// dart analyze
// dart test
// dart compile exe bin/server.dart -o build/server
void main() {
  print('ساخت تولیدی باید قابل تکرار و آزموده باشد');
}`,
        String.raw`ساخت تولیدی باید قابل تکرار و آزموده باشد`,
        'خروجی build را در مخزن کامیت نکنید مگر سیاست پروژه چنین بخواهد.');

    add(768, 'Server Performance', 'کارایی سرور با کاهش انتظار I/O، pool اتصال، کش، اندازه‌گیری latency و throughput و پرهیز از مسدودکردن event loop بهبود می‌یابد.',
        ['کار سنگین CPU را به isolate ببرید.', 'پاسخ‌ها را جریان‌بندی و فشرده کنید.', 'با ابزار اندازه‌گیری گلوگاه را پیدا کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var sw = Stopwatch()..start();
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
  var client = HttpClient();
  var req = await client.getUrl(Uri.parse('http://127.0.0.1:' + server.port.toString() + '/'));
  var res = await req.close();
  await res.drain<void>();
  client.close();
  await server.close(force: true);
  sw.stop();
  print(sw.elapsedMicroseconds >= 0);
}`,
        String.raw`true`,
        'بهینه‌سازی را فقط بر اساس اندازه‌گیری واقعی انجام دهید.');
})();
