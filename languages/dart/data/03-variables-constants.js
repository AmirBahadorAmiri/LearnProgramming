(function () {
    const add = dartGroup('Dart Variables and Constants');

    add(51, 'Dart Variables', 'متغیر نامی برای نگهداری مقدار در حافظه است که در دارت نوع آن می‌تواند صریح یا استنتاج‌شده باشد.',
        ['متغیرها با var، نوع صریح یا final تعریف می‌شوند.', 'مقدار متغیر می‌تواند در طول اجرا تغییر کند.', 'نام متغیر باید معنادار و طبق قرارداد باشد.'],
        String.raw`void main() {
  var count = 1;
  count = count + 1;
  print(count);
}`,
        String.raw`2`,
        'نام متغیر را بر اساس نقش آن انتخاب کنید.');

    add(52, 'Variable Declaration', 'اعلان متغیر یعنی معرفی نام و نوع آن بدون لزوماً دادن مقدار اولیه.',
        ['اعلان با var، final، const یا نام نوع انجام می‌شود.', 'متغیر nullable نیازی به مقدار اولیه ندارد.', 'در سطح محلی متغیر غیرnullable باید مقدار بگیرد.'],
        String.raw`void main() {
  int number;
  String? note;
  number = 10;
  note = 'ready';
  print('$number $note');
}`,
        String.raw`10 ready`,
        'اگر مقدار اولیه ندارید، نوع nullable یا late را در نظر بگیرید.');

    add(53, 'Variable Initialization', 'مقداردهی اولیه یعنی اختصاص اولین مقدار به متغیر در زمان اعلان یا پیش از استفاده.',
        ['متغیر محلی غیرnullable باید قبل از خواندن مقدار بگیرد.', 'ثابت‌ها باید همان‌جا مقداردهی شوند.', 'استفاده از متغیر مقدارنگرفته خطای کامپایل است.'],
        String.raw`void main() {
  String city = 'Tehran';
  int population = 9000000;
  print('$city: $population');
}`,
        String.raw`Tehran: 9000000`,
        'مقداردهی را تا حد امکان نزدیک به اعلان انجام دهید.');

    add(54, 'Variable Types', 'هر متغیر در دارت نوع مشخصی دارد که مجموعهٔ مقادیر مجاز و عملیات قابل انجام را تعیین می‌کند.',
        ['انواع پایه شامل int، double، String، bool و List است.', 'نوع می‌تواند صریح یا استنتاج‌شده باشد.', 'نوع‌ها در دارت از سلسله‌مراتب Object ارث می‌برند.'],
        String.raw`void main() {
  int age = 25;
  double score = 18.5;
  String name = 'Ali';
  bool active = true;
  print('$age $score $name $active');
}`,
        String.raw`25 18.5 Ali true`,
        'نوع مناسب را انتخاب کنید تا کد خوانا و ایمن بماند.');

    add(55, 'Type Inference', 'دارت نوع متغیر را از مقدار اولیه استنتاج می‌کند و دیگر نمی‌توان مقدار ناسازگار به آن داد.',
        ['با var و مقدار اولیه، نوع ثابت می‌شود.', 'final نیز نوع را از مقدار استنتاج می‌کند.', 'نوع استنتاج‌شده تغییرپذیر است اما نوع آن عوض نمی‌شود.'],
        String.raw`void main() {
  var title = 'Dart';
  // title = 10; // خطای نوع
  print(title);
}`,
        String.raw`Dart`,
        'استنتاج نوع کد را کوتاه‌تر می‌کند اما نوع را ایستا نگه می‌دارد.');

    add(56, 'Explicit Type Declaration', 'اعلان صریح نوع یعنی نوشتن نام نوع قبل از نام متغیر برای روشن کردن قرارداد.',
        ['شکل آن Type name = value است.', 'برای پارامترهای API و کد عمومی مفید است.', 'مانع اشتباه در نوع می‌شود.'],
        String.raw`void main() {
  int count = 3;
  String label = 'items';
  double ratio = 0.5;
  print('$count $label $ratio');
}`,
        String.raw`3 items 0.5`,
        'در کد عمومی و APIها نوع صریح خوانایی را بیشتر می‌کند.');

    add(57, 'var Keyword', 'کلمه کلیدی var نوع متغیر را از مقدار اولیه استنتاج می‌کند و نوع آن را ثابت نگه می‌دارد.',
        ['var به معنی هر نوع است نه پویا.', 'بدون مقدار اولیه، var معادل dynamic عمل می‌کند.', 'تغییر نوع بعد از اعلان مجاز نیست.'],
        String.raw`void main() {
  var name = 'Dart';
  var version = 3;
  print('$name $version');
}`,
        String.raw`Dart 3`,
        'برای جلوگیری از dynamic ناخواسته، var را با مقدار اولیه بنویسید.');

    add(58, 'dynamic Keyword', 'نوع dynamic بررسی نوع را به زمان اجرا منتقل می‌کند و می‌تواند هر نوعی را نگه دارد.',
        ['dynamic انعطاف می‌دهد اما ایمنی نوع را کم می‌کند.', 'خطای متد در dynamic در زمان اجرا رخ می‌دهد.', 'در کد روزمره کم استفاده کنید.'],
        String.raw`void main() {
  dynamic value = 'hello';
  print(value.length);
  value = 42;
  print(value);
}`,
        String.raw`5
42`,
        'فقط در تعامل با داده‌های ناشناخته یا کد قدیمی از dynamic استفاده کنید.');

    add(59, 'Object Type', 'نوع Object بالاترین نوع غیرnullable در دارت است و هر مقداری به جز null را می‌پذیرد.',
        ['String و int و List همه زیرنوع Object هستند.', 'برای ذخیرهٔ مقدار عمومی مناسب است.', 'برای null نیاز به Object? دارید.'],
        String.raw`void main() {
  Object item = 'text';
  print(item);
  item = 123;
  print(item);
}`,
        String.raw`text
123`,
        'Object امن‌تر از dynamic است چون فقط متدهای پایه را نشان می‌دهد.');

    add(60, 'final Keyword', 'final متغیری می‌سازد که پس از مقداردهی اولیه نمی‌توان آن را دوباره مقداردهی کرد.',
        ['مقدار final در زمان اجرا تعیین می‌شود.', 'می‌توان آن را با مقدار وابسته به runtime مقدار داد.', 'برای اشیای تغییرپذیر، خود شیء هنوز mutable است.'],
        String.raw`void main() {
  final DateTime started = DateTime.now();
  print(started.year);
}`,
        String.raw`2026`,
        'برای متغیرهایی که فقط یک بار مقدار می‌گیرند final مناسب است.');

    add(61, 'const Keyword', 'const ثابت زمان کامپایل می‌سازد و مقدار آن باید در زمان کامپایل معلوم باشد.',
        ['مقدار const باید constant expression باشد.', 'برای ساخت اشیای ثابت هم به کار می‌رود.', 'const قابل استفاده در annotation و switch است.'],
        String.raw`void main() {
  const double pi = 3.14159;
  const int maxItems = 10;
  print(pi * 2);
  print(maxItems);
}`,
        String.raw`6.28318
10`,
        'برای مقادیر واقعاً ثابت و معلوم در کامپایل از const استفاده کنید.');

    add(62, 'final vs const', 'هر دو تغییرناپذیرند اما final در زمان اجرا و const در زمان کامپایل مقدار می‌گیرد.',
        ['const باید مقدار ثابت قابل محاسبه در کامپایل داشته باشد.', 'final می‌تواند نتیجهٔ یک تابع یا DateTime.now باشد.', 'در داخل کلاس، final فیلد نمونه و static const ثابت کلاس است.'],
        String.raw`void main() {
  final now = DateTime.now();
  const limit = 5;
  print(now.year >= 2024);
  print(limit);
}`,
        String.raw`true
5`,
        'اگر مقدار در کامپایل معلوم نیست ناچاراً از final استفاده کنید.');

    add(63, 'Constant Expressions', 'عبارت ثابت عبارتی است که مقدارش در زمان کامپایل قابل محاسبه باشد.',
        ['عملگرهای حسابی روی ثابت‌ها عبارت ثابت می‌سازند.', 'سازندهٔ const فقط با آرگومان‌های ثابت کار می‌کند.', 'عبارت ثابت می‌تواند در const و annotation استفاده شود.'],
        String.raw`const int base = 10;
const int doubled = base * 2;

void main() {
  print(doubled);
}`,
        String.raw`20`,
        'عبارات ثابت در زمان کامپایل بهینه می‌شوند.');

    add(64, 'Compile-Time Constants', 'ثابت زمان کامپایل مقداری است که کامپایلر پیش از اجرا آن را می‌داند و می‌تواند در کد ثابت جاسازی کند.',
        ['با const تعریف می‌شود.', 'نمی‌تواند به دادهٔ ورودی وابسته باشد.', 'در switch case و default parameter کاربرد دارد.'],
        String.raw`class Config {
  static const String appName = 'DartCourse';
  static const int timeout = 30;
}

void main() {
  print(Config.appName);
  print(Config.timeout);
}`,
        String.raw`DartCourse
30`,
        'ثابت‌های پیکربندی را در یک کلاس متمرکز نگه دارید.');

    add(65, 'Runtime Constants', 'ثابت زمان اجرا مقداری است که فقط هنگام اجرای برنامه محاسبه یا تعیین می‌شود.',
        ['با final تعریف می‌شود.', 'می‌تواند حاصل تابع، ورودی یا ساعت باشد.', 'پس از اختصاص مقدار تغییر نمی‌کند.'],
        String.raw`void main() {
  final timestamp = DateTime.now().millisecondsSinceEpoch;
  print(timestamp > 0);
}`,
        String.raw`true`,
        'برای مقادیر وابسته به محیط اجرا از final استفاده کنید.');

    add(66, 'late Keyword', 'کلمه late اجازه می‌دهد متغیر غیرnullable را بدون مقدار اولیه اعلام کنید و مقداردهی را به بعد موکول کنید.',
        ['late برای فیلدهای مقدارگرفته در سازنده یا مقدار lazy مفید است.', 'استفاده پیش از مقداردهی خطای runtime می‌دهد.', 'می‌توان late final برای مقداردهی یک‌باره به کار برد.'],
        String.raw`late String description;

void main() {
  description = 'Initialized later';
  print(description);
}`,
        String.raw`Initialized later`,
        'از late فقط زمانی استفاده کنید که مقداردهی قطعی و قابل تضمین است.');

    add(67, 'Late Variables', 'متغیر late در زمان اعلام مقدار ندارد و اولین دسترسی به آن مقدار را از یک عبارت محاسبه می‌کند.',
        ['late می‌تواند lazy initialization انجام دهد.', 'نوع غیرnullable را بدون null نگه می‌دارد.', 'در صورت دسترسی قبل از مقداردهی خطا رخ می‌دهد.'],
        String.raw`late int expensiveValue = compute();

int compute() => 21 * 2;

void main() {
  print(expensiveValue);
}`,
        String.raw`42`,
        'lazy بودن late می‌تواند هزینهٔ مقداردهی را به تعویق بیندازد.');

    add(68, 'Late Initialization', 'مقداردهی دیرهنگام به معنی تعیین مقدار متغیر late در زمان اجرا و پیش از اولین استفاده است.',
        ['معمولاً در initState یا سازنده انجام می‌شود.', 'می‌توانید مقدار را از ورودی یا پایگاه داده بگیرید.', 'بررسی مقداردهی‌نشدن در زمان اجرا انجام می‌شود.'],
        String.raw`class User {
  late final String id;
}

void main() {
  var user = User();
  user.id = 'u-1';
  print(user.id);
}`,
        String.raw`u-1`,
        'مقداردهی late را در مسیر سازنده یا مقداردهی اولیه تضمین کنید.');

    add(69, 'Variable Scope', 'دامنهٔ متغیر بخشی از برنامه است که متغیر در آن قابل دسترسی است.',
        ['متغیر محلی در بلوک یا تابع خود قابل دسترسی است.', 'متغیر سطح بالا در کل کتابخانه در دسترس است.', 'متغیرهای تودرتو می‌توانند نام‌های بیرونی را پنهان کنند.'],
        String.raw`int globalCount = 5;

void main() {
  int localCount = 2;
  print(globalCount + localCount);
}`,
        String.raw`7`,
        'دامنهٔ متغیرها را تا حد ممکن کوچک نگه دارید.');

    add(70, 'Local Variables', 'متغیر محلی درون تابع یا بلوک تعریف می‌شود و فقط در همان محدوده قابل استفاده است.',
        ['پس از خروج از تابع از بین می‌رود.', 'می‌تواند در هر فراخوانی مقدار جدا داشته باشد.', 'نام آن نباید با پارامترها تعارض داشته باشد.'],
        String.raw`void greet() {
  String message = 'Hello local';
  print(message);
}

void main() {
  greet();
  greet();
}`,
        String.raw`Hello local
Hello local`,
        'برای هر فراخوانی متغیر محلی دوباره ایجاد می‌شود.');

    add(71, 'Top-Level Variables', 'متغیر سطح بالا بیرون از هر کلاس و تابع تعریف می‌شود و در سراسر کتابخانه قابل دسترسی است.',
        ['می‌تواند final یا const باشد.', 'اگر const باشد در کامپایل ثابت می‌شود.', 'برای وضعیت سراسری کم استفاده کنید.'],
        String.raw`const String appTitle = 'Learn Dart';
int launchCount = 0;

void main() {
  launchCount++;
  print('$appTitle: $launchCount');
}`,
        String.raw`Learn Dart: 1`,
        'وضعیت سراسری را کوچک و قابل‌کنترل نگه دارید.');

    add(72, 'Static Variables', 'متغیر استاتیک متعلق به کلاس است نه به نمونه و بین همهٔ نمونه‌ها مشترک است.',
        ['با static تعریف می‌شود.', 'از طریق نام کلاس دسترسی می‌یابد.', 'برای شمارنده یا ثابت‌های کلاس مفید است.'],
        String.raw`class Counter {
  static int count = 0;

  static void increment() {
    count++;
  }
}

void main() {
  Counter.increment();
  Counter.increment();
  print(Counter.count);
}`,
        String.raw`2`,
        'متغیر استاتیک را با ClassName.name بخوانید.');

    add(73, 'Variable Naming', 'نام‌گذاری متغیرها باید معنادار، کوتاه و مطابق lowerCamelCase باشد.',
        ['از نام‌هایی مانند numberOfUsers استفاده کنید.', 'نام‌های یک‌حرفی فقط در حلقه‌های کوتاه مناسب‌اند.', 'از کلمات رزروشده و اختصارات مبهم پرهیز کنید.'],
        String.raw`void main() {
  final int maxRetryCount = 3;
  bool isConnected = false;
  print('$maxRetryCount $isConnected');
}`,
        String.raw`3 false`,
        'نام خوب نیاز به کامنت توضیحی را کم می‌کند.');

    add(74, 'Default Values', 'متغیرهای nullable در صورت مقداردهی نشدن مقدار null دارند و متغیرهای غیرnullable باید مقدار بگیرند.',
        ['پارامترهای اختیاری می‌توانند مقدار پیش‌فرض داشته باشند.', 'فیلدهای nullable به‌صورت پیش‌فرض null هستند.', 'برای مقدار پیش‌فرض دلخواه از ?? استفاده کنید.'],
        String.raw`String? nickname;

String greet(String name, [String title = 'دوست']) {
  return '$title $name';
}

void main() {
  print(nickname ?? 'بدون لقب');
  print(greet('Ali'));
}`,
        String.raw`بدون لقب
دوست Ali`,
        'مقادیر پیش‌فرض باید از نوع معتبر و ثابت باشند.');

    add(75, 'Variable Assignment', 'اختصاص مقدار با عملگر = انجام می‌شود و می‌تواند با عملگرهای مرکب مانند += ترکیب شود.',
        ['متغیر final و const پس از مقداردهی قابل تغییر نیست.', 'عملگر += مقدار را جمع و جایگزین می‌کند.', 'زنجیرهٔ تخصیص مقدار را به متغیرهای متعدد می‌دهد.'],
        String.raw`void main() {
  int score = 10;
  score += 5;
  score *= 2;
  print(score);
}`,
        String.raw`30`,
        'برای متغیرهای تغییرناپذیر از final استفاده کنید تا تخصیص تصادفی رخ ندهد.');

    add(76, 'Multiple Variable Declarations', 'می‌توان چند متغیر هم‌نوع را در یک خط با کاما اعلان کرد یا با الگوهای دارت ۳ آن‌ها را تجزیه نمود.',
        ['شکل ساده: int a = 1, b = 2;', 'با record destructuring می‌توان مقادیر را هم‌زمان گرفت.', 'خوانایی را بر فشرده‌سازی مقدم بدارید.'],
        String.raw`void main() {
  int x = 1, y = 2;
  var (first, second) = (10, 20);
  print(x + y);
  print(first + second);
}`,
        String.raw`3
30`,
        'در تیم‌ها معمولاً یک اعلان برای هر متغیر خواناتر است.');
})();
