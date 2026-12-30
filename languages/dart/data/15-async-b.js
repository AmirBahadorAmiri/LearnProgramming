(function () {
    const add = dartGroup('Dart Asynchronous Programming');

    add(518, 'Stream Constructors', 'سازنده‌های Stream شامل Stream()، Stream.fromIterable، Stream.fromFuture، Stream.periodic، Stream.empty و Stream.error هستند.',
        ['Stream.empty جریان خالی می‌سازد.', 'Stream.error خطا منتشر می‌کند.', 'Stream.periodic رویدادهای زمان‌بندی‌شده می‌دهد.'],
        String.raw`import 'dart:async';

void main() async {
  var stream = Stream.periodic(Duration(milliseconds: 10), (i) => i).take(3);
  print(await stream.toList());
}`,
        String.raw`[0, 1, 2]`,
        'periodic تا unsubscribe یا take نشود ادامه دارد.');

    add(519, 'StreamController', 'StreamController کنترل دستی جریان را ممکن می‌کند تا رویدادها را در زمان دلخواه اضافه، خطا یا بسته کنید.',
        ['با add مقدار، addError خطا و close پایان ارسال می‌شود.', 'برای broadcast از StreamController.broadcast استفاده کنید.', 'باید close را برای آزادسازی منابع صدا بزنید.'],
        String.raw`import 'dart:async';

void main() async {
  var controller = StreamController<int>();
  var sub = controller.stream.listen(print);
  controller.add(1);
  controller.add(2);
  await controller.close();
  await sub.cancel();
}`,
        String.raw`1
2`,
        'StreamController را در dispose یا finally ببندید.');

    add(520, 'StreamSubscription', 'اشتراک Stream با listen ساخته می‌شود و امکان مکث، ادامه و لغو دریافت رویدادها را می‌دهد.',
        ['listen یک StreamSubscription برمی‌گرداند.', 'pause دریافت را موقتاً متوقف می‌کند.', 'cancel اشتراک را پایان می‌دهد.'],
        String.raw`import 'dart:async';

Future<void> main() async {
  var controller = StreamController<int>();
  var sub = controller.stream.listen((v) => print(v));
  controller.add(7);
  await sub.cancel();
  await controller.close();
}`,
        String.raw`7`,
        'اشتراک‌ها را در widget dispose لغو کنید تا نشتی حافظه رخ ندهد.');

    add(521, 'Stream Events', 'رویدادهای Stream شامل داده، خطا و پایان جریان هستند و listener با هرکدام پاسخ مناسب می‌دهد.',
        ['onData برای مقادیر است.', 'onError برای خطاها است.', 'onDone هنگام بسته شدن جریان اجرا می‌شود.'],
        String.raw`import 'dart:async';

Future<void> main() async {
  var controller = StreamController<int>();
  controller.stream.listen(
    (v) => print('داده: $v'),
    onError: (e) => print('خطا'),
    onDone: () => print('پایان'),
  );
  controller.add(5);
  await controller.close();
}`,
        String.raw`داده: 5
پایان`,
        'مدیریت onDone برای آزادسازی منابع مهم است.');

    add(522, 'Stream Listeners', 'listener تابعی است که با listen ثبت می‌شود و رویدادهای جریان را مصرف می‌کند.',
        ['می‌توان onData، onError، onDone و cancelOnError داد.', 'اشتراک تا زمان cancel یا پایان جریان فعال است.', 'هر listener فقط رویدادهای بعد از ثبت خود را می‌بیند.'],
        String.raw`import 'dart:async';

Future<void> main() async {
  var controller = StreamController<String>();
  controller.stream.listen((name) => print('سلام $name'));
  controller.add('Ali');
  await controller.close();
}`,
        String.raw`سلام Ali`,
        'برای broadcast می‌توان چند listener هم‌زمان داشت.');

    add(523, 'Stream Transformation', 'تبدیل جریان با map، where، expand، transform و handleError انجام می‌شود و Stream جدید می‌دهد.',
        ['map هر رویداد را تبدیل می‌کند.', 'where رویدادها را فیلتر می‌کند.', 'expand هر رویداد را به چند رویداد باز می‌کند.'],
        String.raw`import 'dart:async';

Future<void> main() async {
  var stream = Stream.fromIterable([1, 2, 3])
      .where((n) => n.isOdd)
      .map((n) => n * 10);
  print(await stream.toList());
}`,
        String.raw`[10, 30]`,
        'تبدیل‌ها تنبل‌اند و فقط هنگام listen یا await for اجرا می‌شوند.');

    add(524, 'Stream Filtering', 'فیلتر جریان با where رویدادهای نامطلوب را حذف می‌کند و فقط رویدادهای منطبق را عبور می‌دهد.',
        ['شرط باید bool برگرداند.', 'where روی Stream تابع lazy است.', 'می‌توان با distinct مقادیر تکراری را حذف کرد.'],
        String.raw`Future<void> main() async {
  var stream = Stream.fromIterable([1, 2, 2, 3, 3])
      .distinct()
      .where((n) => n > 1);
  print(await stream.toList());
}`,
        String.raw`[2, 3]`,
        'distinct فقط مقادیر تکراری پشت‌سرهم را حذف می‌کند.');

    add(525, 'Stream Mapping', 'map روی Stream هر رویداد را با تابع تبدیل به رویداد جدید تبدیل می‌کند.',
        ['نوع خروجی می‌تواند تغییر کند.', 'اگر تابع خطا بدهد جریان خطا می‌دهد.', 'می‌توان با asyncMap تبدیل‌های ناهمگام انجام داد.'],
        String.raw`Future<void> main() async {
  var names = Stream.fromIterable(['Ali', 'Sara']);
  var lengths = names.map((n) => n.length);
  print(await lengths.toList());
}`,
        String.raw`[3, 4]`,
        'برای تبدیل ناهمگام از asyncMap استفاده کنید چون map Future را await نمی‌کند.');

    add(526, 'Stream Error Handling', 'خطاهای جریان با onError در listen، handleError یا try/catch در await for مدیریت می‌شوند.',
        ['onError می‌تواند خطا و stack trace بگیرد.', 'cancelOnError اشتراک را پس از خطا لغو می‌کند.', 'handleError روی Stream جریان جدید می‌دهد.'],
        String.raw`Future<void> main() async {
  var stream = Stream<int>.error(Exception('بد')).handleError(
    (e) => print('گرفته شد'),
  );
  await stream.drain<void>();
}`,
        String.raw`گرفته شد`,
        'خطا را بی‌صدا نبلعید و همیشه لاگ یا واکنش مناسب داشته باشید.');

    add(527, 'Stream Cancellation', 'لغو جریان با cancel روی StreamSubscription یا شکستن await for انجام می‌شود.',
        ['cancel دیگر رویدادها را تحویل نمی‌دهد.', 'منابع listener آزاد می‌شوند.', 'در await for با break یا cancel جریان لغو می‌شود.'],
        String.raw`Future<void> main() async {
  var controller = StreamController<int>();
  var sub = controller.stream.listen(print);
  controller.add(1);
  await sub.cancel();
  controller.add(2);
  await controller.close();
}`,
        String.raw`1`,
        'پس از cancel مقدار 2 تحویل listener نمی‌شود.');

    add(528, 'Single-Subscription Streams', 'جریان تک‌مشترک فقط یک listener را می‌پذیرد و StreamController معمولی از این نوع است.',
        ['listener دوم خطای StateError می‌دهد.', 'برای داده‌های یک‌بارمصرف مناسب است.', 'برای چند listener از broadcast استفاده کنید.'],
        String.raw`Future<void> main() async {
  var controller = StreamController<int>();
  controller.stream.listen(print);
  controller.add(5);
  await controller.close();
}`,
        String.raw`5`,
        'اگر نیاز به چند مصرف‌کننده دارید جریان را broadcast کنید.');

    add(529, 'Broadcast Streams', 'جریان broadcast می‌تواند چند listener هم‌زمان داشته باشد و رویدادها را برای همهٔ آن‌ها پخش کند.',
        ['با StreamController.broadcast یا asBroadcastStream ساخته می‌شود.', 'رویداد قبل از listen ذخیره نمی‌شود.', 'listenerها مستقل‌اند.'],
        String.raw`Future<void> main() async {
  var controller = StreamController<int>.broadcast();
  controller.stream.listen((v) => print('A: $v'));
  controller.stream.listen((v) => print('B: $v'));
  controller.add(9);
  await controller.close();
}`,
        String.raw`A: 9
B: 9`,
        'برای رویدادهای همگانی مانند وضعیت شبکه از broadcast استفاده کنید.');

    add(530, 'Async Generators', 'مولد ناهمگام با async* تابعی است که Stream تولید می‌کند و می‌تواند در میان تولید await کند.',
        ['می‌توان از await در بدنه استفاده کرد.', 'مقادیر با yield ارسال می‌شوند.', 'مصرف‌کننده با await for یا listen می‌خواند.'],
        String.raw`Stream<int> count() async* {
  for (int i = 1; i <= 3; i++) {
    await Future.delayed(Duration(milliseconds: 5));
    yield i;
  }
}

Future<void> main() async {
  await for (var n in count()) print(n);
}`,
        String.raw`1
2
3`,
        'مولد ناهمگام برای تولید جریان داده به‌صورت تنبل مناسب است.');

    add(531, 'async*', 'ترکیب async* یک تابع را به مولد Stream تبدیل می‌کند و اجازه می‌دهد با yield رویداد بفرستید.',
        ['نوع بازگشتی Stream<T> است.', 'بدنه هنگام listen اجرا می‌شود.', 'می‌تواند await و yield را ترکیب کند.'],
        String.raw`Stream<String> words() async* {
  yield 'سلام';
  yield 'دنیا';
}

Future<void> main() async {
  print(await words().toList());
}`,
        String.raw`[سلام, دنیا]`,
        'برای جریان ساده و خوانا از async* استفاده کنید.');

    add(532, 'yield', 'دستور yield در مولد یک رویداد یا مقدار را به جریان ادامهٔ تابع ارسال می‌کند و تا درخواست بعدی مکث می‌کند.',
        ['در sync* مقدار Iterable تولید می‌کند.', 'در async* رویداد Stream تولید می‌کند.', 'yield تابع را پایان نمی‌دهد.'],
        String.raw`Stream<int> twice() async* {
  int start = DateTime.now().millisecondsSinceEpoch % 2;
  yield start;
  yield start + 2;
}

Future<void> main() async {
  print((await twice().toList()).length);
}`,
        String.raw`2`,
        'yield فقط یک مقدار می‌دهد و اجرا برای مقدار بعدی ادامه می‌یابد.');

    add(533, 'yield*', 'دستور yield* یک مولد دیگر یا Stream را کامل به جریان فعلی واگذار می‌کند و همهٔ مقادیر آن را می‌فرستد.',
        ['نحو: yield* otherStream', 'در sync* برای Iterable و در async* برای Stream است.', 'مولد فرعی را کامل مصرف می‌کند.'],
        String.raw`Stream<int> inner() async* {
  yield 1;
  yield 2;
}

Stream<int> outer() async* {
  yield 0;
  yield* inner();
  yield 3;
}

Future<void> main() async {
  print(await outer().toList());
}`,
        String.raw`[0, 1, 2, 3]`,
        'yield* برای ترکیب مولدها بدون حلقهٔ دستی است.');

    add(534, 'await for', 'حلقهٔ await for روی Stream به‌صورت ناهمگام تکرار می‌کند و برای هر رویداد بدنه را اجرا می‌کند.',
        ['تا بسته شدن جریان ادامه دارد.', 'با break جریان لغو می‌شود.', 'خطاها با try/catch مدیریت می‌شوند.'],
        String.raw`Stream<int> nums() async* {
  for (int i = 1; i <= 3; i++) yield i;
}

Future<void> main() async {
  await for (var n in nums()) {
    print(n * 2);
  }
}`,
        String.raw`2
4
6`,
        'await for فقط در تابع async معنا دارد.');

    add(535, 'Isolates', 'isolate واحد مستقل اجرا در دارت است که حافظهٔ جدا دارد و از طریق پیام با isolateهای دیگر ارتباط برقرار می‌کند.',
        ['هر isolate حلقهٔ رویداد خود را دارد.', 'حافظه مشترک نیست و پیام‌ها کپی می‌شوند.', 'برای کارهای سنگین CPU مناسب است.'],
        String.raw`import 'dart:isolate';

void worker(SendPort port) {
  port.send('سلام از isolate');
}

Future<void> main() async {
  var receive = ReceivePort();
  await Isolate.spawn(worker, receive.sendPort);
  print(await receive.first);
  receive.close();
}`,
        String.raw`سلام از isolate`,
        'برای کارهای CPU-intensive از isolate استفاده کنید نه Future معمولی.');

    add(536, 'Isolate Creation', 'ایجاد isolate با Isolate.spawn یا Isolate.spawnUri انجام می‌شود و ورودی به تابع isolate پاس داده می‌شود.',
        ['Isolate.spawn تابع سطح بالا می‌گیرد.', 'نتیجهٔ آن Future<Isolate> است.', 'هر isolate باید با SendPort ارتباط بگیرد.'],
        String.raw`import 'dart:isolate';

void hello(SendPort port) => port.send('started');

Future<void> main() async {
  var port = ReceivePort();
  var isolate = await Isolate.spawn(hello, port.sendPort);
  print(await port.first);
  isolate.kill();
  port.close();
}`,
        String.raw`started`,
        'isolate را در پایان kill کنید تا منابع آزاد شوند.');

    add(537, 'Isolate Communication', 'ارتباط isolateها فقط با پیام انجام می‌شود؛ فرستنده از SendPort و گیرنده از ReceivePort استفاده می‌کند.',
        ['ReceivePort جریان پیام‌ها را می‌دهد.', 'sendPort.send پیام را می‌فرستد.', 'پیام‌ها باید قابل انتقال باشند.'],
        String.raw`import 'dart:isolate';

void echo(SendPort reply) {
  reply.send(21 * 2);
}

Future<void> main() async {
  var port = ReceivePort();
  await Isolate.spawn(echo, port.sendPort);
  print(await port.first);
  port.close();
}`,
        String.raw`42`,
        'پس از دریافت پیام، ReceivePort را ببندید.');

    add(538, 'SendPort', 'SendPort انتهای فرستندهٔ کانال پیام isolate است و با متد send پیام را به ReceivePort متناظر می‌فرستد.',
        ['SendPort را می‌توان به isolate دیگر پاس داد.', 'خود SendPort قابل ارسال است.', 'send همگام و قابل اعتماد است.'],
        String.raw`import 'dart:isolate';

void sender(SendPort out) {
  out.send('پیام');
}

Future<void> main() async {
  var port = ReceivePort();
  var isolate = await Isolate.spawn(sender, port.sendPort);
  print(await port.first);
  isolate.kill();
  port.close();
}`,
        String.raw`پیام`,
        'SendPort را فقط برای ارتباط با isolate مقصد استفاده کنید.');

    add(539, 'ReceivePort', 'ReceivePort انتهای گیرندهٔ پیام‌های isolate است و یک Stream از پیام‌ها ارائه می‌دهد.',
        ['با listen یا first پیام می‌گیریم.', 'باید در پایان بسته شود.', 'sendPort آن برای پاسخ‌دهی است.'],
        String.raw`import 'dart:isolate';

void main() async {
  var port = ReceivePort();
  port.sendPort.send('سلام');
  print(await port.first);
  port.close();
}`,
        String.raw`سلام`,
        'هر ReceivePort باید بسته شود وگرنه برنامه ممکن است خاتمه نیابد.');

    add(540, 'Isolate Messages', 'پیام‌های isolate می‌توانند انواع ساده مانند عدد، رشته، لیست، نقشه و SendPort یا شیء قابل انتقال باشند.',
        ['پیام‌ها کپی می‌شوند نه به اشتراک گذاشته.', 'برای داده‌های بزرگ انتقال هزینه دارد.', 'اشیای ناسازگار باعث خطا می‌شوند.'],
        String.raw`import 'dart:isolate';

void worker(SendPort port) {
  port.send({'count': 3, 'ok': true});
}

Future<void> main() async {
  var port = ReceivePort();
  await Isolate.spawn(worker, port.sendPort);
  print(await port.first);
  port.close();
}`,
        String.raw`{count: 3, ok: true}`,
        'پیام‌های isolate را ساده و قابل انتقال نگه دارید.');

    add(541, 'Isolate Spawn', 'متد Isolate.spawn یک isolate جدید را با تابع ورودی و پیام آغازین اجرا می‌کند.',
        ['تابع باید سطح بالا یا static باشد.', 'آرگومان دوم معمولاً SendPort است.', 'Future برگشتی پس از ایجاد isolate کامل می‌شود.'],
        String.raw`import 'dart:isolate';

void run(SendPort port) => port.send('running');

Future<void> main() async {
  var port = ReceivePort();
  await Isolate.spawn(run, port.sendPort);
  print(await port.first);
  port.close();
}`,
        String.raw`running`,
        'Isolate.spawn برای ایجاد پویا و کنترل‌شده isolate مناسب است.');

    add(542, 'Isolate Groups', 'در Dart 3 گروه isolateها امکان اشتراک‌گذاری کد و به‌اشتراک‌گذاری سریع‌تر پیام‌ها در برخی محیط‌ها را فراهم می‌کنند.',
        ['Isolate.spawn در یک گروه اجرا می‌شود.', 'همهٔ isolateهای گروه کد را به اشتراک می‌گذارند.', 'جزئیات به runtime و پلتفرم وابسته است.'],
        String.raw`import 'dart:isolate';

void worker(SendPort port) => port.send('ok');

Future<void> main() async {
  var port = ReceivePort();
  await Isolate.spawn(worker, port.sendPort);
  print(await port.first);
  port.close();
}`,
        String.raw`ok`,
        'برای بیشتر برنامه‌ها Isolate.spawn کافی است.');

    add(543, 'Concurrency', 'هم‌روندی یعنی انجام چند کار به‌صورت هم‌زمان از نظر منطقی؛ در دارت با event loop و isolateها محقق می‌شود.',
        ['Future و Stream هم‌روندی مبتنی بر رویداد می‌دهند.', 'Isolateها موازی واقعی روی چند هسته می‌دهند.', 'هم‌روندی همیشه به معنی موازی‌سازی فیزیکی نیست.'],
        String.raw`Future<void> task(String name) async {
  await Future.delayed(Duration(milliseconds: 10));
  print(name);
}

Future<void> main() async {
  await Future.wait([task('A'), task('B')]);
}`,
        String.raw`A
B`,
        'برای کارهای I/O از async و برای CPU سنگین از isolate استفاده کنید.');

    add(544, 'Parallel Execution', 'اجرای موازی واقعی در دارت با isolateها انجام می‌شود تا محاسبات روی چند هسته اجرا شوند.',
        ['هر isolate حافظهٔ جدا دارد.', 'نتیجه با پیام برگردانده می‌شود.', 'هزینهٔ ساخت isolate را در نظر بگیرید.'],
        String.raw`import 'dart:isolate';

int sum(int n) {
  var total = 0;
  for (var i = 1; i <= n; i++) total += i;
  return total;
}

void worker(SendPort port) => port.send(sum(100));

Future<void> main() async {
  var port = ReceivePort();
  await Isolate.spawn(worker, port.sendPort);
  print(await port.first);
  port.close();
}`,
        String.raw`5050`,
        'برای کارهای کوچک ساخت isolate سربار دارد و منطقی نیست.');

    add(545, 'Event-Based Programming', 'برنامه‌نویسی رویدادمحور یعنی برنامه به رویدادهایی مانند کلیک، پیام یا تایمر واکنش نشان می‌دهد نه اجرای خطی صرف.',
        ['listenerها و callbackها رویدادها را مدیریت می‌کنند.', 'حلقهٔ رویداد رویدادها را زمان‌بندی می‌کند.', 'در UI و سرور رایج است.'],
        String.raw`import 'dart:async';

void main() {
  var controller = StreamController<String>();
  controller.stream.listen((e) => print('رویداد: $e'));
  controller.add('کلیک');
  controller.close();
}`,
        String.raw`رویداد: کلیک`,
        'رویدادها را با نام واضح مدل کنید تا جریان برنامه قابل فهم بماند.');

    add(546, 'Asynchronous Best Practices', 'کد ناهمگام خوب خطاها را مدیریت می‌کند، منابع را می‌بندد، از await بی‌مورد پرهیز می‌کند و هم‌روندی را کنترل می‌کند.',
        ['Futureهای مستقل را با wait هم‌زمان اجرا کنید.', 'Streamها و controllerها را ببندید.', 'خطاها را با try/catch مدیریت کنید.'],
        String.raw`Future<int> fetch(int id) async {
  await Future.delayed(Duration(milliseconds: 5));
  return id;
}

Future<void> main() async {
  var results = await Future.wait([fetch(1), fetch(2)]);
  print(results);
}`,
        String.raw`[1, 2]`,
        'همیشه بررسی کنید Future بدون await یا listener رها نشده باشد.');
})();
