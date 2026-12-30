(function () {
    const add = dartGroup('Dart Object-Oriented Programming');

    add(380, 'this Keyword', 'کلمهٔ this به نمونهٔ فعلی کلاس اشاره می‌کند و برای رفع ابهام نام فیلد و پارامتر یا ارجاع به متدهای نمونه به کار می‌رود.',
        ['در سازنده this.name فیلد را از پارامتر متمایز می‌کند.', 'در متدها برای دسترسی به اعضای نمونه استفاده می‌شود.', 'در متد استاتیک معنا ندارد.'],
        String.raw`class User {
  String name;
  User(String name) : this.name = name.substring(0, 1).toUpperCase() + name.substring(1);

  void rename(String name) {
    this.name = name;
  }
}

void main() {
  var u = User('ali');
  u.rename('sara');
  print(u.name);
}`,
        String.raw`sara`,
        'برای جلوگیری از سایه‌انداختن، از this فقط در صورت نیاز استفاده کنید.');

    add(381, 'super Keyword', 'کلمهٔ super به کلاس پایه یا والد اشاره می‌کند و برای فراخوانی سازنده یا متد والد به کار می‌رود.',
        ['super(...) سازندهٔ والد را صدا می‌زند.', 'super.method() متد والد را اجرا می‌کند.', 'در سازنده باید قبل از دسترسی به this استفاده شود.'],
        String.raw`class Animal {
  String name;
  Animal(this.name);
  String describe() => 'حیوان: $name';
}

class Dog extends Animal {
  Dog(super.name);
  @override
  String describe() => super.describe() + ' (سگ)';
}

void main() {
  print(Dog('Rex').describe());
}`,
        String.raw`حیوان: Rex (سگ)`,
        'از super برای توسعهٔ رفتار والد بدون تکرار کد استفاده کنید.');

    add(382, 'Encapsulation', 'کپسوله‌سازی یعنی پنهان کردن جزئیات داخلی و ارائهٔ رابط کنترل‌شده برای دسترسی به داده‌ها.',
        ['فیلدهای خصوصی با _ مشخص می‌شوند.', 'دسترسی از طریق getter و متد انجام می‌شود.', 'تغییرات داخلی بدون شکستن API ممکن می‌شود.'],
        String.raw`class BankAccount {
  double _balance = 0;

  void deposit(double amount) {
    if (amount > 0) _balance += amount;
  }

  double get balance => _balance;
}

void main() {
  var account = BankAccount();
  account.deposit(50);
  print(account.balance);
}`,
        String.raw`50.0`,
        'فیلدهای داخلی را private و دسترسی را از طریق متد کنترل کنید.');

    add(383, 'Library Privacy', 'در دارت privateness در سطح کتابخانه است؛ شناسه‌های شروع‌شده با _ فقط در همان فایل کتابخانه قابل دسترسی‌اند.',
        ['کتابخانه معمولاً همان فایل dart است.', 'با part می‌توان چند فایل را یک کتابخانه کرد.', '_ فقط از فایل‌های همان کتابخانه در دسترس است.'],
        String.raw`class Secret {
  String _token = 'abc';
  String get masked => '***';
}

void main() {
  var s = Secret();
  print(s.masked);
  print(s._token);
}`,
        String.raw`***
abc`,
        'کد بالا در یک فایل است؛ از فایل دیگر _token قابل دسترسی نیست.');

    add(384, 'Private Members', 'اعضای خصوصی اعضایی هستند که نامشان با _ شروع می‌شود و فقط در همان کتابخانه قابل استفاده‌اند.',
        ['فیلد _name، متد _validate و سازندهٔ _internal خصوصی هستند.', 'ابزار analyzer دسترسی بیرونی را خطا می‌دهد.', 'برای API عمومی فقط اعضای بدون _ را نمایش دهید.'],
        String.raw`class ApiClient {
  String _token = 'secret';

  String get tokenLength => _token.length.toString();
}

void main() {
  print(ApiClient().tokenLength);
}`,
        String.raw`6`,
        'جزئیات پیاده‌سازی را با _ پنهان نگه دارید.');

    add(385, 'Public Members', 'اعضای عمومی اعضایی هستند که نامشان با _ شروع نمی‌شود و از خارج کتابخانه قابل دسترسی‌اند.',
        ['API عمومی کلاس را شکل می‌دهند.', 'باید پایدار و مستند باشند.', 'نام‌گذاری معنادار آن‌ها مهم است.'],
        String.raw`class Counter {
  int value = 0;
  void increment() => value++;
}

void main() {
  var c = Counter();
  c.increment();
  print(c.value);
}`,
        String.raw`1`,
        'سطح عمومی کلاس را تا حد امکان کوچک نگه دارید.');

    add(386, 'Inheritance', 'وراثت مکانیزمی است که کلاس فرزند ویژگی‌ها و رفتارهای کلاس والد را به ارث می‌برد.',
        ['کلاس فرزند می‌تواند رفتار والد را گسترش دهد.', 'دارت فقط وراثت تک‌کلاسی دارد.', 'والد با extends مشخص می‌شود.'],
        String.raw`class Vehicle {
  void move() => print('حرکت می‌کند');
}

class Car extends Vehicle {
  void honk() => print('بوق می‌زند');
}

void main() {
  Car().move();
  Car().honk();
}`,
        String.raw`حرکت می‌کند
بوق می‌زند`,
        'برای رابطهٔ «هست-یک» از وراثت استفاده کنید.');

    add(387, 'Single Inheritance', 'دارت وراثت تک‌کلاسی دارد؛ هر کلاس فقط از یک کلاس مستقیم ارث می‌برد اما می‌تواند چند interface یا mixin پیاده کند.',
        ['با superclassهای زنجیره‌ای می‌توان سلسله‌مراتب ساخت.', 'برای رفتارهای مشترک از mixin استفاده کنید.', 'ترکیب چند کلاس مستقیم خطای کامپایل است.'],
        String.raw`class A {
  String hi() => 'A';
}

class B extends A {}

void main() {
  print(B().hi());
}`,
        String.raw`A`,
        'اگر نیاز به چند نقش دارید، از mixin یا interface استفاده کنید.');

    add(388, 'extends Keyword', 'کلمهٔ کلیدی extends نشان می‌دهد که یک کلاس از کلاس دیگر ارث می‌برد.',
        ['نحو: class Child extends Parent', 'والد باید دسترس‌پذیر باشد.', 'فرزند می‌تواند متدهای والد را override کند.'],
        String.raw`class Person {
  final String name;
  Person(this.name);
}

class Employee extends Person {
  Employee(super.name);
}

void main() {
  print(Employee('Ali').name);
}`,
        String.raw`Ali`,
        'extends برای رابطهٔ ارث‌بری واقعی به کار می‌رود نه فقط برای اشتراک کد.');

    add(389, 'Method Overriding', 'بازنویسی متد یعنی کلاس فرزند متد والد را با پیاده‌سازی جدید جایگزین کند.',
        ['امضا باید سازگار باشد.', 'می‌توان با super نسخهٔ والد را هم صدا زد.', 'با @override مشخص می‌شود.'],
        String.raw`class Animal {
  String sound() => '...';
}

class Cat extends Animal {
  @override
  String sound() => 'میو';
}

void main() {
  print(Cat().sound());
}`,
        String.raw`میو`,
        'همیشه قرارداد والد را در بازنویسی حفظ کنید.');

    add(390, '@override Annotation', 'حاشیه‌نویسی @override به analyzer اعلام می‌کند که این متد متد والد یا interface را بازنویسی می‌کند.',
        ['خطای تایپی در نام متد را زودتر مشخص می‌کند.', 'باعث تغییر رفتار زمان اجرا نمی‌شود.', 'خوانایی را بالا می‌برد.'],
        String.raw`class BaseShape {
  String name() => 'shape';
}

class Circle extends BaseShape {
  @override
  String name() => 'circle';
}

void main() {
  print(Circle().name());
}`,
        String.raw`circle`,
        'در همهٔ متدهای override از @override استفاده کنید.');

    add(391, 'Abstract Classes', 'کلاس انتزاعی کلاسی است که نمی‌توان از آن نمونه گرفت و برای تعریف قرارداد مشترک بین زیرکلاس‌ها استفاده می‌شود.',
        ['با abstract class تعریف می‌شود.', 'می‌تواند اعضای پیاده‌سازی‌شده و انتزاعی داشته باشد.', 'زیرکلاس با extends از آن ارث می‌برد.'],
        String.raw`abstract class Shape {
  double area();
}

class Square extends Shape {
  final double side;
  Square(this.side);
  @override
  double area() => side * side;
}

void main() {
  print(Square(4).area());
}`,
        String.raw`16.0`,
        'کلاس انتزاعی وقتی قرارداد مشترک و کد مشترک دارید مناسب است.');

    add(392, 'Abstract Methods', 'متد انتزاعی متدی است که فقط امضا دارد و زیرکلاس‌ها باید آن را پیاده‌سازی کنند.',
        ['فقط در کلاس انتزاعی یا mixin تعریف می‌شود.', 'با @override در فرزند پیاده می‌شود.', 'کلاس غیرانتزاعی باید همهٔ اعضای انتزاعی را پیاده کند.'],
        String.raw`abstract class Payments {
  void pay(double amount);
}

class Wallet extends Payments {
  @override
  void pay(double amount) => print('پرداخت $amount');
}

void main() {
  Wallet().pay(1000);
}`,
        String.raw`پرداخت 1000.0`,
        'امضای متد انتزاعی را واضح و بدون جزئیات غیرضروری بنویسید.');

    add(393, 'Interfaces', 'اینترفیس قراردادی از متدها و ویژگی‌هاست که کلاس با implements آن را پیاده‌سازی می‌کند.',
        ['در دارت هر کلاس به‌طور ضمنی اینترفیس دارد.', 'جدا از وراثت، می‌توان چند interface را پیاده کرد.', 'همهٔ اعضای interface باید پیاده شوند.'],
        String.raw`abstract interface class Printable {
  void printData();
}

class Report implements Printable {
  @override
  void printData() => print('گزارش چاپ شد');
}

void main() {
  Report().printData();
}`,
        String.raw`گزارش چاپ شد`,
        'برای قراردادهای عمومی از abstract interface class استفاده کنید.');

    add(394, 'Implicit Interfaces', 'هر کلاس در دارت یک اینترفیس ضمنی می‌سازد که شامل همهٔ اعضای عمومی نمونه است و با implements قابل استفاده است.',
        ['نیازی به اعلان جداگانه interface نیست.', 'اعضای private در interface ضمنی نیستند.', 'کلاس می‌تواند هم‌زمان از کلاس دیگر ارث ببرد و آن را implements کند.'],
        String.raw`class Greeter {
  String greet(String name) => 'سلام $name';
}

class PoliteGreeter implements Greeter {
  @override
  String greet(String name) => 'سلام محترم $name';
}

void main() {
  print(PoliteGreeter().greet('Ali'));
}`,
        String.raw`سلام محترم Ali`,
        'برای پیاده‌سازی یک کلاس به‌عنوان interface باید همهٔ اعضای عمومی آن را پیاده کنید.');

    add(395, 'implements Keyword', 'کلمهٔ کلیدی implements به کلاس اعلام می‌کند که قرارداد یک یا چند اینترفیس را پیاده‌سازی می‌کند.',
        ['نحو: class A implements B, C', 'پیاده‌سازی اعضا اجباری است.', 'از اعلان interface جدا است.'],
        String.raw`interface class Logger {
  void log(String message);
}

class ConsoleLogger implements Logger {
  @override
  void log(String message) => print('[LOG] $message');
}

void main() {
  ConsoleLogger().log('شروع');
}`,
        String.raw`[LOG] شروع`,
        'برای پیاده‌سازی چند قرارداد، آن‌ها را در لیست کاما جدا کنید.');

    add(396, 'Multiple Interface Implementation', 'در دارت یک کلاس می‌تواند چندین interface را هم‌زمان implements کند اما فقط از یک کلاس ارث ببرد.',
        ['نحو: class A implements B, C, D', 'متدهای هم‌نام باید امضای سازگار داشته باشند.', 'برای نقش‌های چندگانه مفید است.'],
        String.raw`abstract interface class Reader {
  String read();
}

abstract interface class Writer {
  void write(String text);
}

class File implements Reader, Writer {
  String data = '';
  @override
  String read() => data;
  @override
  void write(String text) => data = text;
}

void main() {
  var file = File();
  file.write('سلام');
  print(file.read());
}`,
        String.raw`سلام`,
        'اگر پیاده‌سازی‌های مشترک دارید از mixin استفاده کنید.');

    add(397, 'Mixins', 'میکسین مکانیزمی برای به اشتراک گذاشتن رفتار بین چند کلاس بدون وراثت چندگانه است.',
        ['با with به کلاس افزوده می‌شود.', 'می‌تواند متد و فیلد داشته باشد.', 'برای نقش‌های افقی مناسب است.'],
        String.raw`mixin Swimmer {
  void swim() => print('شنا می‌کند');
}

class Duck with Swimmer {}

void main() {
  Duck().swim();
}`,
        String.raw`شنا می‌کند`,
        'میکسین را برای مجموعه‌ای از قابلیت‌های قابل ترکیب استفاده کنید.');

    add(398, 'Mixin Declaration', 'میکسین با کلمهٔ کلیدی mixin تعریف می‌شود و نمی‌توان از آن مستقیماً نمونه ساخت.',
        ['می‌تواند متد، getter و فیلد داشته باشد.', 'سازنده ندارد.', 'با with در کلاس‌ها ترکیب می‌شود.'],
        String.raw`mixin Timestamped {
  DateTime get createdAt => DateTime(2026, 1, 1);
}

class Note with Timestamped {
  final String text;
  Note(this.text);
}

void main() {
  print(Note('یادداشت').createdAt.year);
}`,
        String.raw`2026`,
        'میکسین را روی قابلیت‌های خاص و کوچک نگه دارید.');

    add(399, 'with Keyword', 'کلمهٔ کلیدی with برای اعمال یک یا چند mixin روی کلاس استفاده می‌شود.',
        ['نحو: class A extends B with M1, M2', 'ترتیب با اهمیت است و mixinهای بعدی می‌توانند متد قبلی را override کنند.', 'میکسین‌ها پس از extends می‌آیند.'],
        String.raw`mixin Loud {
  void speak() => print('SALAM');
}

class Person {
  void speak() => print('salam');
}

class Shouter extends Person with Loud {}

void main() {
  Shouter().speak();
}`,
        String.raw`SALAM`,
        'ترتیب mixinها را آگاهانه انتخاب کنید.');

    add(400, 'Mixin Constraints', 'محدودیت mixin مشخص می‌کند که mixin فقط روی کلاس‌های دارای نوع خاصی قابل استفاده باشد.',
        ['با on Type تعریف می‌شود.', 'کلاس‌های استفاده‌کننده باید آن نوع را داشته باشند.', 'کامپایلر استفادهٔ نامعتبر را رد می‌کند.'],
        String.raw`mixin Flyer on Animal {
  void fly() => print('$name پرواز می‌کند');
}

class Animal {
  final String name;
  Animal(this.name);
}

class Bird extends Animal with Flyer {
  Bird(super.name);
}

void main() {
  Bird('پرنده').fly();
}`,
        String.raw`پرنده پرواز می‌کند`,
        'محدودیت on به mixin اجازه می‌دهد به اعضای نوع پایه دسترسی داشته باشد.');

    add(401, 'on Keyword', 'کلمهٔ on در تعریف mixin نوع پایهٔ لازم یا کلاس‌هایی که mixin روی آن‌ها اعمال می‌شود را مشخص می‌کند.',
        ['نحو: mixin M on Base', 'mixin به اعضای Base دسترسی دارد.', 'کلاس استفاده‌کننده باید Base را پیاده کرده باشد.'],
        String.raw`class Loggable {
  void log(String text) => print(text);
}

mixin Timed on Loggable {
  void logTime() => log('زمان ثبت شد');
}

class Service extends Loggable with Timed {}

void main() {
  Service().logTime();
}`,
        String.raw`زمان ثبت شد`,
        'on را برای وابستگی نوعی روشن mixin به کار ببرید.');

    add(402, 'Extension Methods', 'متد الحاقی متدی است که بدون تغییر کلاس اصلی به آن افزوده می‌شود.',
        ['با extension Name on Type تعریف می‌شود.', 'در همان کتابخانه یا با import در دسترس است.', 'دسترسی به اعضای عمومی نوع را دارد.'],
        String.raw`extension StringExt on String {
  String capitalized() {
    if (isEmpty) return this;
    return substring(0, 1).toUpperCase() + substring(1);
  }
}

void main() {
  print('dart'.capitalized());
}`,
        String.raw`Dart`,
        'متدهای الحاقی را در فایل یا کتابخانهٔ مرتبط نگه دارید.');

    add(403, 'Extension Types', 'نوع الحاقی یا extension type پوششی سبک در زمان کامپایل روی یک نوع دیگر می‌سازد و نوع‌دهی معنایی می‌دهد.',
        ['با extension type Name(Type value) تعریف می‌شود.', 'در زمان اجرا سربار اضافه ندارد.', 'می‌تواند اعضا و متد اضافه کند.'],
        String.raw`extension type UserId(int value) {
  bool get isValid => value > 0;
}

void main() {
  var id = UserId(42);
  print(id.value);
  print(id.isValid);
}`,
        String.raw`42
true`,
        'برای جلوگیری از اشتباه بین شناسه‌ها و مقادیر هم‌نوع مفید است.');

    add(404, 'Enums', 'enum نوعی است که مجموعه‌ای محدود از مقادیر ثابت نام‌دار را تعریف می‌کند.',
        ['با enum Name { a, b } تعریف می‌شود.', 'هر مقدار یک شیء یکتاست.', 'در switch و مجموعه‌ها قابل استفاده است.'],
        String.raw`enum Status { pending, active, done }

void main() {
  Status s = Status.active;
  print(s);
}`,
        String.raw`Status.active`,
        'برای حالت‌های محدود و شناخته‌شده از enum استفاده کنید.');

    add(405, 'Enum Values', 'مقادیری که در enum تعریف می‌شوند با نامشان در دسترس‌اند و ویژگی values لیست همهٔ آن‌ها را می‌دهد.',
        ['values یک List ثابت است.', 'هر مقدار ویژگی name و index دارد.', 'می‌توان با byName مقدار را از نام پیدا کرد.'],
        String.raw`enum Priority { low, medium, high }

void main() {
  print(Priority.values);
  print(Priority.high.index);
  print(Priority.values.byName('low'));
}`,
        String.raw`[Priority.low, Priority.medium, Priority.high]
2
Priority.low`,
        'index از صفر شروع می‌شود و ترتیب تعریف را دنبال می‌کند.');

    add(406, 'Enhanced Enums', 'در دارت ۲.۱۷ به بعد enumها می‌توانند فیلد، سازنده، متد و getter داشته باشند.',
        ['سازنده باید const باشد.', 'هر مقدار می‌تواند آرگومان سازنده بگیرد.', 'متدها و getterها روی مقادیر کار می‌کنند.'],
        String.raw`enum Planet {
  earth(9.8),
  moon(1.6);

  final double gravity;
  const Planet(this.gravity);

  double weight(double mass) => mass * gravity;
}

void main() {
  print(Planet.moon.weight(10).toStringAsFixed(1));
}`,
        String.raw`16.0`,
        'enumهای بهبودیافته برای همراه کردن داده و رفتار با حالت‌ها عالی‌اند.');

    add(407, 'Enum Properties', 'enumهای بهبودیافته می‌توانند ویژگی و getter داشته باشند و روی هر مقدار اجرا شوند.',
        ['ویژگی‌ها با getter در بدنهٔ enum تعریف می‌شوند.', 'هر مقدار enum می‌تواند فیلد نهایی داشته باشد.', 'getter می‌تواند بر اساس مقدار فعلی محاسبه شود.'],
        String.raw`enum Role {
  admin,
  user;

  bool get canDelete => this == Role.admin;
}

void main() {
  print(Role.admin.canDelete);
  print(Role.user.canDelete);
}`,
        String.raw`true
false`,
        'منطق مربوط به enum را درون خود enum نگه دارید.');

    add(408, 'Enum Methods', 'enumهای بهبودیافته می‌توانند متد نمونه داشته باشند و منطق مربوط به حالت را درون خود نگه دارند.',
        ['متدها در بدنهٔ enum تعریف می‌شوند.', 'با this به مقدار فعلی دسترسی دارند.', 'در switch expression بدون default همهٔ مقادیر پوشش داده می‌شوند.'],
        String.raw`enum Status {
  ok, error, loading;

  String message() => switch (this) {
        Status.ok => 'موفق',
        Status.error => 'خطا',
        Status.loading => 'در حال بارگذاری',
      };
}

void main() {
  print(Status.ok.message());
  print(Status.error.message());
}`,
        String.raw`موفق
خطا`,
        'برای ان‌ام‌های جدید، کامپایلر switchهای ناقص را مشخص می‌کند.');

    add(409, 'Enum Constructors', 'enumهای بهبودیافته می‌توانند سازندهٔ const بگیرند و هر مقدار آرگومان‌های خود را بدهد.',
        ['همهٔ سازنده‌ها باید const باشند.', 'آرگومان‌ها در تعریف مقدار نوشته می‌شوند.', 'فیلدها باید final باشند یا قابل مقداردهی در سازنده.'],
        String.raw`enum Level {
  low(1),
  high(10);

  final int value;
  const Level(this.value);
}

void main() {
  print(Level.high.value);
}`,
        String.raw`10`,
        'مقادیر enumها ثابت‌اند، پس سازندهٔ const الزامی است.');

    add(410, 'Enum Switch', 'پیمایش enum با values و استفاده از switch برای تصمیم‌گیری رایج است.',
        ['می‌توان روی Priority.values حلقه زد.', 'هر مقدار را می‌توان در switch بررسی کرد.', 'ویژگی name نام مقدار را برمی‌گرداند.'],
        String.raw`enum Priority { low, medium, high }

void main() {
  for (var p in Priority.values) {
    switch (p) {
      case Priority.low:
        print(p.name + ': 1');
      case Priority.medium:
        print(p.name + ': 2');
      case Priority.high:
        print(p.name + ': 3');
    }
  }
}`,
        String.raw`low: 1
medium: 2
high: 3`,
        'caseها در Dart 3 می‌توانند بدون break باشند؛ فقط در switch statement قدیمی break لازم است.');

    add(411, 'Generics', 'ژنریک‌ها امکان نوشتن کد مستقل از نوع را با حفظ ایمنی نوع فراهم می‌کنند.',
        ['پارامتر نوع در <> نوشته می‌شود.', 'List<T> و Map<K, V> نمونه‌های آماده هستند.', 'نوع در زمان استفاده مشخص یا استنتاج می‌شود.'],
        String.raw`List<int> numbers = [1, 2];
List<String> words = ['a'];
print('Done');`,
        String.raw`Done`,
        'برای کدهای عمومی از ژنریک استفاده کنید تا کپی‌کاری نوع کم شود.');

    add(412, 'Generic Classes', 'کلاس ژنریک می‌تواند با یک یا چند پارامتر نوع تعریف شود تا با انواع مختلف کار کند.',
        ['نحو: class Box<T> { T value; }', 'نوع T در فیلدها و متدها قابل استفاده است.', 'هنگام نمونه‌سازی نوع مشخص می‌شود.'],
        String.raw`class Box<T> {
  T value;
  Box(this.value);
}

void main() {
  var box = Box(42);
  print(box.value);
}`,
        String.raw`42`,
        'ژنریک‌ها را برای ساخت ساختارهای داده و سرویس‌های قابل استفاده مجدد به کار ببرید.');

    add(413, 'Generic Methods', 'متد ژنریک می‌تواند پارامتر نوع مخصوص خود را در امضا تعریف کند.',
        ['پارامتر نوع بعد از نام متد می‌آید.', 'می‌تواند نوع پارامترها و خروجی را تعیین کند.', 'نوع اغلب از آرگومان‌ها استنتاج می‌شود.'],
        String.raw`class Utils {
  static T identity<T>(T value) => value;
}

void main() {
  print(Utils.identity('dart'));
  print(Utils.identity(5));
}`,
        String.raw`dart
5`,
        'پارامتر نوع متد را کوتاه و معمولاً T یا U انتخاب کنید.');

    add(414, 'Generic Functions', 'تابع ژنریک با پارامتر نوع در امضا تعریف می‌شود و روی انواع مختلف کار می‌کند.',
        ['نحو: T first<T>(List<T> list)', 'نوع خروجی می‌تواند از نوع ورودی مشتق شود.', 'کمک زیادی به توابع مجموعه‌ها می‌کند.'],
        String.raw`T first<T>(List<T> items) => items.first;

void main() {
  print(first(['a', 'b']));
  print(first([1, 2]));
}`,
        String.raw`a
1`,
        'برای توابع عمومی، نوع صریح را در امضا مشخص کنید.');

    add(415, 'Type Parameters', 'پارامتر نوع نام نمادینی مانند T است که در تعریف کلاس یا تابع به‌جای نوع واقعی می‌نشیند.',
        ['با <T> اعلام می‌شود.', 'می‌توان چند پارامتر مانند K, V داشت.', 'در زمان استفاده با نوع واقعی جایگزین می‌شود.'],
        String.raw`class Pair<K, V> {
  final K key;
  final V value;
  Pair(this.key, this.value);
}

void main() {
  var pair = Pair('age', 20);
  print(pair.key + ': ' + pair.value.toString());
}`,
        String.raw`age: 20`,
        'نام پارامتر نوع را گویا انتخاب کنید؛ برای نقشه K و V رایج است.');

    add(416, 'Type Bounds', 'محدودهٔ نوع تعیین می‌کند نوع واقعی باید زیرنوع یک نوع خاص باشد.',
        ['نحو: T extends Base', 'اعضای Base در کد ژنریک قابل استفاده می‌شوند.', 'مثلاً T extends Comparable<T>.'],
        String.raw`class Repository<T extends Entity> {
  final List<T> items = [];
}

class Entity {
  int id = 0;
}

void main() {
  var repo = Repository<Entity>();
  print(repo.items.length);
}`,
        String.raw`0`,
        'محدودهٔ نوع را وقتی نیاز به دسترسی به اعضای پایه دارید اضافه کنید.');

    add(417, 'Generic Constraints', 'محدودیت‌های ژنریک با extends یا on نوع مجاز را محدود می‌کنند و دسترسی به اعضا را ممکن می‌سازند.',
        ['T extends NumberOnly فقط زیرنوع‌ها را می‌پذیرد.', 'می‌توان چند محدودیت را با رابط ترکیب کرد.', 'کامپایلر نوع نامعتبر را رد می‌کند.'],
        String.raw`abstract interface class Identifiable {
  String get id;
}

T findById<T extends Identifiable>(List<T> items, String id) {
  return items.firstWhere((item) => item.id == id);
}

class User implements Identifiable {
  @override
  final String id;
  User(this.id);
}

void main() {
  print(findById([User('u1')], 'u1').id);
}`,
        String.raw`u1`,
        'محدودیت‌ها را فقط وقتی اضافه کنید که به عضو خاصی نیاز دارید.');

    add(418, 'Covariance', 'کوواریانس یعنی می‌توان از جای نوع پایه نوع مشتق‌شده را در جاهایی مانند List استفاده کرد.',
        ['List<Dog> را می‌توان به List<Animal> نسبت داد؟ در دارت List کوواریانت است اما نوشتن در آن محدود می‌شود.', 'خواندن از لیست نوع پایه امن است.', 'نوع‌های بازگشتی تابع هم کوواریانت‌اند.'],
        String.raw`class Animal {
  String speak() => '...';
}

class Dog extends Animal {
  @override
  String speak() => 'ووف';
}

void main() {
  List<Animal> animals = [Dog()];
  print(animals.first.speak());
}`,
        String.raw`ووف`,
        'در List کوواریانت، نوشتن عنصر ناسازگار ممکن است در زمان اجرا خطا بدهد.');

    add(419, 'Contravariance', 'کنتراواریانس یعنی جایگزین کردن نوع پارامتر تابع با نوعی پایه‌تر در مواردی که امضای تابع سازگار است.',
        ['پارامترهای تابع در Dart به‌طور کلی کنتراواریانت رفتار می‌کنند.', 'تابعی که Animal می‌گیرد می‌تواند Dog را هم بپذیرد.', 'برای callbackها و نوع‌های تابعی مهم است.'],
        String.raw`class Animal {}
class Dog extends Animal {}

void handle(Animal animal) => print('Animal handled');

void main() {
  void Function(Dog) handler = handle;
  handler(Dog());
}`,
        String.raw`Animal handled`,
        'انعطاف نوع تابعی را با دقت به کار ببرید تا اشتباه نوعی رخ ندهد.');

    add(420, 'Generic Collections', 'مجموعه‌های ژنریک مانند List<T>، Set<T> و Map<K, V> نوع عناصر را در زمان کامپایل بررسی می‌کنند.',
        ['نوع عناصر را مشخص کنید.', 'نوع می‌تواند خود ژنریک باشد مانند List<List<int>>.', 'برای داده‌های nullable از T? استفاده کنید.'],
        String.raw`void main() {
  var matrix = <List<int>>[
    [1, 2],
    [3, 4],
  ];
  Map<String, List<int>> scores = {'Ali': [18, 19]};
  print(matrix[0][1]);
  print(scores['Ali']!.first);
}`,
        String.raw`2
18`,
        'نوع‌های تودرتو را صریح بنویسید تا خوانایی حفظ شود.');

    add(421, 'Class Modifiers', 'دارت ۳ اصلاح‌کننده‌های کلاس مانند abstract، base، interface، final و sealed را برای کنترل ارث‌بری معرفی کرد.',
        ['abstract اجازهٔ ساخت نمونه نمی‌دهد.', 'base فقط اجازهٔ ارث‌بری می‌دهد نه پیاده‌سازی.', 'sealed زیرکلاس‌ها را در همان کتابخانه محدود می‌کند.'],
        String.raw`abstract class Base {
  void run();
}

class Impl extends Base {
  @override
  void run() => print('running');
}

void main() {
  Impl().run();
}`,
        String.raw`running`,
        'برای APIهای عمومی ترکیب in/out را آگاهانه انتخاب کنید.');

    add(422, 'abstract Modifier', 'اصلاح‌کنندهٔ abstract نشان می‌دهد کلاس یا عضو انتزاعی است و پیاده‌سازی کامل ندارد.',
        ['از کلاس abstract نمی‌توان نمونه ساخت.', 'می‌تواند متدهای انتزاعی بدون بدنه داشته باشد.', 'زیرکلاس باید آن‌ها را پیاده کند.'],
        String.raw`abstract class Repository {
  void save(String data);
}

class MemoryRepo extends Repository {
  final List<String> items = [];
  @override
  void save(String data) => items.add(data);
}

void main() {
  var repo = MemoryRepo()..save('a');
  print(repo.items);
}`,
        String.raw`[a]`,
        'abstract برای تعریف قرارداد ناقص و پایه مناسب است.');

    add(423, 'base Modifier', 'اصلاح‌کنندهٔ base کلاس را طوری محدود می‌کند که دیگران فقط بتوانند از آن ارث ببرند و آن را پیاده‌سازی نکنند.',
        ['کلاس base باید با extends استفاده شود نه implements.', 'در همان کتابخانه یا بیرون محدودیت اعمال می‌شود.', 'زیرکلاس‌ها نیز باید base، final یا sealed باشند.'],
        String.raw`base class Vehicle {
  void start() => print('started');
}

base class Car extends Vehicle {
  @override
  void start() => super.start();
}

void main() {
  Car().start();
}`,
        String.raw`started`,
        'از base برای جلوگیری از implements غیرمنتظره در API استفاده کنید.');

    add(424, 'final Modifier', 'اصلاح‌کنندهٔ final اجازهٔ ارث‌بری و پیاده‌سازی کلاس را از بیرون کتابخانه می‌گیرد و کلاس را بسته می‌کند.',
        ['از کلاس final می‌توان نمونه ساخت.', 'نمی‌توان آن را extends یا implements کرد.', 'برای امنیت و بهینه‌سازی مناسب است.'],
        String.raw`final class Settings {
  final String theme;
  Settings(this.theme);
}

void main() {
  print(Settings('dark').theme);
}`,
        String.raw`dark`,
        'کلاس‌های final را برای مقادیر و سرویس‌های بسته به کار ببرید.');

    add(425, 'interface Modifier', 'اصلاح‌کنندهٔ interface کلاس را برای پیاده‌سازی تعریف می‌کند و اجازهٔ ارث‌بری از آن را نمی‌دهد.',
        ['کلاس interface باید implements شود نه extends.', 'می‌تواند abstract interface باشد.', 'قرارداد عمومی را بدون کد پایه تعریف می‌کند.'],
        String.raw`interface class Animal {
  void speak();
}

class Dog implements Animal {
  @override
  void speak() => print('ووف');
}

void main() {
  Dog().speak();
}`,
        String.raw`ووف`,
        'برای interface خالص از abstract interface class استفاده کنید.');

    add(426, 'sealed Modifier', 'اصلاح‌کنندهٔ sealed کلاس را به یک خانوادهٔ بسته در همان کتابخانه تبدیل می‌کند و switch را جامع می‌سازد.',
        ['زیرکلاس‌ها باید در همان کتابخانه تعریف شوند.', 'کامپایلر می‌داند همهٔ زیرنوع‌ها چه هستند.', 'برای switch expression و الگوها ایده‌آل است.'],
        String.raw`sealed class Result {}

class Success extends Result {}
class Failure extends Result {}

void main() {
  Result result = Success();
  print(result is Success);
}`,
        String.raw`true`,
        'sealed را برای مدل‌سازی نتیجه و حالت‌های محدود استفاده کنید.');

    add(427, 'mixin Modifier', 'اصلاح‌کنندهٔ mixin نشان می‌دهد کلاس برای استفاده به‌عنوان mixin با with طراحی شده است.',
        ['کلاس mixin نمی‌تواند سازنده داشته باشد.', 'با with به کلاس افزوده می‌شود.', 'می‌تواند متد و فیلد داشته باشد.'],
        String.raw`mixin Logger {
  void log(String message) => print('LOG: $message');
}

class Service with Logger {
  void run() => log('running');
}

void main() {
  Service().run();
}`,
        String.raw`LOG: running`,
        'برای mixin خالص، کلمهٔ mixin کافی است.');

    add(428, 'static Modifier', 'اصلاح‌کنندهٔ static عضو را به کلاس تعلق می‌دهد نه به نمونه و با نام کلاس دسترسی می‌یابد.',
        ['روی فیلد، متد، getter و setter قابل استفاده است.', 'در متد استاتیک this وجود ندارد.', 'بین همهٔ نمونه‌ها مشترک است.'],
        String.raw`class Config {
  static int version = 1;
  static String info() => 'v$version';
}

void main() {
  Config.version = 2;
  print(Config.info());
}`,
        String.raw`v2`,
        'اعضای static را با نام کلاس و نه نمونه صدا بزنید.');

    add(429, 'Class Extension', 'گسترش کلاس در دارت از طریق وراثت، mixin یا extension انجام می‌شود و هرکدام هدف متفاوتی دارند.',
        ['extends برای رابطهٔ ارث‌بری پایه است.', 'with قابلیت‌های افقی اضافه می‌کند.', 'extension متد جدید بدون تغییر کلاس می‌افزاید.'],
        String.raw`class User {
  final String name;
  User(this.name);
}

extension UserGreeting on User {
  String greet() => 'سلام $name';
}

void main() {
  print(User('Ali').greet());
}`,
        String.raw`سلام Ali`,
        'برای افزودن قابلیت به کلاس‌های دیگران از extension استفاده کنید.');

    add(430, 'Object Equality', 'برابری اشیاء در دارت با عملگر == بررسی می‌شود و به‌طور پیش‌فرض مقایسهٔ هویت اشیا است.',
        ['برای برابری معنایی باید == را override کرد.', 'همراه با == باید hashCode نیز override شود.', 'از identical برای مقایسهٔ هویت استفاده کنید.'],
        String.raw`class Point {
  final int x;
  final int y;
  Point(this.x, this.y);

  @override
  bool operator ==(Object other) =>
      other is Point && other.x == x && other.y == y;

  @override
  int get hashCode => Object.hash(x, y);
}

void main() {
  print(Point(1, 2) == Point(1, 2));
}`,
        String.raw`true`,
        'قرارداد hashCode باید با == سازگار باشد.');

    add(431, 'hashCode', 'کد هش عددی است که برای استفاده در مجموعه‌های هش‌محور مانند Map و Set محاسبه می‌شود و باید با == سازگار باشد.',
        ['اشیای برابر باید hashCode برابر داشته باشند.', 'می‌توان از Object.hash استفاده کرد.', 'در فیلدهای تغییرناپذیر پایدارتر است.'],
        String.raw`class User {
  final String name;
  final int age;
  User(this.name, this.age);

  @override
  int get hashCode => Object.hash(name, age);
}

void main() {
  print(User('Ali', 20).hashCode == User('Ali', 20).hashCode);
}`,
        String.raw`true`,
        'هنگام override کردن ==، hashCode را هم override کنید.');

    add(432, 'toString', 'متد toString نمایش رشته‌ای شیء را برمی‌گرداند و در print و درون‌یابی رشته به کار می‌رود.',
        ['به‌طور پیش‌فرض نام نوع و هش را چاپ می‌کند.', 'برای خروجی خوانا آن را override کنید.', 'امضای آن String toString() است.'],
        String.raw`class Point {
  final int x;
  final int y;
  Point(this.x, this.y);

  @override
  String toString() => 'Point($x, $y)';
}

void main() {
  print(Point(2, 3));
}`,
        String.raw`Point(2, 3)`,
        'toString خوب برای اشکال‌زدایی و لاگ بسیار مفید است.');

    add(433, 'Runtime Type', 'نوع زمان اجرا با runtimeType قابل مشاهده است و در بررسی‌های نوعی و اشکال‌زدایی کاربرد دارد.',
        ['runtimeType نوع واقعی شیء را برمی‌گرداند.', 'بیشتر برای دیباگ استفاده می‌شود.', 'برای تشخیص نوع از is استفاده کنید.'],
        String.raw`class Animal {}
class Dog extends Animal {}

void main() {
  Animal pet = Dog();
  print(pet.runtimeType);
  print(pet is Dog);
}`,
        String.raw`Dog
true`,
        'برای منطق برنامه به‌جای مقایسهٔ runtimeType از is و الگوها استفاده کنید.');
})();
