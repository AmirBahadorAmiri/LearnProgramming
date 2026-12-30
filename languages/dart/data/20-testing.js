(function () {
    const add = dartGroup('Dart Testing');

    add(696, 'Dart Testing', 'تست‌نویسی در دارت با فریم‌ورک‌هایی مانند package:test و ابزارهایی مانند mockito و coverage انجام می‌شود.',
        ['تست رفتار قابل مشاهده را بررسی می‌کند.', 'تست‌ها باید سریع، مستقل و تکرارپذیر باشند.', 'با dart test اجرا می‌شوند.'],
        String.raw`// test/sample_test.dart
import 'package:test/test.dart';

void main() {
  test('جمع ساده', () {
    expect(2 + 2, 4);
  });
}`,
        String.raw`All tests passed!`,
        'هر باگ را با یک تست شکست‌خورده بازتولید و سپس رفع کنید.');

    add(697, 'Software Testing', 'تست نرم‌افزار فرآیند بررسی صحت، رفتار و کیفیت برنامه در برابر نیازها و حالت‌های مرزی است.',
        ['تست خطا را زودتر و ارزان‌تر پیدا می‌کند.', 'انواع تست شامل واحد، یکپارچگی و انتها‌به‌انتهاست.', 'تست کامل تضمین نمی‌کند همهٔ باگ‌ها پیدا شوند.'],
        String.raw`int divide(int a, int b) {
  if (b == 0) throw ArgumentError('مقسوم‌علیه صفر است');
  return a ~/ b;
}

void main() {
  print(divide(10, 2));
}`,
        String.raw`5`,
        'حالت‌های مرزی و مسیرهای خطا را بیشتر از مسیر خوش‌بینانه تست کنید.');

    add(698, 'Unit Testing', 'تست واحد کوچک‌ترین بخش قابل تست مانند یک تابع یا کلاس را به‌صورت جداگانه بررسی می‌کند.',
        ['وابستگی‌ها را با double یا mock جدا کنید.', 'سریع و دقیق باشد.', 'برای هر تست یک رفتار مشخص انتظار داشته باشید.'],
        String.raw`int add(int a, int b) => a + b;

void main() {
  var result = add(3, 4);
  if (result != 7) throw StateError('تست شکست خورد');
  print('تست واحد موفق');
}`,
        String.raw`تست واحد موفق`,
        'از یک تست واحد برای بررسی هم‌زمان چند رفتار استفاده نکنید.');

    add(699, 'Component Testing', 'تست کامپوننت یک واحد مستقل مانند ویجت یا سرویس را با وابستگی‌های کنترل‌شده بررسی می‌کند.',
        ['در Flutter ویجت‌تست و در دارت خالص تست کلاس/سرویس است.', 'ورودی و خروجی کامپوننت را می‌سنجد.', 'وابستگی‌های بیرونی را جایگزین می‌کند.'],
        String.raw`class Greeter {
  String greet(String name) => 'سلام ' + name;
}

void main() {
  var greeter = Greeter();
  if (greeter.greet('سارا') != 'سلام سارا') {
    throw StateError('رفتار نادرست');
  }
  print('کامپوننت درست کار می‌کند');
}`,
        String.raw`کامپوننت درست کار می‌کند`,
        'در تست کامپوننت روی قرارداد عمومی تمرکز کنید نه جزئیات داخلی.');

    add(700, 'Integration Testing', 'تست یکپارچگی تعامل چند ماژول یا لایه مانند پایگاه داده، فایل و سرویس را با هم می‌سنجد.',
        ['اتصال بین اجزا را بررسی می‌کند.', 'کندتر از تست واحد است.', 'محیط تست باید تا حد امکان واقعی و ایزوله باشد.'],
        String.raw`import 'dart:convert';

void main() {
  var encoded = jsonEncode({'name': 'Ali', 'score': 20});
  var decoded = jsonDecode(encoded) as Map<String, dynamic>;
  print(decoded['name']);
  print(decoded['score']);
}`,
        String.raw`Ali
20`,
        'داده‌های تست را بعد از هر تست پاک کنید تا نتایج تکرارپذیر بمانند.');

    add(701, 'End-to-End Testing', 'تست انتها‌به‌انتها کل جریان کاربر از نقطهٔ ورود تا خروجی واقعی را در محیط نزدیک به تولید بررسی می‌کند.',
        ['کند و شکننده‌تر است اما اطمینان بالایی می‌دهد.', 'سناریوهای حیاتی کاربر را پوشش دهید.', 'وابستگی‌های بیرونی را در محیط کنترل‌شده قرار دهید.'],
        String.raw`// سناریوی مفهومی CLI:
// اجرای برنامه با ورودی کاربر
// بررسی خروجی و کد خروجی
void main() {
  print('سناریوی کامل: دریافت ورودی، پردازش و خروجی درست');
}`,
        String.raw`سناریوی کامل: دریافت ورودی، پردازش و خروجی درست`,
        'تست‌های E2E کند را از تست‌های واحد جدا و در پایپ‌لاین زمان‌بندی کنید.');

    add(702, 'Test Packages', 'پکیج‌های تست ابزارهای نوشتن، اجرا و گزارش تست را فراهم می‌کنند.',
        ['package:test استاندارد دارت است.', 'mockito برای mock و flutter_test برای ویجت‌هاست.', 'coverage ابزار پوشش تست است.'],
        String.raw`// pubspec.yaml
// dev_dependencies:
//   test: ^1.25.0
void main() {
  print('ابزار تست را در dev_dependencies قرار دهید');
}`,
        String.raw`ابزار تست را در dev_dependencies قرار دهید`,
        'فقط پکیج‌های تست لازم را اضافه کنید تا وابستگی‌ها سبک بمانند.');

    add(703, 'package:test', 'پکیج test فریم‌ورک اصلی تست دارت است و test، group، expect، setUp و tearDown را ارائه می‌دهد.',
        ['با import package:test/test.dart استفاده می‌شود.', 'اجرا با dart test انجام می‌شود.', 'گزارش‌های خوانا و پشتیبانی async دارد.'],
        String.raw`import 'package:test/test.dart';

void main() {
  test('رشته شامل متن است', () {
    expect('Dart Course', contains('Dart'));
  });
}`,
        String.raw`All tests passed!`,
        'برای تست‌های async از test با تابع async استفاده کنید.');

    add(704, 'Test Files', 'فایل‌های تست معمولاً در پوشهٔ test قرار می‌گیرند و نام آن‌ها با _test.dart پایان می‌یابد.',
        ['dart test این الگو را به‌صورت خودکار پیدا می‌کند.', 'ساختار test آینه‌ای از lib باشد.', 'تست‌های کمکی را در فایل‌های جدا قرار دهید.'],
        String.raw`// test/calculator_test.dart
// test/utils/string_test.dart
void main() {
  print('نام‌گذاری _test.dart برای کشف خودکار ضروری است');
}`,
        String.raw`نام‌گذاری _test.dart برای کشف خودکار ضروری است`,
        'تست‌ها را کنار ساختار کد سازمان‌دهی کنید تا یافتن آن‌ها ساده باشد.');

    add(705, 'Test Structure', 'ساختار تست شامل import، تابع main، تست‌ها یا گروه‌ها و assertها است.',
        ['هر فایل تست یک main دارد.', 'آماده‌سازی، اجرا و بررسی را جدا کنید.', 'نام تست رفتار مورد انتظار را توصیف کند.'],
        String.raw`import 'package:test/test.dart';

int square(int n) => n * n;

void main() {
  test('مربع عدد مثبت', () {
    expect(square(3), 9);
  });
}`,
        String.raw`All tests passed!`,
        'یک تست را طوری بنویسید که با شکست آن، علت شکست از نامش مشخص باشد.');

    add(706, 'Test Groups', 'گروه‌بندی تست‌ها با group تست‌های مرتبط را کنار هم قرار می‌دهد و setUp و tearDown مشترک را ممکن می‌کند.',
        ['گروه‌ها می‌توانند تودرتو باشند.', 'نام گروه در گزارش نمایش داده می‌شود.', 'می‌توان با --name یا تگ گروه را اجرا کرد.'],
        String.raw`import 'package:test/test.dart';

void main() {
  group('عملیات ریاضی', () {
    test('جمع', () => expect(2 + 3, 5));
    test('ضرب', () => expect(2 * 3, 6));
  });
}`,
        String.raw`All tests passed!`,
        'گروه‌ها را بر اساس رفتار یا کلاس سازمان‌دهی کنید، نه صرفاً پوشه.');

    add(707, 'Test Cases', 'هر تست موردی مستقل با نام، ورودی، اجرا و انتظار مشخص است.',
        ['تست نباید به ترتیب اجرا وابسته باشد.', 'یک رفتار مشخص را بررسی کند.', 'نام تست از دید رفتار نوشته شود.'],
        String.raw`import 'package:test/test.dart';

String normalize(String text) => text.trim().toLowerCase();

void main() {
  test('فاصله‌های اضافه حذف و حروف کوچک می‌شوند', () {
    expect(normalize('  DaRt  '), 'dart');
  });
}`,
        String.raw`All tests passed!`,
        'تست‌های مستقل را حتی در ترتیب تصادفی هم باید بتوان اجرا کرد.');

    add(708, 'Test Assertions', 'assertion در تست با expect مقدار واقعی را با matcher مورد انتظار مقایسه می‌کند و در صورت ناسازگاری تست را شکست می‌دهد.',
        ['expect(actual, matcher) اصلی است.', 'matcherهای متعدد برای نوع، مقدار و استثنا وجود دارد.', 'پیام خطا فایل و خط را نشان می‌دهد.'],
        String.raw`import 'package:test/test.dart';

void main() {
  test('assertionهای پایه', () {
    expect(3 + 4, 7);
    expect('dart', isA<String>());
    expect([1, 2], hasLength(2));
  });
}`,
        String.raw`All tests passed!`,
        'در هر تست فقط جنبه‌های مرتبط با رفتار را assert کنید.');

    add(709, 'Matchers', 'Matcherها قواعد مقایسه در expect هستند و خوانایی تست را بالا می‌برند.',
        ['equals، isTrue، isNull، contains، hasLength و throwsA رایج‌اند.', 'می‌توان matcher سفارشی ساخت.', 'برای لیست‌ها از containsAll و unorderedEquals استفاده کنید.'],
        String.raw`import 'package:test/test.dart';

void main() {
  test('matcherهای پرکاربرد', () {
    expect({'a': 1}, containsPair('a', 1));
    expect([1, 2, 3], containsAll([1, 3]));
    expect(null, isNull);
    expect(() => int.parse('x'), throwsFormatException);
  });
}`,
        String.raw`All tests passed!`,
        'matcher دقیق‌تر پیام شکست بهتری می‌دهد؛ به‌جای مقایسهٔ دستی از آن استفاده کنید.');

    add(710, 'Test Setup', 'آماده‌سازی تست با setUp یا setUpAll انجام می‌شود تا داده و شیءهای مشترک قبل از هر تست ساخته شوند.',
        ['setUp قبل از هر تست در همان گروه اجرا می‌شود.', 'setUpAll یک بار برای گروه اجرا می‌شود.', 'وضعیت مشترک را بین تست‌ها آلوده نکنید.'],
        String.raw`import 'package:test/test.dart';

void main() {
  late List<int> numbers;
  setUp(() {
    numbers = [1, 2, 3];
  });
  test('طول لیست', () => expect(numbers, hasLength(3)));
  test('جمع', () => expect(numbers.reduce((a, b) => a + b), 6));
}`,
        String.raw`All tests passed!`,
        'وضعیت تغییرپذیر را در setUp دوباره بسازید تا تست‌ها مستقل بمانند.');

    add(711, 'Test Teardown', 'پاک‌سازی تست با tearDown یا tearDownAll انجام می‌شود تا فایل، اتصال یا منبع موقت آزاد شود.',
        ['tearDown بعد از هر تست اجرا می‌شود.', 'حتی در صورت شکست تست اجرا می‌شود.', 'منابع باز را ببندید تا نشتی نداشته باشید.'],
        String.raw`import 'package:test/test.dart';

void main() {
  var resource = 'باز';
  setUp(() => resource = 'باز');
  tearDown(() {
    resource = 'بسته';
  });
  test('استفاده از منبع', () {
    expect(resource, 'باز');
  });
}`,
        String.raw`All tests passed!`,
        'پاک‌سازی را در finally یا tearDown تضمین کنید.');

    add(712, 'Asynchronous Tests', 'تست‌های ناهمگام با test و تابع async یا expectLater برای Future و Stream نوشته می‌شوند.',
        ['تست async با تابع async نوشته می‌شود.', 'از await expectLater برای مطابقت async استفاده کنید.', 'برای Stream از emitsInOrder کمک بگیرید.', 'تست نباید بدون await تمام شود.'],
        String.raw`import 'package:test/test.dart';

Future<int> answer() async => 42;

void main() {
  test('Future مقدار درست می‌دهد', () async {
    expect(await answer(), 42);
  });
}`,
        String.raw`All tests passed!`,
        'فراخوانی async را await کنید تا تست زودتر از عمل تمام نشود.');

    add(713, 'Exception Testing', 'بررسی پرتاب استثنا در تست با expect و throwsA، throwsException یا throwsFormatException انجام می‌شود.',
        ['تابع پرتاب‌کننده را به expect بدهید.', 'می‌توان نوع و پیام را بررسی کرد.', 'نباید استثنا را بی‌دلیل در تست بگیرید و نادیده بگیرید.'],
        String.raw`import 'package:test/test.dart';

int parseAge(String value) => int.parse(value);

void main() {
  test('ورودی نامعتبر خطا می‌دهد', () {
    expect(() => parseAge('x'), throwsFormatException);
  });
}`,
        String.raw`All tests passed!`,
        'نوع استثنای درست را بررسی کنید نه فقط هر خطایی را.');

    add(714, 'Mocking', 'Mocking جایگزینی وابستگی واقعی با شیء کنترل‌شده است تا ورودی‌ها و فراخوانی‌ها در تست قابل بررسی باشند.',
        ['برای وابستگی‌های کند یا غیرقطعی مانند شبکه و زمان.', 'تعامل و آرگومان‌ها را بررسی کنید.', 'بیش از حد mock نکنید تا تست شکننده نشود.'],
        String.raw`class Clock {
  DateTime now() => DateTime(2026, 1, 1);
}

class Greeting {
  final Clock clock;
  Greeting(this.clock);
  String message() => clock.now().year.toString();
}

void main() {
  print(Greeting(Clock()).message());
}`,
        String.raw`2026`,
        'وابستگی‌های بیرونی را پشت اینترفیس کوچک قرار دهید تا تست ساده شود.');

    add(715, 'Mockito', 'Mockito پکیجی برای تولید mock و stub در دارت است که با annotation و build_runner یا mocktail جایگزین می‌شود.',
        ['با @GenerateMocks و build_runner کلاس mock می‌سازد.', 'when برای تعیین رفتار و verify برای بررسی فراخوانی است.', 'در dev_dependencies قرار می‌گیرد.'],
        String.raw`// dev_dependencies: mockito, build_runner
// import 'package:mockito/annotations.dart';
// import 'package:mockito/mockito.dart';
// @GenerateMocks([Repository])
// void main() {
//   var mock = MockRepository();
//   when(mock.load()).thenReturn([1, 2]);
// }
void main() {
  print('mock باید رفتار و تعامل قابل پیش‌بینی بدهد');
}`,
        String.raw`mock باید رفتار و تعامل قابل پیش‌بینی بدهد`,
        'تست mock را به جزئیات پیاده‌سازی وابسته نکنید.');

    add(716, 'Test Doubles', 'Test double هر شیء جایگزین در تست است و شامل stub، mock، fake، spy و dummy می‌شود.',
        ['stub پاسخ ثابت می‌دهد.', 'fake پیاده‌سازی سبک واقعی دارد.', 'mock فراخوانی‌ها را ثبت و بررسی می‌کند.'],
        String.raw`abstract class EmailSender {
  Future<void> send(String to, String text);
}

class FakeSender implements EmailSender {
  final sent = <String>[];
  @override
  Future<void> send(String to, String text) async {
    sent.add(to);
  }
}

void main() {
  var sender = FakeSender();
  sender.send('a@example.com', 'سلام');
  print(sender.sent.length);
}`,
        String.raw`1`,
        'ساده‌ترین double که رفتار لازم را فراهم می‌کند انتخاب کنید.');

    add(717, 'Test Coverage', 'پوشش تست درصد کد اجراشده توسط تست‌ها را اندازه می‌گیرد و نشان می‌دهد کدام خطوط آزموده نشده‌اند.',
        ['ابزار coverage گزارش lcov تولید می‌کند.', 'پوشش بالا تضمین کیفیت نیست.', 'خطوط بحرانی و شاخه‌های منطقی را بررسی کنید.'],
        String.raw`int classify(int n) {
  if (n > 0) return 1;
  if (n < 0) return -1;
  return 0;
}

void main() {
  print(classify(5));
}`,
        String.raw`1`,
        'پوشش شاخه‌ها را ببینید، نه فقط درصد کلی.');

    add(718, 'Test Organization', 'سازمان‌دهی تست‌ها شامل ساختار آینه‌ای با کد، گروه‌بندی منطقی، نام‌گذاری روشن و جدا کردن تست‌های سریع از کند است.',
        ['هر فایل تست یک حوزهٔ مشخص را پوشش دهد.', 'کمکی‌های مشترک را در helper قرار دهید.', 'تست‌های کند را با تگ جدا کنید.'],
        String.raw`// test/
//   unit/price_test.dart
//   integration/api_test.dart
//   helpers/fakes.dart
void main() {
  print('ساختار تست را مانند کد اصلی مرتب نگه دارید');
}`,
        String.raw`ساختار تست را مانند کد اصلی مرتب نگه دارید`,
        'تست‌های بسیار بزرگ را به تست‌های کوچک با نام روشن بشکنید.');

    add(719, 'Testing Best Practices', 'بهترین شیوه‌های تست شامل تست رفتار، نام‌گذاری گویا، جداسازی، سرعت، پوشش حالت‌های مرزی و اجرای مداوم در CI است.',
        ['برای هر باگ تست رگرسیون بنویسید.', 'تست‌ها نباید به ترتیب یا زمان وابسته باشند.', 'دادهٔ تست تصادفی را با seed کنترل کنید.'],
        String.raw`String slugify(String text) => text.trim().toLowerCase().replaceAll(' ', '-');

void main() {
  if (slugify('  Dart Course ') != 'dart-course') {
    throw StateError('رفتار slugify نامعتبر است');
  }
  print('بررسی رفتار حیاتی موفق بود');
}`,
        String.raw`بررسی رفتار حیاتی موفق بود`,
        'تست را همراه تغییر کد در همان commit به‌روز نگه دارید.');
})();
