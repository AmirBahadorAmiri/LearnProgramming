(function () {
    const add = dartGroup('Dart Advanced Language Features');

    add(769, 'Dart Advanced Features', 'ویژگی‌های پیشرفتهٔ دارت شامل ژنریک‌ها، type alias، extension، metadata، generatorها، noSuchMethod و قواعد نوع‌اند که کد انعطاف‌پذیر و امن می‌سازند.',
        ['این ویژگی‌ها را وقتی استفاده کنید که پیچیدگی را کاهش دهند.', 'خوانایی و قابلیت نگهداری مقدم است.', 'بسیاری از آن‌ها در زمان کامپایل بررسی می‌شوند.'],
        String.raw`T firstOf<T>(List<T> items) => items.first;

void main() {
  print(firstOf([3, 4, 5]));
  print(firstOf(['a', 'b']));
}`,
        String.raw`3
a`,
        'از هر ویژگی پیشرفته فقط با دلیل روشن و قابل نگهداری استفاده کنید.');

    add(770, 'Generic Types', 'نوع‌های ژنریک امکان نوشتن کد مستقل از نوع مشخص را با پارامتر نوع فراهم می‌کنند و نوع‌امنی را حفظ می‌کنند.',
        ['List<int> و Map<String, int> نمونه‌های ژنریک‌اند.', 'کلاس و تابع می‌توانند پارامتر نوع داشته باشند.', 'نوع‌ها در زمان کامپایل بررسی می‌شوند.'],
        String.raw`class Box<T> {
  final T value;
  Box(this.value);
}

void main() {
  var numberBox = Box<int>(42);
  var textBox = Box('سلام');
  print(numberBox.value);
  print(textBox.value);
}`,
        String.raw`42
سلام`,
        'تا جای ممکن نوع دقیق بدهید و از dynamic استفاده نکنید.');

    add(771, 'Generic Constraints', 'محدودیت ژنریک با extends تعیین می‌کند پارامتر نوع باید زیرنوع یک کلاس یا اینترفیس مشخص باشد.',
        ['نحو: class Repo<T extends Entity>.', 'درون کلاس می‌توان اعضای T را شناخت.', 'چند محدودیت غیرممکن است؛ Dart یک bound دارد.'],
        String.raw`abstract class Entity {
  String get id;
}

class User implements Entity {
  @override
  final String id;
  User(this.id);
}

class Store<T extends Entity> {
  final items = <T>[];
  void add(T item) => items.add(item);
}

void main() {
  var store = Store<User>()..add(User('u1'));
  print(store.items.first.id);
}`,
        String.raw`u1`,
        'محدودیت را برای بیان قرارداد واقعی استفاده کنید نه بستن بی‌دلیل نوع.');

    add(772, 'Type Bounds', 'کران نوع حداکثر خانوادهٔ نوع‌هایی است که می‌توانند جای پارامتر نوع بنشینند و در زمان کامپایل بررسی می‌شود.',
        ['اگر bound نباشد، Object? فرض می‌شود.', 'برای تابع نیز می‌توان <T extends Number> نوشت.', 'bound باید خودش نوع معتبر باشد.'],
        String.raw`num sum<T extends num>(List<T> values) {
  var total = 0;
  for (var v in values) {
    total += v;
  }
  return total;
}

void main() {
  print(sum([1, 2, 3]));
  print(sum([1.5, 2.5]));
}`,
        String.raw`6
4.0`,
        'به جای بررسی نوع در زمان اجرا، از bound مناسب استفاده کنید.');

    add(773, 'Covariant Types', 'کوواریانس یعنی می‌توان نوع مشتق‌شده را جایی استفاده کرد که نوع پایه انتظار می‌رود؛ Dart با sound null safety و covariant در پارامترها آن را مدیریت می‌کند.',
        ['List<Dog> را می‌توان به List<Animal> نسبت داد.', 'پارامترهای متد هنگام override می‌توانند covariant باشند.', 'بررسی نوع در زمان اجرا ممکن است خطا بدهد.'],
        String.raw`class Animal {
  String sound() => 'صدا';
}

class Dog extends Animal {
  @override
  String sound() => 'پارس';
}

void main() {
  List<Animal> animals = <Dog>[Dog()];
  print(animals.first.sound());
}`,
        String.raw`پارس`,
        'از covariant فقط با آگاهی از بررسی نوع زمان اجرا استفاده کنید.');

    add(774, 'Function Types', 'نوع تابع امضای ورودی‌ها و خروجی تابع را توصیف می‌کند و امکان ذخیره و ارسال تابع به‌صورت مقدار را می‌دهد.',
        ['نحو: int Function(int, int).', 'تابع می‌تواند پارامتر تابعی بگیرد یا برگرداند.', 'نوع‌های سازگار با امضای یکسان قابل جایگزینی‌اند.'],
        String.raw`int apply(int a, int b, int Function(int, int) op) => op(a, b);

int add(int a, int b) => a + b;
int multiply(int a, int b) => a * b;

void main() {
  print(apply(3, 4, add));
  print(apply(3, 4, multiply));
}`,
        String.raw`7
12`,
        'برای خوانایی بیشتر می‌توانید نوع تابع را با typedef نام‌گذاری کنید.');

    add(775, 'Typedef', 'typedef نام مستعار برای نوع تابع یا هر نوع دیگر است و خواندن امضاهای پیچیده را ساده می‌کند.',
        ['typedef Operation = int Function(int, int);', 'در Dart 3 typedef فقط برای تابع نیست و type alias عمومی است.', 'typedef‌ها نوع جدید نمی‌سازند بلکه نام جایگزین‌اند.'],
        String.raw`typedef Operation = int Function(int, int);

int apply(int a, int b, Operation op) => op(a, b);

void main() {
  Operation add = (a, b) => a + b;
  print(apply(5, 6, add));
}`,
        String.raw`11`,
        'نام typedef را از معنای دامنه انتخاب کنید نه از جزئیات پیاده‌سازی.');

    add(776, 'Type Aliases', 'Type alias یا نام مستعار نوع، نامی خوانا برای نوع‌های موجود تعریف می‌کند و در Dart 3 با typedef پشتیبانی می‌شود.',
        ['typedef IntList = List<int>;', 'در امضاها و متغیرها قابل استفاده است.', 'نوع اصلی و alias کاملاً یکسان‌اند.'],
        String.raw`typedef UserMap = Map<String, Object?>;

UserMap makeUser(String name, int age) => {'name': name, 'age': age};

void main() {
  UserMap user = makeUser('Sara', 22);
  print(user['name']);
  print(user['age']);
}`,
        String.raw`Sara
22`,
        'برای نوع‌های دامنه‌ای پیچیده alias بسازید اما abstraction بی‌مورد اضافه نکنید.');

    add(777, 'Extension Methods', 'متدهای الحاقی امکان افزودن متد و getter به نوع‌های موجود مانند String یا int را بدون تغییر تعریف اصلی فراهم می‌کنند.',
        ['با extension on Type تعریف می‌شوند.', 'در صورت تداخل نام، import با as یا hide مفید است.', 'به اعضای خصوصی کتابخانهٔ دیگر دسترسی ندارند.'],
        String.raw`extension StringExtras on String {
  String get reversed => split('').reversed.join();
  bool get isBlank => trim().isEmpty;
}

void main() {
  print('dart'.reversed);
  print('   '.isBlank);
}`,
        String.raw`trad
true`,
        'extension را برای عملیات عمومی و بدون تداخل نام استفاده کنید.');

    add(778, 'Extension Types', 'Extension type در Dart 3 نوعی سبک برای پوشش دادن یک نوع موجود در زمان کامپایل است که بدون سربار runtime نمای نوع‌امن می‌دهد.',
        ['با extension type Name(Type value) تعریف می‌شود.', 'در زمان اجرا همان مقدار زیرین است.', 'برای واحدها و شناسه‌های نوع‌امن مناسب است.'],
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
        'از extension type برای جلوگیری از اشتباه نوع‌های هم‌شکل استفاده کنید.');

    add(779, 'Metadata', 'فراداده اطلاعاتی است که با annotation به کد اضافه می‌شود و ابزارها یا کتابخانه‌ها در زمان کامپایل یا اجرا می‌توانند از آن استفاده کنند.',
        ['با @Name یا @Name(args) نوشته می‌شود.', 'مانند @override، @deprecated و @JsonKey.', 'Dart بازتاب کامل runtime برای metadata در همهٔ پلتفرم‌ها ندارد.'],
        String.raw`@deprecated('از نسخهٔ جدید استفاده کنید')
int oldSum(int a, int b) => a + b;

void main() {
  print(oldSum(2, 3));
}`,
        String.raw`5`,
        'metadata را برای ابزارهای واقعی به کار ببرید نه صرفاً تزئین کد.');

    add(780, 'Annotations', 'Annotationها برچسب‌های فراداده‌ای هستند که معمولاً با @ قبل از کلاس، متد، فیلد یا پارامتر قرار می‌گیرند.',
        ['@override خطای امضای override را می‌گیرد.', '@deprecated هشدار می‌دهد.', 'annotation سفارشی باید شیء const باشد.'],
        String.raw`class User {
  @override
  String toString() => 'User';
}

void main() {
  print(User());
}`,
        String.raw`User`,
        '@override را همیشه در متدهای بازنویسی‌شده بنویسید.');

    add(781, 'Annotation Declaration', 'تعریف annotation سفارشی با یک کلاس دارای سازندهٔ const انجام می‌شود که می‌تواند داده‌های اضافی را نگه دارد.',
        ['کلاس annotation معمولاً final یا const باشد.', 'سازنده باید const باشد تا بتوان در metadata استفاده کرد.', 'فیلدها می‌توانند برای ابزارها خوانده شوند.'],
        String.raw`class Route {
  final String path;
  final String method;
  const Route(this.path, {this.method = 'GET'});
}

@Route('/users', method: 'POST')
void createUser() {}

void main() {
  print(createUser is Function);
}`,
        String.raw`true`,
        'annotation را ساده و با فیلدهای const نگه دارید.');

    add(782, 'Annotation Usage', 'استفاده از annotation با قرار دادن @نام و آرگومان‌های const قبل از هدف انجام می‌شود و چند annotation پشت سر هم مجاز است.',
        ['هدف می‌تواند کتابخانه، کلاس، تابع، فیلد یا پارامتر باشد.', 'آرگومان‌ها باید const باشند.', 'ابزار analyzer و code generator آن را می‌خوانند.'],
        String.raw`class JsonName {
  final String name;
  const JsonName(this.name);
}

class Product {
  @JsonName('product_id')
  final int id;
  Product(this.id);
}

void main() {
  print(Product(7).id);
}`,
        String.raw`7`,
        'برای metadata واقعاً مصرف‌شده، تست یا ابزار پشتیبان داشته باشید.');

    add(783, 'Reflection Concepts', 'بازتاب یعنی بررسی و تغییر ساختار برنامه در زمان اجرا؛ در دارت به دلیل کامپایل AOT و وب محدودیت‌های جدی دارد.',
        ['dart:mirrors در VM پشتیبانی می‌شود اما در وب و AOT محدود است.', 'راهکار رایج code generation و annotation است.', 'استفاده از بازتاب کد را سخت‌تر قابل tree-shake می‌کند.'],
        String.raw`void main() {
  var value = 42;
  print(value.runtimeType);
  print(value is int);
  print(value is String);
}`,
        String.raw`int
true
false`,
        'به‌جای بازتاب runtime از کد تولیدشده و رابط‌های صریح استفاده کنید.');

    add(784, 'Mirrors', 'کتابخانهٔ dart:mirrors در Dart VM امکان بازتاب کلاس‌ها، متدها و فراخوانی پویا را می‌دهد اما برای کد عمومی و وب/AOT مناسب نیست.',
        ['این کتابخانه در Flutter و کامپایل AOT/web پشتیبانی نمی‌شود.', 'برای ابزارهای فقط VM کاربرد دارد.', 'به‌جای آن از build_runner و annotation استفاده کنید.'],
        String.raw`// فقط در Dart VM:
// import 'dart:mirrors';
// void main() {
//   var cls = reflectClass(String);
//   print(cls.simpleName);
// }
void main() {
  print('بازتاب قابل حمل در دارت محدود است');
}`,
        String.raw`بازتاب قابل حمل در دارت محدود است`,
        'کد production را به dart:mirrors وابسته نکنید.');

    add(785, 'Runtime Type Information', 'اطلاعات نوع در زمان اجرا با runtimeType، عملگرهای is/as و بررسی‌های نوع برای genericها در دسترس است.',
        ['runtimeType نوع واقعی شیء را می‌دهد.', 'is بررسی نوع و as تبدیل نوع است.', 'برای genericها در runtime اطلاعات محدودتر است.'],
        String.raw`void describe(Object value) {
  print(value.runtimeType);
  if (value is num) {
    print(value + 1);
  }
}

void main() {
  describe(5);
  describe('سلام');
}`,
        String.raw`int
6
String`,
        'از is و promotion استفاده کنید و به runtimeType برای منطق دامنه تکیه نکنید.');

    add(786, 'Constant Expressions', 'عبارت ثابت عبارتی است که مقدار آن در زمان کامپایل محاسبه می‌شود و می‌تواند در const استفاده شود.',
        ['عملیات محاسباتی، رشته‌ای و سازنده‌های const مجازند.', 'متغیرهای غیرconst در آن استفاده نمی‌شوند.', 'مقدار const در زمان اجرا قابل تغییر نیست.'],
        String.raw`const width = 3;
const height = 4;
const area = width * height;
const label = 'مساحت';
const message = label + ': ' + '12';

void main() {
  print(area);
  print(message);
}`,
        String.raw`12
مساحت: 12`,
        'از const برای مقادیر واقعاً ثابت و صرفه‌جویی در تخصیص استفاده کنید.');

    add(787, 'Compile-Time Evaluation', 'ارزیابی در زمان کامپایل محاسبات const و assertionها را قبل از اجرا انجام می‌دهد و خطاها را زودتر آشکار می‌کند.',
        ['مقدار const در برنامه ذخیره می‌شود.', 'خطای عبارت const در کامپایل دیده می‌شود.', 'کارهای سنگین runtime را به const منتقل نکنید.'],
        String.raw`const secondsPerDay = 24 * 60 * 60;
const appTitle = 'آموزش ' + 'دارت';

void main() {
  print(secondsPerDay);
  print(appTitle);
}`,
        String.raw`86400
آموزش دارت`,
        'محاسبات ثابت را const کنید اما کد را برای const غیرقابل خواندن نکنید.');

    add(788, 'Const Constructors', 'سازندهٔ const شیئی می‌سازد که همهٔ فیلدهایش final و مقداردهی آن‌ها در زمان کامپایل ممکن است.',
        ['کلاس باید همهٔ فیلدها final داشته باشد.', 'سازنده با const علامت می‌خورد.', 'برای استفاده در const باید آرگومان‌ها const باشند.'],
        String.raw`class Point {
  final int x;
  final int y;
  const Point(this.x, this.y);
}

void main() {
  const p = Point(2, 3);
  print(p.x + p.y);
}`,
        String.raw`5`,
        'برای value objectهای تغییرناپذیر از سازندهٔ const استفاده کنید.');

    add(789, 'Constant Objects', 'شیء ثابت نمونه‌ای است که با const ساخته شده و تغییرناپذیر است؛ نمونه‌های هم‌ارز const ممکن است یکی باشند.',
        ['const Point(1, 2) قابل تغییر نیست.', 'فیلدهای آن final هستند.', 'شناسهٔ همانندی برای نمونه‌های const یکسان یکی است.'],
        String.raw`class Point {
  final int x;
  final int y;
  const Point(this.x, this.y);
}

void main() {
  const a = Point(1, 2);
  const b = Point(1, 2);
  print(identical(a, b));
  print(a == b);
}`,
        String.raw`true
true`,
        'برای شیءهای ثابت، == و hashCode را در صورت نیاز پیاده‌سازی کنید.');

    add(790, 'Callable Objects', 'شیء قابل فراخوانی کلاسی است که متد call دارد و می‌توان نمونهٔ آن را مانند تابع صدا زد.',
        ['متد call با امضای دلخواه تعریف می‌شود.', 'نمونه را می‌توان به جای تابع پاس داد.', 'برای DSL یا تابع‌های پیکربندی‌شده مفید است.'],
        String.raw`class Multiplier {
  final int factor;
  Multiplier(this.factor);

  int call(int value) => value * factor;
}

void main() {
  var triple = Multiplier(3);
  print(triple(7));
  print(triple.call(4));
}`,
        String.raw`21
12`,
        'callable object را وقتی استفاده کنید که وضعیت و تابع باید با هم منتقل شوند.');

    add(791, 'noSuchMethod', 'متد noSuchMethod زمانی فراخوانی می‌شود که یک فراخوانی عضو ناموجود روی شیء با dynamic یا نقض اینترفیس رخ دهد.',
        ['برای پیاده‌سازی پروکسی پویا مفید است.', 'در کد نوع‌امن معمولاً لازم نیست.', 'باید Invocation را بررسی و خطای مناسب بدهد.'],
        String.raw`class Logger {
  @override
  dynamic noSuchMethod(Invocation invocation) {
    print('فراخوانی ناموجود: ' + invocation.memberName.toString());
    return null;
  }
}

void main() {
  dynamic logger = Logger();
  logger.info('سلام');
}`,
        String.raw`فراخوانی ناموجود: Symbol("info")`,
        'noSuchMethod را جایگزین طراحی نوع‌امن نکنید؛ فقط برای موارد خاص استفاده کنید.');

    add(792, 'Dynamic Invocation', 'فراخوانی پویا یعنی صدا زدن متد یا تابع بدون نوع ایستای مشخص در زمان کامپایل که با dynamic یا Function.apply انجام می‌شود.',
        ['dynamic بررسی نوع را به زمان اجرا می‌برد.', 'Function.apply برای فراخوانی با آرگومان‌های پویا است.', 'خطای نام یا نوع در runtime رخ می‌دهد.'],
        String.raw`int add(int a, int b) => a + b;

void main() {
  dynamic fn = add;
  print(fn(2, 3));
  Function apply = add;
  print(Function.apply(apply, [4, 5]));
}`,
        String.raw`5
9`,
        'dynamic را محدود نگه دارید و در مرزهای ورودی، نوع را بررسی کنید.');

    add(793, 'Operator Overloading', 'بازتعریف عملگر در دارت با تعریف متدهای خاص عملگر مانند +، -، == و [] در کلاس انجام می‌شود.',
        ['عملگرها متدهایی با نام ویژه‌اند.', '== باید با hashCode سازگار باشد.', 'همهٔ عملگرها قابل بازتعریف نیستند.'],
        String.raw`class Money {
  final int amount;
  const Money(this.amount);

  Money operator +(Money other) => Money(amount + other.amount);

  @override
  bool operator ==(Object other) => other is Money && other.amount == amount;

  @override
  int get hashCode => amount.hashCode;
}

void main() {
  var total = const Money(100) + const Money(50);
  print(total.amount);
  print(const Money(10) == const Money(10));
}`,
        String.raw`150
true`,
        'عملگر را فقط وقتی معنایش طبیعی است بازتعریف کنید.');

    add(794, 'Custom Operators', 'دارت امکان تعریف عملگرهای موجود با متدهایی مانند +، []، ~/ و unary - را می‌دهد اما افزودن عملگر جدید با نماد دلخواه پشتیبانی نمی‌شود.',
        ['عملگرهای قابل تعریف شامل +، -، *، /، %، <، []، [] = و == است.', 'unary - با operator -() تعریف می‌شود.', 'عملگر دلخواه باید به تابع یا متد نام‌دار تبدیل شود.'],
        String.raw`class Vector {
  final int x;
  final int y;
  const Vector(this.x, this.y);
  Vector operator +(Vector other) => Vector(x + other.x, y + other.y);
  Vector operator -() => Vector(-x, -y);
}

void main() {
  var v = const Vector(2, 3) + const Vector(1, 4);
  print(v.x + ',' + v.y.toString());
  var n = -v;
  print(n.x);
}`,
        String.raw`3,7
-3`,
        'عملگرهای سفارشی باید اصل شگفت‌زده‌نشدن را رعایت کنند.');

    add(795, 'Custom Iterables', 'Iterable سفارشی با گسترش IterableBase یا پیاده‌سازی Iterable و تعریف iterator ساخته می‌شود.',
        ['کلاس باید متد iterator برگرداند.', 'Iterable می‌تواند lazy باشد.', 'از Iterable.generate یا sync* ساده‌تر استفاده کنید.'],
        String.raw`class Countdown extends Iterable<int> {
  final int start;
  Countdown(this.start);

  @override
  Iterator<int> get iterator => List.generate(start, (i) => start - i).iterator;
}

void main() {
  print(Countdown(3).toList());
}`,
        String.raw`[3, 2, 1]`,
        'در صورت امکان از generator یا Iterable.generate به‌جای کلاس دستی استفاده کنید.');

    add(796, 'Iterators', 'Iterator شیئی است که پیمایش ترتیبی عناصر را با متد moveNext و getter current ممکن می‌کند.',
        ['moveNext به عنصر بعدی می‌رود و bool برمی‌گرداند.', 'current آخرین عنصر خوانده‌شده است.', 'پس از پایان، current نباید خوانده شود.'],
        String.raw`void main() {
  var iterator = [10, 20].iterator;
  while (iterator.moveNext()) {
    print(iterator.current);
  }
}`,
        String.raw`10
20`,
        'پیمایش دستی iterator را در کد دامنه کم نگه دارید و از for-in استفاده کنید.');

    add(797, 'Iterator Protocol', 'پروتکل Iterator قرارداد moveNext/current است و for-in و متدهای Iterable از آن استفاده می‌کنند.',
        ['iterator باید هر بار شیء جدید یا وضعیت تازه بدهد.', 'for-in تا false شدن moveNext ادامه می‌دهد.', 'نقض قرارداد باعث پیمایش نادرست می‌شود.'],
        String.raw`class RangeIterator implements Iterator<int> {
  int _current = 0;
  final int end;
  RangeIterator(this.end);

  @override
  int get current => _current;

  @override
  bool moveNext() {
    if (_current >= end) return false;
    _current++;
    return true;
  }
}

void main() {
  var it = RangeIterator(3);
  var out = <int>[];
  while (it.moveNext()) out.add(it.current);
  print(out);
}`,
        String.raw`[1, 2, 3]`,
        'در iterator دستی مرز پایان را دقیق و بدون off-by-one پیاده کنید.');

    add(798, 'Iterable Protocol', 'Iterable مجموعه‌ای از عناصر قابل پیمایش است که iterator، length، isEmpty و متدهای تبدیل مانند map و where را ارائه می‌دهد.',
        ['for-in روی Iterable کار می‌کند.', 'بسیاری از متدها lazy هستند.', 'Iterable می‌تواند بی‌نهایت باشد.'],
        String.raw`Iterable<int> naturals() sync* {
  var i = 0;
  while (true) {
    yield i++;
  }
}

void main() {
  print(naturals().take(4).toList());
}`,
        String.raw`[0, 1, 2, 3]`,
        'روی Iterable بی‌نهایت length یا toList بدون محدودیت صدا نزنید.');

    add(799, 'Lazy Iterables', 'Iterableهای lazy محاسبه را تا زمان مصرف عناصر به تعویق می‌اندازند و با map، where، take و generatorها ساخته می‌شوند.',
        ['map و where عناصر را فقط هنگام نیاز محاسبه می‌کنند.', 'این ویژگی برای جریان‌های بزرگ مفید است.', 'هر بار پیمایش ممکن است محاسبه را تکرار کند.'],
        String.raw`void main() {
  var calls = 0;
  Iterable<int> source() sync* {
    for (var i = 1; i <= 5; i++) {
      calls++;
      yield i;
    }
  }

  var doubled = source().map((x) => x * 2);
  print(calls);
  print(doubled.take(2).toList());
  print(calls);
}`,
        String.raw`0
[2, 4]
2`,
        'اگر نتیجهٔ lazy را چند بار مصرف می‌کنید، آن را در List ذخیره کنید.');

    add(800, 'Synchronous Generators', 'Generator همگام با sync* تعریف می‌شود و با yield عناصر یک Iterable را به‌صورت lazy تولید می‌کند.',
        ['تابع sync* باید Iterable برگرداند.', 'yield عنصر تولید می‌کند.', 'yield* عناصر یک Iterable دیگر را می‌ریزد.'],
        String.raw`Iterable<int> evenNumbers(int max) sync* {
  for (var i = 0; i <= max; i += 2) {
    yield i;
  }
}

void main() {
  print(evenNumbers(6).toList());
}`,
        String.raw`[0, 2, 4, 6]`,
        'برای تولید توالی‌های ساده generator را به لیست دستی ترجیح دهید.');

    add(801, 'Asynchronous Generators', 'Generator ناهمگام با async* تعریف می‌شود و Stream را با yield و await برای عناصر تولید می‌کند.',
        ['تابع async* باید Stream برگرداند.', 'yield عنصر async تولید می‌کند.', 'yield* استریم دیگری را ادغام می‌کند.'],
        String.raw`Stream<int> countAsync(int max) async* {
  for (var i = 1; i <= max; i++) {
    await Future<void>.delayed(Duration(milliseconds: 1));
    yield i;
  }
}

Future<void> main() async {
  await for (var value in countAsync(3)) {
    print(value);
  }
}`,
        String.raw`1
2
3`,
        'در consumer استریم، خطا و لغو اشتراک را مدیریت کنید.');

    add(802, 'Language Versioning', 'نسخهٔ زبان دارت در هر کتابخانه با کامنت @dart یا محدودهٔ SDK در pubspec تعیین می‌شود و رفتار زبان را تثبیت می‌کند.',
        ['کامنت // @dart=3.0 در ابتدای فایل نسخهٔ زبان را تعیین می‌کند.', 'environment.sdk در pubspec نسخهٔ SDK را محدود می‌کند.', 'نسخهٔ زبان روی فعال‌بودن ویژگی‌ها اثر دارد.'],
        String.raw`// @dart=3.0
void main() {
  var record = (name: 'Ali', age: 25);
  print(record.name);
}`,
        String.raw`Ali`,
        'نسخهٔ زبان را فقط با دلیل و آگاهی از سازگاری تغییر دهید.');

    add(803, 'Dart Language Specification', 'مشخصات زبان دارت سند رسمی نحو، معناشناسی، سیستم نوع و قواعد اجرای زبان است.',
        ['مرجع نهایی برای رفتار زبان و نوع‌هاست.', 'برای ویژگی‌های نسخه‌ای، spec همان نسخه را بخوانید.', 'در کنار آن مستندات راهنما و Effective Dart قرار دارد.'],
        String.raw`void main() {
  int add(int a, int b) => a + b;
  print(add(1, 2));
}`,
        String.raw`3`,
        'برای حل اختلاف رفتار، spec و مستندات نسخهٔ SDK خود را مرجع بگیرید.');
})();
