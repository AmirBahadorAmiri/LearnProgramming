(function () {
    const add = dartGroup('Dart Asynchronous Programming');

    add(489, 'Dart Asynchronous Programming', 'برنامه‌نویسی ناهمگام در دارت اجازه می‌دهد عملیات کند مانند شبکه و فایل بدون قفل کردن رابط کاربری انجام شوند.',
        ['دارت با Future و Stream کار ناهمگام را مدل می‌کند.', 'Event loop اجرای کارها را زمان‌بندی می‌کند.', 'async و await کد ناهمگام را خوانا می‌کنند.'],
        String.raw`Future<void> main() async {
  print('شروع');
  await Future.delayed(Duration(milliseconds: 10));
  print('پایان');
}`,
        String.raw`شروع
پایان`,
        'در Flutter کارهای I/O را ناهمگام نگه دارید تا UI روان بماند.');

    add(490, 'Synchronous Programming', 'اجرای همگام یعنی دستورها یکی پس از دیگری اجرا می‌شوند و هر دستور تا پایان کار دستور بعدی را متوقف می‌کند.',
        ['ترتیب اجرا دقیقاً ترتیب نوشتن است.', 'عملیات طولانی UI را قفل می‌کند.', 'برای محاسبات سریع مناسب است.'],
        String.raw`void main() {
  print('یک');
  print('دو');
  print('سه');
}`,
        String.raw`یک
دو
سه`,
        'عملیات سنگین را از مسیر همگام به بخش ناهمگام یا isolate منتقل کنید.');

    add(491, 'Asynchronous Programming', 'برنامه‌نویسی ناهمگام اجازه می‌دهد کارهای کند در پس‌زمینه آغاز شوند و برنامه بدون انتظار مسدودکننده ادامه یابد.',
        ['نتیجه بعداً در Future یا Stream می‌آید.', 'کد همگام و ناهمگام می‌توانند ترکیب شوند.', 'ترتیب اجرا تضمین‌شده نیست مگر با await.'],
        String.raw`void main() {
  print('شروع');
  Future.delayed(Duration(milliseconds: 10), () => print('بعداً'));
  print('پایان همگام');
}`,
        String.raw`شروع
پایان همگام
بعداً`,
        'برای خوانایی، کار ناهمگام را با await مدیریت کنید.');

    add(492, 'Event Loop', 'حلقهٔ رویداد مکانیزم دارت است که رویدادها و callbackها را به‌ترتیب از صف‌ها برمی‌دارد و اجرا می‌کند.',
        ['ابتدا microtaskها و سپس رویدادها اجرا می‌شوند.', 'هر isolate حلقهٔ رویداد خود را دارد.', 'کارهای همگام تا پایان بلوک اجرا می‌شوند.'],
        String.raw`void main() {
  print('A');
  Future(() => print('B'));
  scheduleMicrotask(() => print('C'));
  print('D');
}`,
        String.raw`A
D
C
B`,
        'microtask زودتر از رویداد معمولی اجرا می‌شود.');

    add(493, 'Event Queue', 'صف رویداد کارهای ناهمگام معمولی مانند I/O، تایمر و رویدادهای UI را نگه می‌دارد.',
        ['رویدادها به ترتیب ورود اجرا می‌شوند.', 'Futureهای معمولی از این صف عبور می‌کنند.', 'کار همگام فعلی باید تمام شود تا نوبت برسد.'],
        String.raw`void main() {
  Future(() => print('رویداد ۱'));
  Future(() => print('رویداد ۲'));
  print('همگام');
}`,
        String.raw`همگام
رویداد ۱
رویداد ۲`,
        'ترتیب رویدادها در یک صف FIFO است مگر زمان‌بندی متفاوت باشد.');

    add(494, 'Microtask Queue', 'صف microtask برای کارهای کوتاه و فوری پس از پایان کار جاری استفاده می‌شود و قبل از صف رویداد تخلیه می‌شود.',
        ['scheduleMicrotask یا Future.microtask اضافه می‌کند.', 'نباید کار سنگین در microtask انجام داد.', 'همهٔ microtaskها قبل از رویداد بعدی اجرا می‌شوند.'],
        String.raw`void main() {
  Future(() => print('event'));
  Future.microtask(() => print('micro'));
  print('sync');
}`,
        String.raw`sync
micro
event`,
        'microtask را برای به‌روزرسانی فوری و کوتاه استفاده کنید.');

    add(495, 'Futures', 'Future نمایندهٔ نتیجهٔ یک عملیات ناهمگام است که بعداً با موفقیت یا خطا کامل می‌شود.',
        ['دو حالت pending و completed دارد.', 'نتیجه می‌تواند مقدار یا خطا باشد.', 'await یا then نتیجه را مصرف می‌کند.'],
        String.raw`Future<int> getNumber() async => 42;

void main() async {
  int value = await getNumber();
  print(value);
}`,
        String.raw`42`,
        'هر Future باید مصرف شود تا خطای آن از دست نرود.');

    add(496, 'Future Class', 'کلاس Future در dart:async نوع بازگشتی عملیات ناهمگام است و متدهای then، catchError، whenComplete و timeout دارد.',
        ['Future<T> نوع نتیجه را مشخص می‌کند.', 'Future<void> برای عملیات بدون مقدار است.', 'Future.value و Future.error سازنده‌های آماده‌اند.'],
        String.raw`Future<String> load() async {
  return 'داده';
}

void main() async {
  var type = load().runtimeType;
  print(type.toString().startsWith('_Future'));
}`,
        String.raw`true`,
        'نوع Future را صریح بنویسید تا API روشن باشد.');

    add(497, 'Future Creation', 'Future با توابع async، سازنده‌های Future، Completer یا تبدیل مقدار ساخته می‌شود.',
        ['async سریع‌ترین راه برای ساخت Future است.', 'Future(() => ...) کار را در صف رویداد اجرا می‌کند.', 'Completer کنترل دستی نتیجه را می‌دهد.'],
        String.raw`Future<String> greet() async {
  return 'سلام';
}

void main() async {
  print(await greet());
}`,
        String.raw`سلام`,
        'برای عملیات ساده از async و برای کنترل پیشرفته از Completer استفاده کنید.');

    add(498, 'Future Constructors', 'سازنده‌های Future شامل Future()، Future.value()، Future.error()، Future.delayed() و Future.microtask() هستند.',
        ['Future(computation) کار را در صف رویداد اجرا می‌کند.', 'Future.value مقدار آماده را کامل می‌کند.', 'Future.error یک Future ناموفق می‌سازد.'],
        String.raw`void main() async {
  var a = Future(() => 'رویداد');
  var b = Future.value('مقدار');
  print(await a);
  print(await b);
}`,
        String.raw`رویداد
مقدار`,
        'Future.value برای نتیجهٔ فوری و Future() برای تعویق اجرا مناسب است.');

    add(499, 'Future.value', 'سازندهٔ Future.value یک Future کامل‌شده با مقدار مشخص ایجاد می‌کند.',
        ['نتیجه فوراً در دسترس await است.', 'برای APIهایی که باید Future برگردانند مفید است.', 'نوع مقدار باید با Future<T> سازگار باشد.'],
        String.raw`Future<int> getAnswer() => Future.value(42);

void main() async {
  print(await getAnswer());
}`,
        String.raw`42`,
        'وقتی تابعی ناهمگام است اما نتیجه آماده دارد از Future.value استفاده کنید.');

    add(500, 'Future.error', 'سازندهٔ Future.error یک Future کامل‌شده با خطا ایجاد می‌کند.',
        ['خطا با try/catch یا catchError گرفته می‌شود.', 'می‌توان stack trace داد.', 'برای شبیه‌سازی خطا در تست‌ها مفید است.'],
        String.raw`Future<int> fail() => Future.error(Exception('ناموفق'));

Future<void> main() async {
  try {
    await fail();
  } catch (e) {
    print('گرفته شد');
  }
}`,
        String.raw`گرفته شد`,
        'خطاهای آینده‌دار را حتماً مدیریت کنید تا unhandled نشوند.');

    add(501, 'Future.delayed', 'سازندهٔ Future.delayed عملیاتی را پس از مدت مشخص اجرا می‌کند و برای تأخیر یا شبیه‌سازی انتظار کاربرد دارد.',
        ['آرگومان Duration مدت انتظار است.', 'عملکرد اختیاری پس از تأخیر اجرا می‌شود.', 'از آن به‌جای sleep همگام استفاده نکنید.'],
        String.raw`Future<void> main() async {
  print('صبر...');
  await Future.delayed(Duration(milliseconds: 50));
  print('انجام شد');
}`,
        String.raw`صبر...
انجام شد`,
        'برای انتظار در UI از تایمر یا انیمیشن استفاده کنید نه تأخیر طولانی.');

    add(502, 'Future.wait', 'متد Future.wait چند Future را هم‌زمان اجرا و منتظر همهٔ آن‌ها می‌ماند و لیست نتایج را برمی‌گرداند.',
        ['نتیجه به ترتیب ورودی است.', 'در صورت خطای یکی، Future.wait خطا می‌دهد.', 'با eagerError کنترل رفتار خطا ممکن است.'],
        String.raw`Future<int> delayed(int n) async {
  await Future.delayed(Duration(milliseconds: 10));
  return n * 2;
}

void main() async {
  var results = await Future.wait([delayed(1), delayed(2), delayed(3)]);
  print(results);
}`,
        String.raw`[2, 4, 6]`,
        'Future.wait برای عملیات مستقل و موازی بسیار کارآمد است.');

    add(503, 'Future.any', 'متد Future.any اولین Future کامل‌شده را برمی‌گرداند، چه موفق چه ناموفق.',
        ['نتیجهٔ اولین پاسخ را می‌دهد.', 'خطای Futureهای دیگر نادیده گرفته می‌شود.', 'برای مسابقهٔ چند منبع مفید است.'],
        String.raw`Future<String> fast() async {
  await Future.delayed(Duration(milliseconds: 10));
  return 'سریع';
}

Future<String> slow() async {
  await Future.delayed(Duration(milliseconds: 50));
  return 'کند';
}

void main() async {
  print(await Future.any([fast(), slow()]));
}`,
        String.raw`سریع`,
        'اگر خطای اولین نتیجه مهم است از Future.any با احتیاط استفاده کنید.');

    add(504, 'Future.timeout', 'متد timeout در صورت کامل نشدن Future در مدت مشخص خطای TimeoutException می‌دهد.',
        ['مدت را با Duration می‌دهید.', 'onTimeout می‌تواند مقدار جایگزین بدهد.', 'برای درخواست‌های شبکه مفید است.'],
        String.raw`Future<String> slow() async {
  await Future.delayed(Duration(milliseconds: 100));
  return 'done';
}

Future<void> main() async {
  try {
    await slow().timeout(Duration(milliseconds: 20));
  } catch (e) {
    print('زمان تمام شد');
  }
}`,
        String.raw`زمان تمام شد`,
        'برای هر عملیات شبکه‌ای timeout معنادار تعیین کنید.');

    add(505, 'Future.then', 'متد then یک callback موفقیت را روی Future ثبت می‌کند و نتیجهٔ آن را به Future جدید تبدیل می‌کند.',
        ['خروجی callback در Future بعدی می‌آید.', 'می‌توان زنجیره‌ای از thenها ساخت.', 'خطاها از زنجیره عبور می‌کنند.'],
        String.raw`void main() {
  Future.value(5)
      .then((n) => n * 2)
      .then((n) => print(n));
}`,
        String.raw`10`,
        'برای کد جدید async/await خواناتر از then است.');

    add(506, 'Future.catchError', 'متد catchError خطای Future را می‌گیرد و می‌تواند مقدار جایگزین برگرداند یا خطا را دوباره پرتاب کند.',
        ['callback خطا و stack trace می‌گیرد.', 'باید نوع مقدار برگشتی سازگار باشد.', 'در زنجیرهٔ then قابل استفاده است.'],
        String.raw`Future<void> main() async {
  var value = await Future<int>.error(Exception('خطا'))
      .catchError((e) => 0);
  print(value);
}`,
        String.raw`0`,
        'catchError را روی Future انتهایی یا در try/catch استفاده کنید.');

    add(507, 'Future.whenComplete', 'متد whenComplete یک callback را در هر دو حالت موفقیت و خطا پس از کامل شدن Future اجرا می‌کند.',
        ['نتیجه را تغییر نمی‌دهد.', 'برای پاک‌سازی و لاگ مناسب است.', 'خطای callback می‌تواند جایگزین خطای اصلی شود.'],
        String.raw`Future<void> main() async {
  await Future.delayed(Duration(milliseconds: 10))
      .whenComplete(() => print('پاک‌سازی'));
  print('پایان');
}`,
        String.raw`پاک‌سازی
پایان`,
        'whenComplete را برای بستن منبع در پایان کار ناهمگام به کار ببرید.');

    add(508, 'async Keyword', 'کلمهٔ کلیدی async یک تابع را ناهمگام می‌کند و باعث می‌شود مقدار بازگشتی آن در Future پیچیده شود.',
        ['تابع async همیشه Future برمی‌گرداند.', 'داخل آن می‌توان await نوشت.', 'در سازنده‌ها و متدهای getter معمولی قابل استفاده نیست.'],
        String.raw`Future<String> getMessage() async {
  return 'سلام';
}

void main() async {
  print(await getMessage());
}`,
        String.raw`سلام`,
        'تابع async را برای APIهای ناهمگام با نوع Future<T> اعلام کنید.');

    add(509, 'await Keyword', 'کلمهٔ کلیدی await اجرای تابع async را تا کامل شدن Future متوقف می‌کند بدون اینکه thread را قفل کند.',
        ['فقط داخل تابع async یا async* استفاده می‌شود.', 'نتیجهٔ Future را مستقیم می‌دهد.', 'خطای Future را به try/catch منتقل می‌کند.'],
        String.raw`Future<int> value() async => 10;

Future<void> main() async {
  int result = await value();
  print(result + 5);
}`,
        String.raw`15`,
        'await را در حلقه‌های سنگین با دقت به کار ببرید چون اجرا را ترتیبی می‌کند.');

    add(510, 'async/await', 'ترکیب async و await کد ناهمگام را شبیه کد همگام و خطی می‌نویسد و خوانایی را بالا می‌برد.',
        ['هر await یک نقطهٔ انتظار است.', 'کد پس از await پس از کامل شدن Future ادامه می‌یابد.', 'خطاها با try/catch مدیریت می‌شوند.'],
        String.raw`Future<int> fetch() async {
  await Future.delayed(Duration(milliseconds: 5));
  return 3;
}

Future<void> main() async {
  var a = await fetch();
  var b = await fetch();
  print(a + b);
}`,
        String.raw`6`,
        'اگر کارها مستقل‌اند می‌توانید قبل از await آن‌ها را شروع کنید تا موازی اجرا شوند.');

    add(511, 'Asynchronous Functions', 'تابع ناهمگام تابعی است که Future یا Stream برمی‌گرداند و کار آن ممکن است بعداً کامل شود.',
        ['async برای Future و async* برای Stream است.', 'می‌توانند await کنند.', 'در هر جای برنامه قابل فراخوانی‌اند.'],
        String.raw`Future<void> loadData() async {
  print('در حال بارگذاری');
  await Future.delayed(Duration(milliseconds: 5));
  print('تمام');
}

void main() async {
  await loadData();
}`,
        String.raw`در حال بارگذاری
تمام`,
        'نام تابع‌های ناهمگام را با فعل مشخص انتخاب کنید.');

    add(512, 'Asynchronous Error Handling', 'خطاهای تابع async با try/catch درون تابع یا catchError در بیرون مدیریت می‌شوند.',
        ['تلاش برای await در try/catch خطا را می‌گیرد.', 'خطای پرتاب‌شده در async به Future ناموفق تبدیل می‌شود.', 'خطاهای مدیریت‌نشده باعث unhandled error می‌شوند.'],
        String.raw`Future<int> parse(String text) async {
  return int.parse(text);
}

Future<void> main() async {
  try {
    print(await parse('abc'));
  } on FormatException {
    print('عدد نامعتبر');
  }
}`,
        String.raw`عدد نامعتبر`,
        'در تابع async خطا را در همان لایه یا لایهٔ بالاتر مدیریت کنید.');

    add(513, 'Future Chaining', 'زنجیره‌سازی Future یعنی ترکیب چند عملیات ناهمگام با then یا await به‌صورت پشت سر هم.',
        ['هر then نتیجهٔ قبلی را می‌گیرد و Future جدید می‌دهد.', 'await همان زنجیره را خطی می‌کند.', 'خطاها در طول زنجیره منتقل می‌شوند.'],
        String.raw`Future<int> compute() async {
  return Future.value(2)
      .then((n) => n + 3)
      .then((n) => n * 10);
}

void main() async {
  print(await compute());
}`,
        String.raw`50`,
        'برای کد تازه از async/await به‌جای زنجیره‌های طولانی then استفاده کنید.');

    add(514, 'Future Synchronization', 'همگام‌سازی Futureها یعنی انتظار برای کامل شدن چند Future یا هماهنگ کردن ترتیب اجرای آن‌ها.',
        ['Future.wait برای انتظار همه است.', 'Future.any برای اولین نتیجه است.', 'await پشت سر هم ترتیب را تضمین می‌کند.'],
        String.raw`Future<int> task(int n) async => n;

Future<void> main() async {
  var a = task(1);
  var b = task(2);
  var results = await Future.wait([a, b]);
  print(results);
}`,
        String.raw`[1, 2]`,
        'برای اجرای موازی، Futureها را قبل از await ایجاد کنید.');

    add(515, 'Streams', 'Stream دنباله‌ای از رویدادهای ناهمگام است که می‌تواند صفر یا چند مقدار و در پایان خطا یا بستن داشته باشد.',
        ['برخلاف Future یک مقدار نیست.', 'با listen یا await for مصرف می‌شود.', 'برای رویدادهای UI، فایل و شبکه مناسب است.'],
        String.raw`Stream<int> numbers() async* {
  yield 1;
  yield 2;
}

void main() async {
  await for (var n in numbers()) {
    print(n);
  }
}`,
        String.raw`1
2`,
        'Stream را وقتی چند مقدار در طول زمان می‌آید انتخاب کنید.');

    add(516, 'Stream Class', 'کلاس Stream در dart:async جریان رویدادها را نمایش می‌دهد و متدهای listen، map، where، expand و fold دارد.',
        ['Stream<T> نوع رویدادها را مشخص می‌کند.', 'پردازش‌ها lazy و زنجیره‌ای‌اند.', 'هر Stream می‌تواند تک‌مشترک یا broadcast باشد.'],
        String.raw`Stream<String> words() async* {
  yield 'a';
  yield 'bb';
}

void main() async {
  print(await words().map((w) => w.length).toList());
}`,
        String.raw`[1, 2]`,
        'متدهای Stream نتیجهٔ Stream یا Future می‌دهند و تنبل اجرا می‌شوند.');

    add(517, 'Stream Creation', 'Stream با سازنده‌ها، async*، Stream.fromIterable، Stream.fromFuture و StreamController ساخته می‌شود.',
        ['Stream.fromIterable مقادیر لیست را پخش می‌کند.', 'Stream.periodic رویداد زمان‌بندی‌شده می‌دهد.', 'async* ساده‌ترین راه برای مولد است.'],
        String.raw`void main() async {
  var stream = Stream.fromIterable([10, 20]);
  await for (var value in stream) {
    print(value);
  }
}`,
        String.raw`10
20`,
        'برای داده‌های آماده از Stream.fromIterable استفاده کنید.');
})();
