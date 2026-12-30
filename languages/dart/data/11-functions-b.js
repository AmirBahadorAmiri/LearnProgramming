(function () {
    const add = dartGroup('Dart Functions');

    add(331, 'Functions as Objects', 'در دارت تابع یک شیء از نوع Function است و می‌توان آن را در متغیر نگه داشت و پاس داد.',
        ['تابع مقدار اولیهٔ متغیر می‌شود.', 'می‌توان آن را در مجموعه‌ها و نقشه‌ها ذخیره کرد.', 'تابع‌ها متدهایی مانند call دارند.'],
        String.raw`int triple(int x) => x * 3;

void main() {
  var fn = triple;
  print(fn(4));
  print(fn is Function);
}`,
        String.raw`12
true`,
        'توابع درجه‌یک امکان ساخت الگوهای انعطاف‌پذیر را می‌دهند.');

    add(332, 'Function Types', 'نوع تابع نوعی است که امضای ورودی و خروجی تابع را توصیف می‌کند، مانند int Function(String).',
        ['شکل آن ReturnType Function(ArgTypes) است.', 'برای پارامترها و متغیرها قابل استفاده است.', 'می‌توان از typedef برای نام‌گذاری استفاده کرد.'],
        String.raw`void main() {
  int Function(int) square = (x) => x * x;
  print(square(5));
}`,
        String.raw`25`,
        'نوع تابع را در APIها صریح بنویسید تا قرارداد روشن باشد.');

    add(333, 'Function Parameters as Functions', 'می‌توان یک تابع را به‌عنوان پارامتر به تابع دیگر پاس داد تا رفتار قابل تغییر باشد.',
        ['پارامتر از نوع Function تعریف می‌شود.', 'فیلترها و تبدیل‌ها نمونه‌ای از آن هستند.', 'می‌توان مقدار پیش‌فرض تابع داد.'],
        String.raw`List<int> filter(List<int> items, bool Function(int) test) {
  return items.where(test).toList();
}

void main() {
  print(filter([1, 2, 3, 4], (n) => n.isEven));
}`,
        String.raw`[2, 4]`,
        'نام پارامتر تابع را معنادار انتخاب کنید.');

    add(334, 'Function Return Functions', 'تابعی می‌تواند تابع دیگری را برگرداند و این پایهٔ ساخت closure و کارخانهٔ توابع است.',
        ['نوع بازگشتی تابع می‌تواند Function باشد.', 'تابع درونی می‌تواند به متغیرهای بیرونی دسترسی داشته باشد.', 'برای تولید تابع با تنظیمات مشخص مفید است.'],
        String.raw`int Function(int) multiplier(int factor) {
  return (value) => value * factor;
}

void main() {
  var triple = multiplier(3);
  print(triple(7));
}`,
        String.raw`21`,
        'تابع برگشتی باید نوع سازگار داشته باشد.');

    add(335, 'Closures', 'بستار تابعی است که متغیرهای دامنهٔ بیرونی خود را حتی پس از پایان اجرای آن دامنه به خاطر می‌سپارد.',
        ['تابع درونی به متغیر بیرونی دسترسی دارد.', 'مقدار متغیر را در زمان فراخوانی می‌بیند.', 'برای وضعیت خصوصی و کارخانه‌ها کاربرد دارد.'],
        String.raw`Function counter() {
  int count = 0;
  return () {
    count++;
    return count;
  };
}

void main() {
  var next = counter();
  print(next());
  print(next());
}`,
        String.raw`1
2`,
        'هر فراخوانی counter یک بستار مستقل با وضعیت جدا می‌سازد.');

    add(336, 'Lexical Scope', 'دامنهٔ لغوی یعنی تابع به متغیرهایی دسترسی دارد که در جایگاه تعریف آن در کد قابل مشاهده‌اند.',
        ['دامنه بر اساس محل نوشتن کد تعیین می‌شود نه محل فراخوانی.', 'توابع درونی به متغیرهای بیرونی دسترسی دارند.', 'متغیرهای هم‌نام می‌توانند بیرونی را سایه بیندازند.'],
        String.raw`int x = 1;

void main() {
  int x = 2;
  void show() {
    print(x);
  }
  show();
}`,
        String.raw`2`,
        'سایه‌انداختن متغیرها را کم کنید تا دامنه واضح بماند.');

    add(337, 'Local Functions', 'تابع محلی تابعی است که درون تابع دیگر تعریف می‌شود و فقط در همان محدوده در دسترس است.',
        ['به متغیرهای تابع بیرونی دسترسی دارد.', 'برای منطق تکراری درون یک تابع مفید است.', 'کد را از دید بیرونی پنهان می‌کند.'],
        String.raw`void main() {
  int doubleValue(int x) => x * 2;
  print(doubleValue(4));
}`,
        String.raw`8`,
        'اگر تابع محلی بزرگ شد آن را به سطح بالا یا کلاس منتقل کنید.');

    add(338, 'Top-Level Functions', 'تابع سطح بالا تابعی است که بیرون از کلاس و تابع دیگری تعریف می‌شود و در کتابخانه قابل استفاده است.',
        ['در کتابخانه‌های utility رایج است.', 'می‌توان آن را private با _ کرد.', 'از کل فایل قابل دسترسی است.'],
        String.raw`String capitalize(String text) {
  if (text.isEmpty) return text;
  return text.substring(0, 1).toUpperCase() + text.substring(1);
}

void main() {
  print(capitalize('dart'));
}`,
        String.raw`Dart`,
        'توابع سطح بالا را در کنار نوع دادهٔ مرتبط در فایل نگه دارید.');

    add(339, 'Instance Methods', 'متد نمونه تابعی است که درون کلاس تعریف می‌شود و روی یک نمونهٔ مشخص فراخوانی می‌گردد.',
        ['به فیلدها و متدهای نمونه دسترسی دارد.', 'از طریق this قابل ارجاع است.', 'برای رفتار وابسته به شیء مناسب است.'],
        String.raw`class Dog {
  String name;
  Dog(this.name);

  void bark() {
    print('$name می‌گوید ووف');
  }
}

void main() {
  Dog('رکس').bark();
}`,
        String.raw`رکس می‌گوید ووف`,
        'متدهای نمونه را کوچک و متمرکز بر یک رفتار نگه دارید.');

    add(340, 'Static Methods', 'متد استاتیک به کلاس تعلق دارد نه به نمونه و با نام کلاس فراخوانی می‌شود.',
        ['با static تعریف می‌شود.', 'به اعضای نمونه دسترسی مستقیم ندارد.', 'برای توابع کمکی یا کارخانه‌ها مناسب است.'],
        String.raw`class MathUtil {
  static int square(int x) => x * x;
}

void main() {
  print(MathUtil.square(6));
}`,
        String.raw`36`,
        'متد استاتیک نمی‌تواند از this استفاده کند.');

    add(341, 'Function Scope', 'دامنهٔ تابع محدوده‌ای است که پارامترها و متغیرهای محلی در آن قابل دسترسی‌اند.',
        ['پارامترها فقط در بدنهٔ تابع قابل استفاده‌اند.', 'متغیر محلی با بازگشت تابع از بین می‌رود.', 'توابع تودرتو دامنه‌های تودرتو می‌سازند.'],
        String.raw`void show(int value) {
  int local = value + 1;
  print(local);
}

void main() {
  show(5);
}`,
        String.raw`6`,
        'متغیرها را در نزدیک‌ترین دامنهٔ ممکن تعریف کنید.');

    add(342, 'Function Tear-Offs', 'tear-off یعنی ارجاع به یک تابع بدون فراخوانی آن با نوشتن نام تابع، چه در سطح بالا چه متد.',
        ['نام تابع به‌عنوان مقدار Function داده می‌شود.', 'برای callbackها کوتاه‌تر از (x) => fn(x) است.', 'متد نمونه نیز tear-off دارد.'],
        String.raw`void printItem(int x) => print(x);

void main() {
  var list = [1, 2];
  list.forEach(printItem);
  void Function(int) fn = printItem;
  fn(3);
}`,
        String.raw`1
2
3`,
        'برای callbackهای آماده از tear-off استفاده کنید تا لامبدای اضافه ننویسید.');

    add(343, 'Recursion', 'بازگشت یا recursion یعنی تابع خودش را برای حل مسئله‌ای کوچک‌تر فراخوانی کند.',
        ['باید شرط پایان داشته باشد.', 'هر فراخوانی باید مسئله را به حالت کوچک‌تر برساند.', 'برای ساختارهای درختی و تقسیم مسئله مناسب است.'],
        String.raw`int factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

void main() {
  print(factorial(5));
}`,
        String.raw`120`,
        'از بازگشت بی‌پایان با شرط پایان جلوگیری کنید.');

    add(344, 'Recursive Functions', 'تابع بازگشتی تابعی است که درون بدنهٔ خودش با ورودی کوچک‌تر فراخوانی می‌شود.',
        ['پایهٔ بازگشت را همیشه اول بررسی کنید.', 'برای پیمایش درخت و فیبوناچی کاربرد دارد.', 'در مسائل بزرگ می‌تواند پرهزینه باشد.'],
        String.raw`int sumTo(int n) {
  if (n == 0) return 0;
  return n + sumTo(n - 1);
}

void main() {
  print(sumTo(4));
}`,
        String.raw`10`,
        'برای ورودی‌های بزرگ نسخهٔ iterative را در نظر بگیرید.');

    add(345, 'Generic Functions', 'تابع ژنریک با پارامتر نوع <T> نوشته می‌شود و روی انواع مختلف بدون تکرار کد کار می‌کند.',
        ['نوع T در امضای تابع استفاده می‌شود.', 'دارت اغلب نوع را از آرگومان‌ها استنتاج می‌کند.', 'برای توابع کمکی مجموعه‌ها مفید است.'],
        String.raw`T firstOf<T>(List<T> items) {
  return items.first;
}

void main() {
  print(firstOf([1, 2]));
  print(firstOf(['a', 'b']));
}`,
        String.raw`1
a`,
        'نام پارامترهای نوع را کوتاه و معنادار مانند T یا K,V انتخاب کنید.');

    add(346, 'Async Functions', 'تابع async کار ناهمگام انجام می‌دهد و همیشه Future برمی‌گرداند.',
        ['با کلمهٔ کلیدی async مشخص می‌شود.', 'می‌توان در آن از await استفاده کرد.', 'نوع بازگشتی Future<T> است.'],
        String.raw`Future<String> loadData() async {
  await Future.delayed(Duration(milliseconds: 10));
  return 'loaded';
}

void main() async {
  print(await loadData());
}`,
        String.raw`loaded`,
        'برای مدیریت خطا در async از try/catch استفاده کنید.');

    add(347, 'Generator Functions', 'تابع مولد دنباله‌ای از مقادیر را به‌صورت تنبل تولید می‌کند و با yield مقدار می‌دهد.',
        ['مولد همگام با sync* و ناهمگام با async* است.', 'خروجی آن Iterable یا Stream است.', 'مولد تا زمان پیمایش اجرا نمی‌شود.'],
        String.raw`Iterable<int> range(int n) sync* {
  for (int i = 0; i < n; i++) yield i;
}

void main() {
  print(range(3).toList());
}`,
        String.raw`[0, 1, 2]`,
        'مولدها برای دنباله‌های بزرگ و بی‌نهایت مناسب‌اند.');

    add(348, 'Sync Generators', 'مولد همگام تابعی با sync* است که Iterable برمی‌گرداند و مقادیر را با yield تولید می‌کند.',
        ['خروجی آن همگام و قابل پیمایش است.', 'می‌تواند با yield* مولد دیگری را واگذار کند.', 'تنبل ارزیابی می‌شود.'],
        String.raw`Iterable<String> letters() sync* {
  yield 'a';
  yield 'b';
}

void main() {
  print(letters().toList());
}`,
        String.raw`[a, b]`,
        'از sync* برای پردازش دنباله‌ها به‌صورت تنبل استفاده کنید.');

    add(349, 'Async Generators', 'مولد ناهمگام با async* تابعی است که Stream برمی‌گرداند و مقادیر را با انتظار تولید می‌کند.',
        ['می‌توانید در آن await کنید.', 'مقادیر با yield ارسال می‌شوند.', 'مصرف‌کننده با await for آن را می‌خواند.'],
        String.raw`Stream<int> numbers() async* {
  for (int i = 1; i <= 3; i++) {
    await Future.delayed(Duration(milliseconds: 5));
    yield i;
  }
}

void main() async {
  await for (var n in numbers()) {
    print(n);
  }
}`,
        String.raw`1
2
3`,
        'مولد ناهمگام پایهٔ پردازش جریان داده در دارت است.');

    add(350, 'Function Documentation', 'مستندسازی تابع با کامنت‌های /// و ابزار dart doc انجام می‌شود تا API قابل فهم باشد.',
        ['پارامترها، خروجی و استثناها را توضیح دهید.', 'می‌توانید از [name] برای ارجاع استفاده کنید.', 'dart doc مستندات HTML تولید می‌کند.'],
        String.raw`/// مجموع دو عدد را برمی‌گرداند.
///
/// [a] و [b] باید عدد صحیح باشند.
int add(int a, int b) => a + b;

void main() {
  print(add(2, 3));
}`,
        String.raw`5`,
        'برای APIهای عمومی توضیح کاربرد و محدودیت‌ها را بنویسید.');
})();
