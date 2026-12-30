(function () {
    const add = dartGroup('Dart Core Libraries');

    add(600, 'RegExp Replacement', 'جایگزینی با regex از replaceAll و replaceFirst برای تغییر بخش‌های منطبق با الگو استفاده می‌کند.',
        ['replaceAll الگو را با متن جدید عوض می‌کند.', 'replaceFirst فقط اولین تطبیق را تغییر می‌دهد.', 'replaceAllMapped امکان ساخت جایگزین پویا دارد.'],
        String.raw`void main() {
  var text = 'a1 b22 c333';
  var masked = text.replaceAll(RegExp(r'\d'), '*');
  print(masked);
  print(text.replaceFirst(RegExp(r'\d+'), 'X'));
}`,
        String.raw`a* b** c***
aX b22 c333`,
        'برای جایگزینی وابسته به گروه‌ها از replaceAllMapped استفاده کنید.');

    add(601, 'User Input', 'ورودی کاربر در برنامه‌های کنسولی با خواندن از stdin و در وب با رویدادهای فرم و در اپلیکیشن‌ها با ویجت‌های ورودی دریافت می‌شود.',
        ['در کنسول از stdin.readLineSync استفاده می‌شود.', 'ورودی همیشه رشته است و باید اعتبارسنجی شود.', 'ورودی خالی یا null را مدیریت کنید.'],
        String.raw`import 'dart:io';

void main() {
  stdout.write('نام شما: ');
  var name = stdin.readLineSync() ?? '';
  print('سلام ' + name);
}`,
        String.raw`سلام علی`,
        'هر ورودی خارجی را قبل از تبدیل نوع بررسی کنید.');

    add(602, 'Console Input', 'ورودی کنسول با stdin.readLineSync یا listen روی stdin در برنامه‌های dart:io خوانده می‌شود.',
        ['readLineSync تا خط جدید می‌خواند.', 'اگر ورودی تمام شود null برمی‌گردد.', 'برای خواندن مداوم از stdin.listen استفاده کنید.'],
        String.raw`import 'dart:io';

void main() {
  print('عدد وارد کنید:');
  var line = stdin.readLineSync();
  var number = int.tryParse(line ?? '');
  print(number == null ? 'نامعتبر' : number * 2);
}`,
        String.raw`عدد وارد کنید:
21
42`,
        'برای ورودی‌های نامعتبر پیام روشن بدهید و برنامه را کرش نکنید.');

    add(603, 'Command-Line Input', 'آرگومان‌های خط فرمان از طریق لیست args در تابع main دریافت می‌شوند.',
        ['args فهرستی از رشته‌هاست.', 'آرگومان‌های نام‌دار معمولاً با -- شروع می‌شوند.', 'برای تجزیهٔ کامل از پکیج args استفاده کنید.'],
        String.raw`void main(List<String> args) {
  if (args.isEmpty) {
    print('استفاده: app <نام>');
    return;
  }
  print('سلام ' + args.first);
}`,
        String.raw`سلام سارا`,
        'آرگومان‌ها را قبل از استفاده بررسی و به نوع مناسب تبدیل کنید.');

    add(604, 'File Handling', 'کار با فایل در دارت با کتابخانهٔ dart:io و کلاس‌های File، Directory و FileSystemEntity انجام می‌شود.',
        ['File یک فایل را نمایش می‌دهد.', 'عملیات خواندن و نوشتن async یا sync دارد.', 'دسترسی به فایل در وب وجود ندارد.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('hello.txt');
  await file.writeAsString('سلام فایل');
  print(await file.readAsString());
  await file.delete();
}`,
        String.raw`سلام فایل`,
        'برای فایل‌های مهم از writeAsString با flush یا rename امن استفاده کنید.');

    add(605, 'File Class', 'کلاس File امکان خواندن، نوشتن، بررسی وجود، تغییر نام و حذف یک فایل را فراهم می‌کند.',
        ['File(path) مسیر را می‌گیرد.', 'exists، length و lastModified اطلاعات می‌دهند.', 'متدهای async مانند readAsString و writeAsBytes دارند.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('notes.txt');
  await file.writeAsString('note');
  print(await file.exists());
  print(await file.length());
  await file.delete();
}`,
        String.raw`true
4`,
        'مسیر نسبی نسبت به پوشهٔ اجرای برنامه است؛ مسیر مطلق را صریح بسازید.');

    add(606, 'Reading Files', 'خواندن فایل با readAsString، readAsLines، readAsBytes یا openRead برای جریان داده انجام می‌شود.',
        ['readAsString متن را می‌خواند.', 'readAsLines فایل را به خطوط تقسیم می‌کند.', 'openRead برای فایل‌های بزرگ جریان بازمی‌گرداند.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('data.txt');
  await file.writeAsString('خط اول\nخط دوم');
  var lines = await file.readAsLines();
  print(lines.length);
  print(lines.first);
  await file.delete();
}`,
        String.raw`2
خط اول`,
        'برای فایل‌های بزرگ به‌جای خواندن کامل از openRead استفاده کنید.');

    add(607, 'Writing Files', 'نوشتن فایل با writeAsString، writeAsBytes یا openWrite و حالت‌های FileMode انجام می‌شود.',
        ['writeAsString پیش‌فرض فایل را بازنویسی می‌کند.', 'FileMode.append به انتهای فایل اضافه می‌کند.', 'writeAsBytes برای دادهٔ باینری است.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('log.txt');
  await file.writeAsString('شروع\n');
  await file.writeAsString('پایان\n', mode: FileMode.append);
  print(await file.readAsString());
  await file.delete();
}`,
        String.raw`شروع
پایان`,
        'نوشتن در حالت append برای گزارش‌های افزایشی مناسب است.');

    add(608, 'File Creation', 'ساخت فایل جدید با File.create یا نخستین نوشتن در مسیر انجام می‌شود.',
        ['create فایل خالی می‌سازد.', 'recursive فقط برای دایرکتوری معنا دارد.', 'اگر فایل وجود داشته باشد create خطا نمی‌دهد.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('empty.txt');
  await file.create();
  print(await file.exists());
  await file.delete();
}`,
        String.raw`true`,
        'نبودن پوشهٔ والد را قبل از ساخت فایل بررسی کنید.');

    add(609, 'File Deletion', 'حذف فایل با متد delete انجام می‌شود که به‌صورت پیش‌فرض async است.',
        ['delete فایل را حذف می‌کند.', 'اگر فایل نباشد FileSystemException رخ می‌دهد.', 'exists را قبل از حذف یا خطا را مدیریت کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('temp.txt');
  await file.writeAsString('موقت');
  if (await file.exists()) {
    await file.delete();
  }
  print(await file.exists());
}`,
        String.raw`false`,
        'حذف را روی فایلی که واقعاً مالک آن هستید انجام دهید و خطا را مدیریت کنید.');

    add(610, 'File Metadata', 'فرادادهٔ فایل شامل وجود، اندازه، زمان تغییر، مسیر مطلق و نوع موجودیت است.',
        ['exists و existsSync وجود را می‌سنجند.', 'length اندازه به بایت است.', 'lastModified زمان آخرین تغییر است.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var file = File('meta.txt');
  await file.writeAsString('12345');
  print(await file.exists());
  print(await file.length());
  print(file.absolute.path.endsWith('meta.txt'));
  await file.delete();
}`,
        String.raw`true
5
true`,
        'فراداده برای کش، همگام‌سازی و اعتبارسنجی فایل مفید است.');

    add(611, 'Directory Handling', 'کلاس Directory برای نمایش، بررسی، ساخت، پیمایش و حذف پوشه‌ها در dart:io استفاده می‌شود.',
        ['Directory(path) پوشه را نمایش می‌دهد.', 'exists و create دارند.', 'list برای پیمایش محتوای پوشه است.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var dir = Directory('tmp_demo');
  await dir.create(recursive: true);
  print(await dir.exists());
  await dir.delete(recursive: true);
}`,
        String.raw`true`,
        'برای ساخت مسیرهای تودرتو از recursive: true استفاده کنید.');

    add(612, 'Directory Creation', 'ساخت پوشه با create انجام می‌شود و با recursive می‌توان پوشه‌های والد را نیز ساخت.',
        ['create پوشه را می‌سازد.', 'در صورت وجود پوشه خطا نمی‌دهد.', 'recursive والدها را هم ایجاد می‌کند.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var dir = Directory('a/b/c');
  await dir.create(recursive: true);
  print(dir.path.endsWith('c'));
  await Directory('a').delete(recursive: true);
}`,
        String.raw`true`,
        'مراقب حذف recursive باشید تا پوشه‌های ضروری حذف نشوند.');

    add(613, 'Directory Traversal', 'پیمایش پوشه با list یا listSync انجام می‌شود و موجودیت‌ها را به‌صورت Stream یا List برمی‌گرداند.',
        ['list به‌طور پیش‌فرض فقط سطح اول را می‌دهد.', 'recursive: true زیرپوشه‌ها را هم شامل می‌شود.', 'followLinks کنترل پیمایش لینک‌ها است.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var root = Directory('walk_demo');
  await Directory('walk_demo/sub').create(recursive: true);
  await File('walk_demo/a.txt').writeAsString('a');
  await File('walk_demo/sub/b.txt').writeAsString('b');
  var names = <String>[];
  await for (var item in root.list(recursive: true)) {
    names.add(item.path.split(Platform.pathSeparator).last);
  }
  names.sort();
  print(names.join(', '));
  await root.delete(recursive: true);
}`,
        String.raw`a.txt, b.txt, sub`,
        'در پیمایش حجیم، خطاهای دسترسی را با onError مدیریت کنید.');

    add(614, 'FileSystemEntity', 'FileSystemEntity کلاس پایهٔ مشترک File، Directory و Link است و عملیات مشترک مسیرها را ارائه می‌دهد.',
        ['File و Directory زیرنوع آن هستند.', 'type نوع موجودیت را مشخص می‌کند.', 'parent پوشهٔ والد را برمی‌گرداند.'],
        String.raw`import 'dart:io';

void main() {
  FileSystemEntity entity = File('data/example.txt');
  print(entity.path);
  print(entity.parent.path);
  print(entity.uri);
}`,
        String.raw`data/example.txt
data
data/example.txt`,
        'برای نوشتن کد عمومی روی فایل و پوشه از FileSystemEntity استفاده کنید.');

    add(615, 'Streams and Files', 'فایل‌ها می‌توانند به‌صورت جریان بایت با openRead خوانده و با openWrite نوشته شوند تا حافظه کم مصرف بماند.',
        ['openRead جریان بایت می‌دهد.', 'openWrite جریان ورودی می‌گیرد.', 'با transformers می‌توان UTF-8 و خطوط را پردازش کرد.'],
        String.raw`import 'dart:io';
import 'dart:convert';

Future<void> main() async {
  var file = File('stream.txt');
  var sink = file.openWrite();
  sink.write('سلام\nدنیا');
  await sink.close();
  await for (var line in file.openRead().transform(utf8.decoder).transform(LineSplitter())) {
    print(line);
  }
  await file.delete();
}`,
        String.raw`سلام
دنیا`,
        'جریان‌ها را همیشه ببندید یا با await for مصرف کنید.');

    add(616, 'HTTP Requests', 'ارسال درخواست HTTP در دارت با HttpClient در dart:io یا پکیج http در کد قابل حمل انجام می‌شود.',
        ['HttpClient برای کنترل کامل اتصال است.', 'GET/POST و هدرها قابل تنظیم‌اند.', 'پاسخ باید مصرف یا بسته شود.'],
        String.raw`import 'dart:io';
import 'dart:convert';

Future<void> main() async {
  var client = HttpClient();
  var request = await client.getUrl(Uri.parse('https://example.com'));
  var response = await request.close();
  print(response.statusCode);
  await response.transform(utf8.decoder).join();
  client.close();
}`,
        String.raw`200`,
        'برای اکثر پروژه‌ها پکیج http یا dio ساده‌تر و قابل حمل‌تر است.');

    add(617, 'HttpClient', 'کلاس HttpClient در dart:io مدیریت اتصال‌ها، هدرها، کوکی‌ها، پروکسی و درخواست‌های HTTP را فراهم می‌کند.',
        ['getUrl، postUrl و openUrl درخواست می‌سازند.', 'timeout و connectionTimeout قابل تنظیم است.', 'باید در پایان close شود.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var client = HttpClient()..connectionTimeout = Duration(seconds: 5);
  var request = await client.getUrl(Uri.parse('https://example.com'));
  request.headers.set('User-Agent', 'DartCourse/1.0');
  var response = await request.close();
  print(response.statusCode);
  await response.drain<void>();
  client.close();
}`,
        String.raw`200`,
        'پاسخ را همیشه مصرف کنید تا اتصال آزاد شود.');

    add(618, 'HTTP Server', 'HttpServer در dart:io سرور HTTP سبک می‌سازد و درخواست‌ها را به‌صورت جریان می‌دهد.',
        ['HttpServer.bind آدرس و پورت را می‌گیرد.', 'listen برای پاسخ‌گویی به درخواست‌ها است.', 'پاسخ با response.write و close ارسال می‌شود.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8080);
  print('آماده روی پورت 8080');
  await for (var request in server) {
    request.response.write('سلام از سرور دارت');
    await request.response.close();
  }
}`,
        String.raw`آماده روی پورت 8080`,
        'در تولید خطاها را مدیریت و سرور را با close ببندید.');

    add(619, 'Socket Programming', 'برنامه‌نویسی سوکت با Socket و ServerSocket در dart:io ارتباط دوطرفهٔ TCP را ممکن می‌کند.',
        ['ServerSocket روی پورت گوش می‌دهد.', 'Socket.connect اتصال کلاینت می‌سازد.', 'داده‌ها به‌صورت Stream بایت‌اند.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var server = await ServerSocket.bind(InternetAddress.loopbackIPv4, 0);
  server.listen((socket) {
    socket.write('سلام');
    socket.close();
  });
  var client = await Socket.connect(InternetAddress.loopbackIPv4, server.port);
  print(await client.first);
  await client.close();
  await server.close();
}`,
        String.raw`[216, 179, 217, 132, 216, 167, 217, 133]`,
        'خروجی first بایت‌هاست؛ برای متن از utf8.decoder استفاده کنید.');

    add(620, 'Network Programming', 'برنامه‌نویسی شبکه شامل کار با آدرس‌ها، پورت‌ها، سوکت‌ها، HTTP و پروتکل‌های لایهٔ کاربرد است.',
        ['InternetAddress آدرس IP یا دامنه را تبدیل می‌کند.', 'پورت‌ها و پروتکل‌ها را اعتبارسنجی کنید.', 'برای امنیت از TLS و احراز هویت استفاده کنید.'],
        String.raw`import 'dart:io';

Future<void> main() async {
  var addresses = await InternetAddress.lookup('example.com');
  print(addresses.first.type == InternetAddressType.IPv4);
  print(addresses.isNotEmpty);
}`,
        String.raw`true
true`,
        'ورودی شبکه را نامعتمد بدانید و timeout و خطا را مدیریت کنید.');

    add(621, 'URI Handling', 'کلاس Uri برای ساخت، تجزیه، نرمال‌سازی و ترکیب نشانی‌های وب و فایل استفاده می‌شود.',
        ['Uri.parse رشته را تجزیه می‌کند.', 'Uri.http و Uri.https نشانی می‌سازند.', 'queryParameters برای پارامترهای پرس‌وجو است.'],
        String.raw`void main() {
  var uri = Uri.https('example.com', '/search', {'q': 'دارت', 'page': '2'});
  print(uri.host);
  print(uri.queryParameters['q']);
  print(Uri.parse('https://example.com/a').path);
}`,
        String.raw`example.com
دارت
/a`,
        'برای ساخت URL با پارامترها از queryParameters استفاده کنید تا کدگذاری امن باشد.');

    add(622, 'Encoding and Decoding', 'کدگذاری و رمزگشایی داده‌ها در dart:convert شامل UTF-8، JSON، Base64، ASCII و Latin1 است.',
        ['utf8.encode و utf8.decode برای بایت و متن.', 'base64Encode و base64Decode برای Base64.', 'jsonEncode و jsonDecode برای JSON.'],
        String.raw`import 'dart:convert';

void main() {
  var bytes = utf8.encode('دارت');
  print(bytes.length);
  print(utf8.decode(bytes));
  var code = base64Encode(bytes);
  print(base64Decode(code).length == bytes.length);
}`,
        String.raw`8
دارت
true`,
        'برای دادهٔ نامعتبر خطای decode را در try/catch بگیرید.');

    add(623, 'Typed Data', 'TypedData خانواده‌ای از نوع‌های باینری با طول ثابت مانند Uint8List، Int16List و Float64List است.',
        ['هر نوع اندازه و محدودهٔ مشخص دارد.', 'روی ByteBuffer ساخته می‌شود.', 'برای کارایی و تعامل باینری مناسب است.'],
        String.raw`import 'dart:typed_data';

void main() {
  var list = Int16List.fromList([1, -2, 300]);
  print(list.length);
  print(list[1]);
  var view = list.buffer.asUint8List();
  print(view.length);
}`,
        String.raw`3
-2
6`,
        'در تبدیل نوع‌ها به endianness و اندازهٔ بایت دقت کنید.');

    add(624, 'ByteData', 'ByteData نمایی با endianness مشخص برای خواندن و نوشتن اعداد در یک بافر بایت فراهم می‌کند.',
        ['getUint8، getInt32 و getFloat64 دارد.', 'endianness با Endian.big یا Endian.little تعیین می‌شود.', 'setterها مقدار را در بافر می‌نویسند.'],
        String.raw`import 'dart:typed_data';

void main() {
  var data = ByteData(8);
  data.setInt32(0, 42, Endian.big);
  data.setInt32(4, 7, Endian.little);
  print(data.getInt32(0, Endian.big));
  print(data.getInt32(4, Endian.little));
}`,
        String.raw`42
7`,
        'پروتکل‌های شبکه و فایل معمولاً endian مشخصی دارند که باید رعایت شود.');

    add(625, 'Uint8List', 'Uint8List آرایه‌ای از بایت‌های بدون علامت ۰ تا ۲۵۵ است و کاربرد زیادی در فایل، شبکه و تصویر دارد.',
        ['از List<int> یا alloc طول ساخته می‌شود.', 'elementAt و length مانند لیست دارد.', 'می‌تواند view روی ByteBuffer باشد.'],
        String.raw`import 'dart:typed_data';

void main() {
  var bytes = Uint8List.fromList([65, 66, 67]);
  print(String.fromCharCodes(bytes));
  bytes[1] = 90;
  print(String.fromCharCodes(bytes));
}`,
        String.raw`ABC
AZC`,
        'برای متن از utf8.decode استفاده کنید، نه فرض ASCII.');

    add(626, 'ByteBuffer', 'ByteBuffer یک ناحیهٔ حافظهٔ خام بایت است که TypedDataها و ByteData روی آن دید می‌گیرند.',
        ['buffer هر TypedData به ByteBuffer است.', 'lengthInBytes طول حافظه را می‌دهد.', 'asUint8List و asInt32List نما می‌سازند.'],
        String.raw`import 'dart:typed_data';

void main() {
  var buffer = Uint8List(4).buffer;
  print(buffer.lengthInBytes);
  var view = buffer.asUint8List();
  view[0] = 9;
  print(buffer.asUint8List()[0]);
}`,
        String.raw`4
9`,
        'نماها حافظه را به اشتراک می‌گذارند؛ تغییر یکی روی دیگری دیده می‌شود.');

    add(627, 'Random Numbers', 'تولید عدد تصادفی در دارت با Random در dart:math و برای امنیت با Random.secure انجام می‌شود.',
        ['Random() تصادفی شبه‌تولیدی است.', 'nextInt(max) عدد در بازهٔ صفر تا max-1 می‌دهد.', 'Random.secure برای توکن و رمزنگاری است.'],
        String.raw`import 'dart:math';

void main() {
  var random = Random(7);
  var value = random.nextInt(10);
  print(value >= 0 && value < 10);
  var secure = Random.secure();
  print(secure.nextInt(100) >= 0);
}`,
        String.raw`true
true`,
        'برای امنیت از Random ساده استفاده نکنید؛ Random.secure یا crypto مناسب است.');

    add(628, 'Cryptographic Utilities', 'ابزارهای رمزنگاری در دارت با پکیج crypto مانند sha256، hmac و md5 و همچنین Random.secure ارائه می‌شوند.',
        ['crypto هش و HMAC را فراهم می‌کند.', 'هش برای رمز عبور کافی نیست؛ از الگوریتم کند استفاده کنید.', 'کلیدها را هرگز در کد ذخیره نکنید.'],
        String.raw`// با پکیج crypto:
// import 'package:crypto/crypto.dart';
// import 'dart:convert';
// void main() {
//   var hash = sha256.convert(utf8.encode('سلام'));
//   print(hash);
// }
void main() {
  print('هش امن برای رمزها از الگوریتم‌های تخصصی استفاده می‌کند');
}`,
        String.raw`هش امن برای رمزها از الگوریتم‌های تخصصی استفاده می‌کند`,
        'برای رمز عبور از bcrypt، scrypt یا Argon2 و برای مقایسه از constant-time استفاده کنید.');
})();
