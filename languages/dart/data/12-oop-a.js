(function () {
    const add = dartGroup('Dart Object-Oriented Programming');

    add(351, 'Dart OOP', 'دارت زبانی شیءگرا است و همهٔ مقادیر و ساختارها بر پایهٔ کلاس، شیء و وراثت کار می‌کنند.',
        ['کلاس‌ها داده و رفتار را کنار هم قرار می‌دهند.', 'دارت از inheritance، mixin و interface ضمنی پشتیبانی می‌کند.', 'همهٔ نوع‌ها از Object مشتق می‌شوند.'],
        String.raw`class Person {
  String name;
  Person(this.name);

  void greet() => print('سلام $name');
}

void main() {
  Person('Ali').greet();
}`,
        String.raw`سلام Ali`,
        'از OOP برای مدل‌سازی مسائل واقعی و کاهش تکرار استفاده کنید.');

    add(352, 'Object-Oriented Programming', 'برنامه‌نویسی شیءگرا روی چهار اصل کپسوله‌سازی، انتزاع، وراثت و چندریختی بنا شده است.',
        ['کپسوله‌سازی جزئیات را پنهان می‌کند.', 'وراثت کد مشترک را بازاستفاده می‌کند.', 'چندریختی رفتار متفاوت اشیای هم‌خانواده را ممکن می‌سازد.'],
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
  print(Square(3).area());
}`,
        String.raw`9.0`,
        'ترکیب را اغلب به وراثت عمیق ترجیح دهید.');

    add(353, 'Classes', 'کلاس طرحواره یا قالب ساخت اشیاست که فیلدها، متدها و سازنده‌ها را تعریف می‌کند.',
        ['با کلمهٔ کلیدی class تعریف می‌شود.', 'نام کلاس طبق قرارداد UpperCamelCase است.', 'می‌تواند سازنده و اعضای استاتیک داشته باشد.'],
        String.raw`class Book {
  final String title;
  Book(this.title);
}

void main() {
  print(Book('Dart').title);
}`,
        String.raw`Dart`,
        'کلاس را برای یک مسئلهٔ مشخص و با نام معنادار تعریف کنید.');

    add(354, 'Objects', 'شیء نمونه‌ای از کلاس است که داده‌های خود را در حافظه دارد و متدهای کلاس را اجرا می‌کند.',
        ['با فراخوانی سازنده ساخته می‌شود.', 'هر شیء فیلدهای مستقل خود را دارد.', 'نوع آن کلاس یا زیرنوع‌های آن است.'],
        String.raw`class Counter {
  int value = 0;
}

void main() {
  var a = Counter();
  var b = Counter();
  a.value = 5;
  print('$a.value $b.value');
}`,
        String.raw`5 0`,
        'هر نمونه وضعیت جداگانه دارد مگر اینکه عضو static باشد.');

    add(355, 'Class Declaration', 'اعلان کلاس شامل کلمهٔ کلیدی class، نام، سازنده‌ها و اعضای داخل بدنه است.',
        ['می‌تواند extends و with داشته باشد.', 'اعضای خصوصی با _ شروع می‌شوند.', 'می‌توان کلاس را abstract یا sealed کرد.'],
        String.raw`class User {
  final String name;
  int age;

  User(this.name, this.age);

  void introduce() {
    print('$name, $age');
  }
}

void main() {
  User('Sara', 22).introduce();
}`,
        String.raw`Sara, 22`,
        'اعضای عمومی را کم و معنادار نگه دارید.');

    add(356, 'Object Creation', 'ساخت شیء با فراخوانی سازندهٔ کلاس و کلمهٔ new یا بدون آن انجام می‌شود.',
        ['در دارت new اختیاری است و معمولاً حذف می‌شود.', 'سازنده می‌تواند پارامتر بگیرد.', 'می‌توان از const برای شیء ثابت استفاده کرد.'],
        String.raw`class Point {
  final int x;
  final int y;
  const Point(this.x, this.y);
}

void main() {
  var p = Point(2, 3);
  const q = Point(0, 0);
  print('$p.x,$p.y $q.x');
}`,
        String.raw`2,3 0`,
        'برای اشیای immutable ثابت از const constructor استفاده کنید.');

    add(357, 'Class Members', 'اعضای کلاس شامل فیلدها، متدها، getter/setter، سازنده‌ها و اعضای استاتیک هستند.',
        ['اعضای نمونه به هر شیء تعلق دارند.', 'اعضای استاتیک به خود کلاس تعلق دارند.', 'دسترسی به اعضای خصوصی فقط در همان کتابخانه مجاز است.'],
        String.raw`class Rectangle {
  double width;
  double height;
  Rectangle(this.width, this.height);

  double area() => width * height;
}

void main() {
  print(Rectangle(2, 4).area());
}`,
        String.raw`8.0`,
        'اعضای کمکی را در صورت امکان private نگه دارید.');

    add(358, 'Instance Variables', 'متغیر نمونه یا فیلد، داده‌ای است که برای هر شیء جداگانه ذخیره می‌شود.',
        ['در بدنهٔ کلاس تعریف می‌شود.', 'نوع و مقدار اولیه دارد.', 'می‌تواند final یا late باشد.'],
        String.raw`class Product {
  String name;
  double price;
  Product(this.name, this.price);
}

void main() {
  var p = Product('کتاب', 50000);
  print(p.name + ': ' + p.price.toString());
}`,
        String.raw`کتاب: 50000.0`,
        'نوع فیلد را مشخص کنید تا API کلاس روشن باشد.');

    add(359, 'Instance Methods', 'متد نمونه رفتاری است که روی داده‌های یک شیء کار می‌کند و به فیلدها و متدهای همان نمونه دسترسی دارد.',
        ['می‌تواند از this برای ارجاع به نمونه استفاده کند.', 'نوع بازگشتی مشخص دارد.', 'می‌تواند پارامتر بگیرد.'],
        String.raw`class Account {
  double balance = 0;

  void deposit(double amount) {
    balance += amount;
  }
}

void main() {
  var account = Account();
  account.deposit(100);
  print(account.balance);
}`,
        String.raw`100.0`,
        'متدهایی که وضعیت را تغییر می‌دهند نام فعل داشته باشند.');

    add(360, 'Class Properties', 'ویژگی‌های کلاس شامل getter و setter هستند که دسترسی به داده را با منطق کنترل‌شده فراهم می‌کنند.',
        ['getter با get و setter با set تعریف می‌شود.', 'getter می‌تواند محاسبه‌ای باشد.', 'setter می‌تواند اعتبارسنجی انجام دهد.'],
        String.raw`class Person {
  String _name = '';

  String get name => _name;
  set name(String value) => _name = value.trim();
}

void main() {
  var p = Person();
  p.name = '  Ali ';
  print(p.name);
}`,
        String.raw`Ali`,
        'برای فیلدهای محاسبه‌شده از getter استفاده کنید.');

    add(361, 'Constructors', 'سازنده متد ویژه‌ای است که هنگام ساخت شیء اجرا می‌شود و فیلدها را مقداردهی می‌کند.',
        ['نام سازنده با نام کلاس یکی است.', 'می‌تواند positional، named یا factory باشد.', 'سازنده‌های const برای اشیای ثابت به کار می‌روند.'],
        String.raw`class User {
  String name;
  User(String name) : this.name = name;
}

void main() {
  print(User('Ali').name);
}`,
        String.raw`Ali`,
        'از syntax خلاصهٔ this.name برای پارامترها استفاده کنید.');

    add(362, 'Default Constructors', 'اگر کلاس هیچ سازنده‌ای تعریف نکند، دارت یک سازندهٔ پیش‌فرض بدون پارامتر می‌سازد.',
        ['فقط وقتی هیچ سازندهٔ دیگری وجود ندارد.', 'فیلدها باید مقدار اولیه داشته باشند یا nullable باشند.', 'سازندهٔ پیش‌فرض به‌صورت const هم هست اگر همه فیلدها final باشند.'],
        String.raw`class Empty {
  int count = 0;
}

void main() {
  var item = Empty();
  print(item.count);
}`,
        String.raw`0`,
        'اگر سازندهٔ سفارشی می‌نویسید، سازندهٔ پیش‌فرض حذف می‌شود.');

    add(363, 'Generative Constructors', 'سازندهٔ مولد، سازندهٔ معمولی کلاس است که مستقیماً شیء را ایجاد می‌کند.',
        ['پارامترها را می‌گیرد و فیلدها را مقداردهی می‌کند.', 'می‌تواند initializer list و بدنه داشته باشد.', 'نوع آن خود کلاس است.'],
        String.raw`class Point {
  final int x;
  final int y;
  Point(this.x, this.y);
}

void main() {
  var p = Point(3, 4);
  print(p.x.toString() + ',' + p.y.toString());
}`,
        String.raw`3,4`,
        'سازندهٔ مولد را برای ساخت مستقیم و ساده نگه دارید.');

    add(364, 'Named Constructors', 'سازنده‌های نام‌دار راه‌های جایگزین ساخت شیء با نام معنادار هستند.',
        ['نحو: ClassName.name(...)', 'می‌تواند فیلدها را به روش خاصی مقداردهی کند.', 'برای از JSON، واحدها یا مقادیر پیش‌فرض مفید است.'],
        String.raw`class Point {
  final int x;
  final int y;
  Point(this.x, this.y);
  Point.origin() : x = 0, y = 0;
}

void main() {
  print(Point.origin().x);
}`,
        String.raw`0`,
        'نام سازنده را بر اساس هدف انتخاب کنید، مانند fromJson یا zero.');

    add(365, 'Constant Constructors', 'سازندهٔ const شیء ثابت زمان کامپایل می‌سازد که فیلدهای آن تغییرناپذیرند.',
        ['همهٔ فیلدها باید final باشند.', 'سازنده با const علامت می‌خورد.', 'فراخوانی با const شیء ثابت می‌سازد.'],
        String.raw`class Color {
  final int value;
  const Color(this.value);
}

void main() {
  const red = Color(0xFF0000);
  print(red.value);
}`,
        String.raw`16711680`,
        'const constructor برای اشیای value object و ثابت‌ها ایده‌آل است.');

    add(366, 'Factory Constructors', 'سازندهٔ کارخانه‌ای با factory تعریف می‌شود و می‌تواند شیء موجود یا زیرنوع برگرداند.',
        ['لزوماً شیء جدید از همان کلاس نمی‌سازد.', 'برای singleton، cache و ساخت شرطی مناسب است.', 'می‌تواند منطق پیچیده داشته باشد.'],
        String.raw`class Logger {
  static final Logger _instance = Logger._();
  factory Logger() => _instance;
  Logger._();
}

void main() {
  print(identical(Logger(), Logger()));
}`,
        String.raw`true`,
        'factory وقتی به کنترل ساخت شیء نیاز دارید مناسب است.');

    add(367, 'Redirecting Constructors', 'سازندهٔ هدایت‌کننده فراخوانی را به سازندهٔ دیگر همان کلاس واگذار می‌کند.',
        ['با : this(...) یا : this.named(...) تعریف می‌شود.', 'هیچ بدنه‌ای ندارد.', 'برای مقادیر پیش‌فرض و میان‌برها مفید است.'],
        String.raw`class Point {
  final int x;
  final int y;
  Point(this.x, this.y);
  Point.zero() : this(0, 0);
}

void main() {
  var p = Point.zero();
  print(p.x.toString() + ',' + p.y.toString());
}`,
        String.raw`0,0`,
        'سازندهٔ هدایت‌کننده نمی‌تواند initializer list اضافه داشته باشد.');

    add(368, 'Constructor Parameters', 'پارامترهای سازنده ورودی‌های لازم برای مقداردهی اولیهٔ شیء هستند.',
        ['می‌توان از this.field برای انتساب خودکار استفاده کرد.', 'پارامترهای نام‌دار با {} تعریف می‌شوند.', 'پارامترهای اجباری با required مشخص می‌شوند.'],
        String.raw`class User {
  final String name;
  final int age;
  User({required this.name, this.age = 18});
}

void main() {
  var u = User(name: 'Ali');
  print(u.name + ' ' + u.age.toString());
}`,
        String.raw`Ali 18`,
        'برای سازنده‌های چندفیلدی named parameters خوانایی را بالا می‌برد.');

    add(369, 'Initializer Lists', 'فهرست مقداردهی اولیه بعد از : در سازنده می‌آید و فیلدهای final را قبل از بدنه مقدار می‌دهد.',
        ['می‌توان چند فیلد را با کاما مقدار داد.', 'می‌تواند از پارامترها محاسبه کند.', 'قبل از اجرای بدنه اجرا می‌شود.'],
        String.raw`class Rectangle {
  final int width;
  final int height;
  final int area;

  Rectangle(this.width, this.height) : area = width * height;
}

void main() {
  print(Rectangle(3, 4).area);
}`,
        String.raw`12`,
        'initializer list برای مقادیر مشتق و فیلدهای final لازم است.');

    add(370, 'Super Parameters', 'پارامتر فوق یا super parameters به سازندهٔ کلاس پایه اجازه می‌دهد پارامترهایش را مستقیماً بگیرد.',
        ['نحو: super.name در لیست پارامترها.', 'کد مقداردهی دستی را کمتر می‌کند.', 'باید با سازندهٔ والد سازگار باشد.'],
        String.raw`class Animal {
  final String name;
  Animal(this.name);
}

class Dog extends Animal {
  Dog(super.name);
}

void main() {
  print(Dog('Rex').name);
}`,
        String.raw`Rex`,
        'super parameters از Dart 2.17 به بعد پشتیبانی می‌شود.');

    add(371, 'Constructor Forwarding', 'هدایت سازنده یعنی یک سازنده اجرای خود را به سازندهٔ دیگر همان کلاس یا والد می‌سپارد.',
        [': this(...) به سازندهٔ دیگر کلاس می‌رود.', ': super(...) به سازندهٔ والد می‌رود.', 'برای کاهش تکرار مقداردهی مفید است.'],
        String.raw`class Square {
  final int side;
  Square(this.side);
  Square.unit() : this(1);
}

void main() {
  print(Square.unit().side);
}`,
        String.raw`1`,
        'برای هدایت به والد از super استفاده کنید.');

    add(372, 'Constructor Body', 'بدنهٔ سازنده بعد از مقداردهی اولیه اجرا می‌شود و برای منطق اضافی مانند اعتبارسنجی یا لاگ مناسب است.',
        ['بعد از : مقداردهی اولیه قرار می‌گیرد.', 'می‌توان در آن فیلدهای غیرfinal را تغییر داد.', 'برای منطق سنگین بهتر است سازنده را سبک نگه دارید.'],
        String.raw`class User {
  final String name;
  User(this.name) {
    print('ساخته شد: $name');
  }
}

void main() {
  User('Sara');
}`,
        String.raw`ساخته شد: Sara`,
        'منطق سنگین را به متد جدا یا factory منتقل کنید.');

    add(373, 'Getters', 'getter ویژگی‌ای است که مقدار محاسبه‌شده یا کنترل‌شده را مانند فیلد برمی‌گرداند.',
        ['با get تعریف می‌شود.', 'هنگام دسترسی بدون پرانتز خوانده می‌شود.', 'می‌تواند فقط خواندنی باشد.'],
        String.raw`class Circle {
  final double radius;
  Circle(this.radius);

  double get area => 3.14159 * radius * radius;
}

void main() {
  print(Circle(2).area.toStringAsFixed(2));
}`,
        String.raw`12.57`,
        'getter برای ویژگی‌های محاسبه‌شده یا نام‌گذاری خوانا مناسب است.');

    add(374, 'Setters', 'setter با کلمهٔ کلیدی set مقداردهی کنترل‌شده به ویژگی را ممکن می‌کند.',
        ['با set نام(نوع مقدار) تعریف می‌شود.', 'می‌تواند اعتبارسنجی یا نرمال‌سازی انجام دهد.', 'بدون مقدار بازگشتی است.'],
        String.raw`class Temperature {
  double _celsius = 0;
  set celsius(double value) {
    if (value < -273.15) throw ArgumentError('invalid');
    _celsius = value;
  }
  double get celsius => _celsius;
}

void main() {
  var t = Temperature();
  t.celsius = 25;
  print(t.celsius);
}`,
        String.raw`25.0`,
        'setter مناسب کنترل دسترسی و اعتبارسنجی است.');

    add(375, 'Static Members', 'اعضای استاتیک به کلاس تعلق دارند نه به نمونه و با نام کلاس دسترسی می‌یابند.',
        ['می‌توانند متغیر، متد یا getter باشند.', 'بین همهٔ نمونه‌ها مشترک‌اند.', 'در متد استاتیک به this دسترسی نیست.'],
        String.raw`class MathUtil {
  static int square(int x) => x * x;
}

void main() {
  print(MathUtil.square(5));
}`,
        String.raw`25`,
        'اعضای استاتیک را برای توابع کمکی و ثابت‌های کلاس به کار ببرید.');

    add(376, 'Static Variables', 'متغیر استاتیک یک متغیر مشترک در سطح کلاس است که با نام کلاس خوانده یا تغییر می‌کند.',
        ['با static تعریف می‌شود.', 'تا پایان برنامه زنده است.', 'می‌تواند final یا تغییرپذیر باشد.'],
        String.raw`class Counter {
  static int count = 0;
}

void main() {
  Counter.count++;
  Counter.count++;
  print(Counter.count);
}`,
        String.raw`2`,
        'وضعیت استاتیک تغییرپذیر را کم و قابل‌کنترل نگه دارید.');

    add(377, 'Static Methods', 'متد استاتیک بدون ساخت نمونه روی کلاس اجرا می‌شود.',
        ['با static تعریف می‌شود.', 'فقط به اعضای استاتیک دسترسی مستقیم دارد.', 'برای سازنده‌های کارخانه‌ای یا ابزارها مناسب است.'],
        String.raw`class Validator {
  static bool isEmail(String value) => value.contains('@');
}

void main() {
  print(Validator.isEmail('a@b.com'));
}`,
        String.raw`true`,
        'برای توابع بدون وابستگی به وضعیت نمونه از static استفاده کنید.');

    add(378, 'Static Constants', 'ثابت استاتیک مقدار ثابت متعلق به کلاس است و با static const یا static final تعریف می‌شود.',
        ['static const ثابت زمان کامپایل است.', 'static final در زمان اجرا یک بار مقدار می‌گیرد.', 'برای پیکربندی و ثابت‌های کلاس مناسب است.'],
        String.raw`class ApiConfig {
  static const String baseUrl = 'https://example.com';
  static const int timeout = 30;
}

void main() {
  print(ApiConfig.baseUrl);
}`,
        String.raw`https://example.com`,
        'ثابت‌های پیکربندی را در یک کلاس متمرکز کنید.');

    add(379, 'Instance Members', 'اعضای نمونه شامل فیلدها، متدها و getter/setterهایی هستند که به یک شیء خاص تعلق دارند.',
        ['هر نمونه مقادیر مستقل دارد.', 'با this قابل ارجاع‌اند.', 'در متدهای استاتیک قابل استفاده مستقیم نیستند.'],
        String.raw`class Student {
  String name;
  int grade;
  Student(this.name, this.grade);

  bool get passed => grade >= 10;
}

void main() {
  var s = Student('Ali', 15);
  print(s.name + ' ' + s.passed.toString());
}`,
        String.raw`Ali true`,
        'اعضای نمونه را کوچک و منسجم نگه دارید.');
})();
