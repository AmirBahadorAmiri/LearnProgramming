(function () {
    const add = dartGroup('Dart Exceptions and Error Handling');

    add(468, 'Dart Errors', 'خطاها در دارت نشان‌دهندهٔ مشکلات برنامه‌نویسی یا وضعیت‌های پیش‌بینی‌نشده هستند و برای جلوگیری از ادامهٔ اجرای نادرست استفاده می‌شوند.',
        ['Error برای خطاهای جدی برنامه است.', 'Exception برای شرایط قابل مدیریت است.', 'هر دو از Object مشتق می‌شوند.'],
        String.raw`void main() {
  try {
    int.parse('abc');
  } catch (e) {
    print('خطا رخ داد');
  }
}`,
        String.raw`خطا رخ داد`,
        'خطاهای قابل پیش‌بینی را مدیریت کنید و خطاهای برنامه‌نویسی را اصلاح کنید.');

    add(469, 'Dart Exceptions', 'استثناها رویدادهایی هستند که جریان عادی اجرای برنامه را قطع می‌کنند و می‌توان آن‌ها را مدیریت کرد.',
        ['هر شیء غیرnull قابل throw است.', 'معمولاً Exceptionها را مدیریت می‌کنیم.', 'مدیریت نادرست می‌تواند خطا را پنهان کند.'],
        String.raw`void main() {
  try {
    int x = int.parse('x');
    print(x);
  } on FormatException {
    print('ورودی نامعتبر');
  }
}`,
        String.raw`ورودی نامعتبر`,
        'استثنا را در نزدیک‌ترین لایه‌ای مدیریت کنید که می‌تواند پاسخ مناسب دهد.');

    add(470, 'Error Handling', 'مدیریت خطا شامل تشخیص، کنترل و واکنش مناسب به خطاهاست تا برنامه پایدار بماند.',
        ['با try/catch خطا را می‌گیریم.', 'با throw خطا را ایجاد می‌کنیم.', 'پیام و نوع خطا را حفظ کنید.'],
        String.raw`int safeDivide(int a, int b) {
  if (b == 0) throw ArgumentError('مقسوم‌علیه صفر است');
  return a ~/ b;
}

void main() {
  try {
    print(safeDivide(10, 0));
  } catch (e) {
    print(e);
  }
}`,
        String.raw`Invalid argument(s): مقسوم‌علیه صفر است`,
        'خطاهای ورودی کاربر را با پیام روشن مدیریت کنید.');

    add(471, 'Exception Handling', 'مدیریت استثنا با بلوک‌های try، catch، on و finally انجام می‌شود.',
        ['try کد خطرناک را اجرا می‌کند.', 'on نوع خاص را می‌گیرد و catch همه را.', 'finally در هر حالت اجرا می‌شود.'],
        String.raw`void main() {
  try {
    print(int.parse('42'));
  } on FormatException {
    print('عدد نامعتبر');
  } finally {
    print('پایان');
  }
}`,
        String.raw`42
پایان`,
        'برای پیام‌های یکسان از on نوع خاص استفاده کنید.');

    add(472, 'try Statement', 'دستور try بلوکی از کد را علامت‌گذاری می‌کند که ممکن است استثنا ایجاد کند.',
        ['باید حداقل یک catch، on یا finally داشته باشد.', 'متغیرهای تعریف‌شده در try بیرون قابل استفاده نیستند.', 'کد کم و مشخص را در try نگه دارید.'],
        String.raw`void main() {
  try {
    var list = <int>[];
    print(list.first);
  } catch (e) {
    print('خطا');
  }
}`,
        String.raw`خطا`,
        'بلوک try را کوچک نگه دارید تا خطاها دقیق‌تر معلوم شوند.');

    add(473, 'on Clause', 'بخش on نوع استثنای مشخصی را می‌گیرد و مدیریت دقیق‌تری فراهم می‌کند.',
        ['نحو: on FormatException catch (e)', 'چند on می‌توان داشت.', 'on بدون catch نوع خطا را بدون جزئیات می‌گیرد.'],
        String.raw`void main() {
  try {
    int.parse('x');
  } on FormatException {
    print('فرمت نامعتبر');
  }
}`,
        String.raw`فرمت نامعتبر`,
        'برای هر نوع خطا پیام مناسب همان نوع را نمایش دهید.');

    add(474, 'catch Clause', 'بخش catch هر استثنای دیگری را می‌گیرد و شیء خطا و اختیاری stack trace را فراهم می‌کند.',
        ['catch (e) شیء خطا را می‌دهد.', 'catch (e, s) stack trace را هم می‌دهد.', 'بعد از onهای خاص می‌آید.'],
        String.raw`void main() {
  try {
    throw StateError('وضعیت نامعتبر');
  } catch (e, s) {
    print(e);
    print(s.runtimeType);
  }
}`,
        String.raw`Bad state: وضعیت نامعتبر
_StringStackTrace`,
        'در لاگ خطا، stack trace را برای اشکال‌زدایی نگه دارید.');

    add(475, 'finally Block', 'بلوک finally همیشه اجرا می‌شود چه استثنا رخ دهد چه ندهد و برای پاک‌سازی منابع است.',
        ['حتی بعد از return در try اجرا می‌شود.', 'برای بستن فایل، اتصال یا آزادسازی منبع مناسب است.', 'می‌تواند استثنا را تغییر دهد اگر خودش خطا بدهد.'],
        String.raw`void main() {
  try {
    print('کار');
  } finally {
    print('پاک‌سازی');
  }
}`,
        String.raw`کار
پاک‌سازی`,
        'منابع را در finally آزاد کنید نه فقط در مسیر موفق.');

    add(476, 'Multiple Catch Blocks', 'می‌توان چند on/catch برای انواع مختلف استثنا نوشت تا هر نوع پاسخ مناسب خود را بگیرد.',
        ['ترتیب از خاص به عام است.', 'catch عمومی در پایان می‌آید.', 'فقط یکی از بلوک‌ها اجرا می‌شود.'],
        String.raw`void main() {
  try {
    int.parse('abc');
  } on FormatException {
    print('فرمت');
  } on ArgumentError {
    print('آرگومان');
  } catch (e) {
    print('سایر');
  }
}`,
        String.raw`فرمت`,
        'بلوک‌های catch را از خاص به عام مرتب کنید.');

    add(477, 'Stack Traces', 'ردیابی پشته فهرست فراخوانی‌ها را از محل خطا تا main نشان می‌دهد و به یافتن منشأ خطا کمک می‌کند.',
        ['StackTrace.current در دسترس است.', 'catch (e, stackTrace) آن را می‌گیرد.', 'در لاگ‌ها آن را ثبت کنید.'],
        String.raw`void main() {
  try {
    throw Exception('خطا');
  } catch (e, stackTrace) {
    print(stackTrace.toString().split('\n').first);
  }
}`,
        String.raw`#0      main (file:///main.dart:3:5)`,
        'خروجی دقیق stack trace به مسیر فایل بستگی دارد.');

    add(478, 'throw Statement', 'دستور throw یک استثنا را ایجاد و اجرای جاری را متوقف می‌کند.',
        ['می‌توان Exception یا Error یا شیء دلخواه پرتاب کرد.', 'برای API عمومی Exception سفارشی بهتر است.', 'throw عبارت است و می‌تواند در expression استفاده شود.'],
        String.raw`void validate(int age) {
  if (age < 0) throw ArgumentError('سن منفی نیست');
}

void main() {
  try {
    validate(-1);
  } catch (e) {
    print('رد شد');
  }
}`,
        String.raw`رد شد`,
        'خطا را در نقطهٔ تشخیص پرتاب کنید و در لایهٔ مناسب بگیرید.');

    add(479, 'rethrow Statement', 'دستور rethrow استثنای گرفته‌شده را بدون تغییر دوباره پرتاب می‌کند تا در لایهٔ بالاتر مدیریت شود.',
        ['باید درون بلوک catch باشد.', 'stack trace اصلی را حفظ می‌کند.', 'برای لاگ کردن و ادامهٔ انتشار خطا مناسب است.'],
        String.raw`void main() {
  try {
    try {
      throw StateError('مشکل');
    } catch (e) {
      print('لاگ: ' + e.toString());
      rethrow;
    }
  } catch (e) {
    print('مدیریت نهایی');
  }
}`,
        String.raw`لاگ: Bad state: مشکل
مدیریت نهایی`,
        'برای پرتاب دوباره از throw e استفاده نکنید؛ rethrow بهتر است.');

    add(480, 'Built-in Exceptions', 'دارت چند استثنای آماده مانند FormatException، RangeError، ArgumentError و StateError دارد.',
        ['FormatException برای تبدیل نامعتبر است.', 'ArgumentError برای ورودی نامعتبر است.', 'StateError برای وضعیت نامناسب شیء است.'],
        String.raw`void main() {
  try {
    double.parse('not a number');
  } on FormatException catch (e) {
    print(e.runtimeType);
  }
}`,
        String.raw`FormatException`,
        'در صورت کافی بودن، از استثناهای استاندارد استفاده کنید.');

    add(481, 'Custom Exceptions', 'می‌توان با پیاده‌سازی Exception یا ارث‌بری از آن استثنای سفارشی برای دامنهٔ برنامه ساخت.',
        ['کلاس باید Exception را implement کند.', 'می‌تواند فیلدهای اطلاعاتی داشته باشد.', 'toString را برای پیام خوانا override کنید.'],
        String.raw`class InsufficientBalance implements Exception {
  final double amount;
  InsufficientBalance(this.amount);

  @override
  String toString() => 'موجودی کافی نیست: ' + amount.toString();
}

void main() {
  try {
    throw InsufficientBalance(50);
  } catch (e) {
    print(e);
  }
}`,
        String.raw`موجودی کافی نیست: 50.0`,
        'استثناهای سفارشی را برای خطاهای دامنه‌ای با معنای روشن بسازید.');

    add(482, 'Exception Classes', 'کلاس‌های استثنا معمولاً اطلاعات خطا را در فیلدهای نهایی نگه می‌دارند و پیام خوانا ارائه می‌دهند.',
        ['فیلدهای اطلاعاتی را final کنید.', 'toString پیام قابل فهم بدهد.', 'می‌تواند سلسله‌مراتب نوعی داشته باشد.'],
        String.raw`class ApiException implements Exception {
  final int status;
  final String message;
  ApiException(this.status, this.message);

  @override
  String toString() => 'HTTP $status: $message';
}

void main() {
  print(ApiException(404, 'یافت نشد'));
}`,
        String.raw`HTTP 404: یافت نشد`,
        'اطلاعات کافی برای اشکال‌زدایی را در استثنا نگه دارید.');

    add(483, 'Error Class', 'کلاس Error برای خطاهای برنامه‌نویسی و شرایطی است که معمولاً نباید در برنامهٔ درست رخ دهند.',
        ['AssertionError، ArgumentError و StateError از Error هستند.', 'معمولاً نباید catch شوند.', 'برای اشکال‌زدایی ساخته شده‌اند.'],
        String.raw`void main() {
  try {
    var list = <int>[];
    list.removeLast();
  } on StateError catch (e) {
    print(e.runtimeType);
  }
}`,
        String.raw`StateError`,
        'Errorها نشان‌دهندهٔ باگ‌اند؛ کد را اصلاح کنید نه اینکه فقط catch کنید.');

    add(484, 'Exception vs Error', 'Exception برای شرایط قابل انتظار و قابل بازیابی است اما Error برای نقص برنامه‌نویسی یا وضعیت غیرقابل بازیابی.',
        ['Exception را مدیریت و به کاربر پیام بدهید.', 'Error را در تست‌ها کشف و اصلاح کنید.', 'هر دو Throwable هستند اما معنای متفاوتی دارند.'],
        String.raw`void main() {
  try {
    throw FormatException('ورودی بد');
  } on Exception {
    print('قابل مدیریت');
  }
}`,
        String.raw`قابل مدیریت`,
        'در کد برنامه Exception را مدیریت کنید و Error را باگ تلقی کنید.');

    add(485, 'Asynchronous Error Handling', 'خطاهای ناهمگام در Future و Stream رخ می‌دهند و با try/catch در توابع async یا متدهای خاص مدیریت می‌شوند.',
        ['await داخل try/catch خطای Future را می‌گیرد.', 'Future.catchError و whenComplete نیز موجودند.', 'Stream خطا را از طریق onError گزارش می‌کند.'],
        String.raw`Future<int> load() async {
  throw Exception('شبکه قطع است');
}

Future<void> main() async {
  try {
    print(await load());
  } catch (e) {
    print('خطای بارگذاری');
  }
}`,
        String.raw`خطای بارگذاری`,
        'همیشه Futureهای پرتاب‌کننده را await یا catch کنید.');

    add(486, 'Future Error Handling', 'خطای Future با catchError یا try/catch همراه await مدیریت می‌شود و whenComplete برای پاک‌سازی است.',
        ['catchError تابعی از خطا می‌گیرد.', 'whenComplete در موفقیت و شکست اجرا می‌شود.', 'Future.error یک Future ناموفق می‌سازد.'],
        String.raw`Future<void> main() async {
  var future = Future<int>.error(Exception('ناموفق'));
  var value = await future.catchError((e) => -1);
  print(value);
}`,
        String.raw`-1`,
        'catchError باید نوع بازگشتی سازگار با Future برگرداند.');

    add(487, 'Stream Error Handling', 'خطاهای Stream با onError در listen یا try/catch در await for مدیریت می‌شوند.',
        ['listen پارامتر onError دارد.', 'await for خطا را به try/catch منتقل می‌کند.', 'cancelOnError مشخص می‌کند اشتراک لغو شود یا نه.'],
        String.raw`void main() async {
  Stream<int> numbers() async* {
    yield 1;
    throw Exception('خطای جریان');
  }

  try {
    await for (var n in numbers()) {
      print(n);
    }
  } catch (e) {
    print('پایان با خطا');
  }
}`,
        String.raw`1
پایان با خطا`,
        'خطای Stream را مدیریت کنید تا جریان بی‌صدا متوقف نشود.');

    add(488, 'Error Handling Best Practices', 'مدیریت خوب خطا یعنی پرتاب خطاهای معنادار، گرفتن در لایهٔ درست، حفظ اطلاعات و پیام مناسب به کاربر.',
        ['خطاهای قابل انتظار را با نوع مشخص پرتاب کنید.', 'بلوک try را کوچک و هدفمند نگه دارید.', 'خطا را بی‌صدا نبلعید و لاگ کنید.'],
        String.raw`Future<String> fetch() async {
  try {
    await Future.delayed(Duration(milliseconds: 5));
    return 'ok';
  } catch (e) {
    throw Exception('دریافت ناموفق: ' + e.toString());
  }
}

void main() async {
  print(await fetch());
}`,
        String.raw`ok`,
        'پیام خطای کاربر را ساده و پیام لاگ فنی را کامل نگه دارید.');
})();
