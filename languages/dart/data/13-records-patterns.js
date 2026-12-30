(function () {
    const add = dartGroup('Dart Records and Patterns');

    add(434, 'Dart Records', 'رکورد نوعی دادهٔ ترکیبی و تغییرناپذیر در دارت ۳ است که چند مقدار با نوع‌های مختلف را در یک مقدار واحد نگه می‌دارد.',
        ['رکورد با پرانتز و کاما ساخته می‌شود.', 'فیلدها می‌توانند موقعیتی یا نام‌دار باشند.', 'رکوردها مقدار (value) هستند نه شیء دارای هویت.'],
        String.raw`void main() {
  var user = ('Ali', 25);
  print(user.$1);
  print(user.$2);
}`,
        String.raw`Ali
25`,
        'رکورد برای برگرداندن چند مقدار از تابع بدون ساخت کلاس مناسب است.');

    add(435, 'Record Types', 'نوع رکورد با پرانتز و نوع فیلدها نوشته می‌شود؛ مثلاً (String, int) رکوردی با رشته و عدد صحیح است.',
        ['نحو: (int, String) یا ({String name, int age})', 'فیلدهای نام‌دار با {} مشخص می‌شوند.', 'نوع‌های متناظر باید دقیقاً سازگار باشند.'],
        String.raw`(String, int) pair() => ('Ali', 20);

void main() {
  var result = pair();
  print(result.$1 + ' ' + result.$2.toString());
}`,
        String.raw`Ali 20`,
        'نوع رکورد را در امضای تابع صریح بنویسید تا قرارداد روشن باشد.');

    add(436, 'Record Literals', 'رکورد با پرانتز و مقادیر جدا شده با کاما ساخته می‌شود و می‌تواند موقعیتی، نام‌دار یا ترکیبی باشد.',
        ['نحو: (1, 2) یا (name: Ali, age: 20)', 'یک رکورد تک‌عضوی با کامای انتهایی نوشته می‌شود.', 'رکورد خالی () نیز معتبر است.'],
        String.raw`void main() {
  var point = (x: 3, y: 4);
  var single = (42,);
  print(point.x);
  print(single.$1);
}`,
        String.raw`3
42`,
        'برای رکورد تک‌عضوی کامای انتهایی را فراموش نکنید.');

    add(437, 'Positional Fields', 'فیلدهای موقعیتی رکورد با اندیس $1، $2 و به همین ترتیب دسترسی می‌یابند و ترتیب آن‌ها بخشی از نوع است.',
        ['اندیس از ۱ شروع می‌شود.', 'ترتیب فیلدها در نوع رکورد اهمیت دارد.', 'می‌توان آن‌ها را با destructuring نام‌گذاری کرد.'],
        String.raw`void main() {
  var color = (255, 128, 0);
  print(color.$1);
  print(color.$1 + color.$2 + color.$3);
}`,
        String.raw`255
383`,
        'برای داده‌های هم‌نوع زیاد، فیلد نام‌دار خوانایی بیشتری دارد.');

    add(438, 'Named Fields', 'فیلدهای نام‌دار رکورد با نام در دسترس‌اند و ترتیب آن‌ها در نوع رکورد اهمیت ندارد.',
        ['با نام.Field دسترسی دارند.', 'نوع آن‌ها به شکل ({String name, int age}) است.', 'می‌توان موقعیتی و نام‌دار را ترکیب کرد.'],
        String.raw`void main() {
  var user = (name: 'Sara', age: 22);
  print(user.name);
  print(user.age);
  print(user);
}`,
        String.raw`Sara
22
(name: Sara, age: 22)`,
        'فیلدهای نام‌دار برای داده‌های چندفیلدی خواناترند.');

    add(439, 'Record Access', 'دسترسی به فیلدهای رکورد با $1 برای موقعیتی و نام فیلد برای نام‌دار انجام می‌شود.',
        ['رکوردها تغییرناپذیرند و فیلدها مقدار ثابت دارند.', 'دسترسی مستقیم سریع و بدون سربار است.', 'می‌توان رکورد را destructure کرد.'],
        String.raw`void main() {
  var result = (status: 200, body: 'ok');
  print(result.status);
  print(result.body);
  var (status: code, body: text) = result;
  print(code);
}`,
        String.raw`200
ok
200`,
        'برای رکوردهای پیچیده از destructuring استفاده کنید.');

    add(440, 'Record Types in Functions', 'توابع می‌توانند رکورد به‌عنوان پارامتر بگیرند یا رکورد برگردانند و نوع آن را در امضا مشخص کنند.',
        ['نوع بازگشتی می‌تواند رکورد نام‌دار باشد.', 'پارامتر رکوردی را می‌توان destructure کرد.', 'برای برگرداندن چند مقدار مفید است.'],
        String.raw`({int min, int max}) bounds(List<int> values) {
  values.sort();
  return (min: values.first, max: values.last);
}

void main() {
  var b = bounds([3, 1, 5]);
  print(b.min);
  print(b.max);
}`,
        String.raw`1
5`,
        'نام‌گذاری رکورد برگشتی به معناداری API کمک می‌کند.');

    add(441, 'Record Destructuring', 'تجزیهٔ رکورد مقادیر آن را در یک الگو به متغیرهای جداگانه تخصیص می‌دهد.',
        ['نحو: var (a, b) = tuple;', 'برای فیلدهای نام‌دار: var (name: n, age: a) = user;', 'می‌توان از final نیز استفاده کرد.'],
        String.raw`void main() {
  var (x, y) = (10, 20);
  print(x + y);
  var user = (name: 'Ali', age: 30);
  var (name: n, age: a) = user;
  print(n + ': ' + a.toString());
}`,
        String.raw`30
Ali: 30`,
        'destructuring کد دسترسی تکراری به $1 و $2 را حذف می‌کند.');

    add(442, 'Record Equality', 'برابری رکوردها بر اساس مقدار فیلدهاست و دو رکورد با فیلدهای برابر مساوی‌اند.',
        ['== فیلدها را تک‌تک مقایسه می‌کند.', 'برای رکوردهای تودرتو نیز مقایسه بازگشتی است.', 'رکوردهای با نام و ترتیب متفاوت نوع متفاوت دارند.'],
        String.raw`void main() {
  var a = (x: 1, y: 2);
  var b = (x: 1, y: 2);
  print(a == b);
  print(a == (1, 2));
}`,
        String.raw`true
false`,
        'رکورد نام‌دار با رکورد موقعیتی حتی با مقادیر یکسان برابر نیست.');

    add(443, 'Dart Patterns', 'الگوها ساختارهایی هستند که مقدارها را با شکل مورد انتظار تطبیق می‌دهند و می‌توانند داده را استخراج کنند.',
        ['الگو در switch، if-case و تخصیص استفاده می‌شود.', 'الگوها می‌توانند ثابت، متغیر، لیست، نقشه، رکورد یا شیء باشند.', 'تطبیق موفق مقادیر را در متغیرها می‌ریزد.'],
        String.raw`void main() {
  var value = (1, 2);
  if (value case (int a, int b)) {
    print(a + b);
  }
}`,
        String.raw`3`,
        'الگوها پایهٔ featureهای دارت ۳ برای پردازش ساختارمند داده‌اند.');

    add(444, 'Pattern Matching', 'تطبیق الگو مقدار را با ساختار الگو مقایسه می‌کند و در صورت موفقیت متغیرهای درون الگو را مقداردهی می‌کند.',
        ['switch، if-case و for-case از الگو استفاده می‌کنند.', 'ترتیب بررسی الگوها مهم است.', 'الگوهای ناموفق باعث ادامهٔ بررسی می‌شوند.'],
        String.raw`void main() {
  Object value = [1, 2, 3];
  switch (value) {
    case [int a, int b]:
      print(a + b);
    case List<int> list:
      print(list.length);
    default:
      print('other');
  }
}`,
        String.raw`3`,
        'الگوهای دقیق‌تر را قبل از الگوهای کلی‌تر قرار دهید.');

    add(445, 'Variable Patterns', 'الگوی متغیر مقداری را در متغیر جدید نام‌گذاری می‌کند و در صورت تطبیق آن را در دسترس قرار می‌دهد.',
        ['تغییرنامه با var یا final اعلام می‌شود.', 'نوع می‌تواند صریح باشد.', 'در switch case و destructuring کاربرد دارد.'],
        String.raw`void main() {
  Object value = 'Dart';
  if (value case String text) {
    print(text.length);
  }
}`,
        String.raw`4`,
        'الگوی متغیر با نوع، هم‌زمان تطبیق نوع و استخراج مقدار را انجام می‌دهد.');

    add(446, 'Constant Patterns', 'الگوی ثابت مقدار را با یک ثابت مانند عدد، رشته، bool یا const مقایسه می‌کند و در صورت برابری تطبیق می‌یابد.',
        ['می‌تواند عدد، رشته، null یا شیء const باشد.', 'در switch و if-case قابل استفاده است.', 'برابری با == سنجیده می‌شود.'],
        String.raw`void main() {
  int code = 404;
  switch (code) {
    case 200:
      print('ok');
    case 404:
      print('not found');
    default:
      print('other');
  }
}`,
        String.raw`not found`,
        'الگوهای ثابت در switch جایگزین تمیز caseهای قدیمی هستند.');

    add(447, 'Wildcard Patterns', 'الگوی _ هر مقداری را می‌پذیرد و آن را نادیده می‌گیرد و برای پوشش حالت پیش‌فرض یا بخش‌های بی‌اهمیت است.',
        ['_ هیچ متغیری نمی‌سازد.', 'در switch expression حالت پیش‌فرض است.', 'در destructuring برای رد کردن فیلد است.'],
        String.raw`void main() {
  var (first, _) = (10, 20);
  print(first);
  Object value = 'anything';
  print(switch (value) { _ => 'matched' });
}`,
        String.raw`10
matched`,
        'برای مقدار نادیده‌گرفته‌شده به‌جای نام بی‌معنا از _ استفاده کنید.');

    add(448, 'List Patterns', 'الگوی لیست با [] نوشته می‌شود و طول و عناصر یک لیست را با الگوهای درونی تطبیق می‌دهد.',
        ['[1, 2] فقط لیست دقیقاً دو عضوی را می‌پذیرد.', 'rest با ... باقی عناصر را می‌گیرد.', 'می‌تواند با شرط و when ترکیب شود.'],
        String.raw`void main() {
  List<int> values = [1, 2, 3];
  if (values case [int first, ...int rest]) {
    print(first);
    print(rest);
  }
}`,
        String.raw`1
[2, 3]`,
        'الگوی لیست برای پردازش دنباله‌ها و پیام‌های ساختارمند مفید است.');

    add(449, 'Map Patterns', 'الگوی نقشه با {} نوشته می‌شود و وجود کلیدها و تطبیق مقادیر آن‌ها را بررسی می‌کند.',
        ['{\"key\": value} وجود کلید و الگوی مقدار را بررسی می‌کند.', 'کلیدهای دیگر نادیده گرفته می‌شوند.', 'برای داده‌های JSONمانند مناسب است.'],
        String.raw`void main() {
  Map<String, Object> data = {'type': 'user', 'id': 7};
  if (data case {'type': 'user', 'id': int id}) {
    print(id);
  }
}`,
        String.raw`7`,
        'الگوی نقشه فقط کلیدهای ذکرشده را بررسی می‌کند نه کل محتوا را.');

    add(450, 'Record Patterns', 'الگوی رکورد با پرانتز فیلدهای رکورد را تطبیق و مقادیر آن‌ها را استخراج می‌کند.',
        ['فیلدهای موقعیتی با (a, b) تطبیق می‌یابند.', 'فیلدهای نام‌دار با (name: n, age: a) استخراج می‌شوند.', 'می‌توان از _ برای نادیده‌گرفتن استفاده کرد.'],
        String.raw`void main() {
  var point = (x: 3, y: 4);
  var (x: a, y: b) = point;
  print(a * b);
  if (point case (x: 3, y: int y)) {
    print(y);
  }
}`,
        String.raw`12
4`,
        'الگوهای رکورد برای کار با مقادیر برگشتی چندگانه بسیار رایج‌اند.');

    add(451, 'Object Patterns', 'الگوی شیء نوع شیء را بررسی و فیلدها یا getterهای آن را با نام استخراج می‌کند.',
        ['نحو: ClassName(field: pattern)', 'نوع شیء باید با ClassName سازگار باشد.', 'برای کلاس‌های داده‌ای و sealed classها مناسب است.'],
        String.raw`class User {
  final String name;
  final int age;
  User(this.name, this.age);
}

void main() {
  Object value = User('Sara', 21);
  if (value case User(name: var name, age: 21)) {
    print(name);
  }
}`,
        String.raw`Sara`,
        'الگوی شیء می‌تواند getter را هم بخواند نه فقط فیلد را.');

    add(452, 'Relational Patterns', 'الگوی رابطه‌ای مقدار را با عملگرهای <، <=، >، >= و == مقایسه می‌کند.',
        ['نحو: case > 10', 'فقط روی نوع‌های دارای مقایسه معتبر است.', 'در switch و if-case قابل استفاده است.'],
        String.raw`void main() {
  int score = 75;
  String grade = switch (score) {
    < 50 => 'F',
    >= 50 && < 70 => 'C',
    >= 70 => 'A',
  };
  print(grade);
}`,
        String.raw`A`,
        'الگوهای رابطه‌ای را می‌توان با && ترکیب کرد.');

    add(453, 'Logical Patterns', 'الگوی منطقی با &&، || و ! الگوها را ترکیب یا معکوس می‌کند.',
        ['&& هر دو طرف را تطبیق می‌دهد.', '|| یکی از دو طرف کافی است.', '! تطبیق را معکوس می‌کند.'],
        String.raw`void main() {
  int n = 12;
  String label = switch (n) {
    0 || 1 => 'کم',
    > 1 && < 100 => 'متوسط',
    _ => 'بزرگ',
  };
  print(label);
}`,
        String.raw`متوسط`,
        'پرانتز می‌تواند اولویت الگوهای منطقی را روشن کند.');

    add(454, 'AND Patterns', 'الگوی AND با && چند الگو را هم‌زمان تطبیق می‌دهد و همه باید موفق باشند.',
        ['برای ترکیب نوع و شرط مناسب است.', 'نحو: (int x) && (> 0)', 'در switch expression و statement کاربرد دارد.'],
        String.raw`void main() {
  Object value = 5;
  if (value case int x && > 0) {
    print('مثبت: ' + x.toString());
  }
}`,
        String.raw`مثبت: 5`,
        'الگوی AND راهی فشرده برای بررسی نوع و محدوده است.');

    add(455, 'OR Patterns', 'الگوی OR با || وقتی تطبیق می‌یابد که حداقل یکی از الگوها موفق باشد.',
        ['همهٔ شاخه‌ها باید متغیرهای یکسانی تعریف کنند.', 'نحو: 1 || 2 || 3', 'برای دسته‌بندی مقادیر مفید است.'],
        String.raw`void main() {
  String input = 'y';
  bool yes = switch (input) {
    'y' || 'yes' => true,
    _ => false,
  };
  print(yes);
}`,
        String.raw`true`,
        'در OR متغیرهای مشترک باید با نوع یکسان در هر دو شاخه باشند.');

    add(456, 'Null-Check Patterns', 'الگوی بررسی null با ? مقدار غیرnull را تطبیق و نوع آن را غیرnullable می‌کند.',
        ['نحو: case var value?', 'اگر مقدار null باشد تطبیق نمی‌یابد.', 'نوع استخراج‌شده غیرnullable است.'],
        String.raw`void printLength(String? text) {
  if (text case var value?) {
    print(value.length);
  }
}

void main() {
  printLength('Dart');
  printLength(null);
}`,
        String.raw`4`,
        'الگوی ? جایگزین بررسی دستی != null است.');

    add(457, 'Null-Assert Patterns', 'الگوی ادعای null با ! فرض می‌کند مقدار null نیست و در صورت null بودن خطای runtime می‌دهد.',
        ['نحو: value!', 'برای جایی است که مقدار قطعاً غیرnull است.', 'از آن کم استفاده کنید و بررسی null ترجیح دارد.'],
        String.raw`String? maybe(String? value) => value!;

void main() {
  print(maybe('ok'));
}`,
        String.raw`ok`,
        'در صورت شک از الگوی ? یا بررسی صریح استفاده کنید.');

    add(458, 'Cast Patterns', 'الگوی تبدیل نوع با as مقدار را به نوع مشخص تبدیل می‌کند و در صورت ناسازگاری خطا می‌دهد.',
        ['نحو: value as String', 'پس از تطبیق نوع می‌توان از آن استفاده کرد.', 'با is و if-case می‌توان تبدیل امن‌تری داشت.'],
        String.raw`void main() {
  Object value = 'text';
  var text = value as String;
  print(text.toUpperCase());
}`,
        String.raw`TEXT`,
        'اگر نوع قطعی نیست از الگوی نوع به‌جای as استفاده کنید.');

    add(459, 'Assignment Patterns', 'الگوی انتساب مقدار تطبیق‌شده را به متغیر موجود تخصیص می‌دهد نه متغیر جدید.',
        ['نحو: (a, b) = (b, a)', 'برای جابه‌جایی مقادیر بدون متغیر موقت مناسب است.', 'متغیرها باید قبلاً تعریف شده باشند.'],
        String.raw`void main() {
  int a = 1;
  int b = 2;
  (a, b) = (b, a);
  print('$a $b');
}`,
        String.raw`2 1`,
        'الگوی انتساب در عملگرهای چندگانه و به‌روزرسانی وضعیت مفید است.');

    add(460, 'Pattern Destructuring', 'تجزیهٔ الگو مقادیر ساختارهای پیچیده مانند رکورد، لیست، نقشه و شیء را در متغیرها باز می‌کند.',
        ['در اعلان var، تخصیص و switch کاربرد دارد.', 'می‌تواند تودرتو باشد.', 'نام‌گذاری معنادار خوانایی را بالا می‌برد.'],
        String.raw`void main() {
  var data = (name: 'Ali', scores: [18, 20]);
  var (name: name, scores: [first, second]) = data;
  print(name);
  print(first + second);
}`,
        String.raw`Ali
38`,
        'برای ساختارهای تودرتو، الگوهای تودرتو بنویسید.');

    add(461, 'Pattern Matching in Switch', 'switch با الگوها می‌تواند شکل داده را تشخیص دهد و مقادیر را در هر case استخراج کند.',
        ['case می‌تواند چند الگو و when داشته باشد.', 'در switch statement بدنه و in switch expression مقدار دارد.', 'ترتیب caseها از بالا به پایین است.'],
        String.raw`void main() {
  var shape = (kind: 'circle', radius: 2);
  switch (shape) {
    case (kind: 'circle', radius: int r):
      print('مساحت: ' + (3.14 * r * r).toString());
    default:
      print('نامشخص');
  }
}`,
        String.raw`مساحت: 12.56`,
        'الگوهای switch می‌توانند هم‌زمان نوع و ساختار را بررسی کنند.');

    add(462, 'Pattern Matching in If', 'عبارت if-case یک الگو را در شرط if تطبیق می‌دهد و در صورت موفقیت متغیرهای آن را در بدنه در دسترس می‌گذارد.',
        ['نحو: if (value case pattern) { ... }', 'می‌توان when را هم اضافه کرد.', 'جایگزین کوتاه switch برای یک شرط است.'],
        String.raw`void main() {
  Object value = 42;
  if (value case int n when n > 10) {
    print(n * 2);
  } else {
    print('no match');
  }
}`,
        String.raw`84`,
        'if-case برای شرایط ساده و switch برای چند حالت مناسب است.');

    add(463, 'Pattern Guards', 'بند when در الگوی switch شرط اضافی را بررسی می‌کند و فقط در صورت درست بودن آن الگو را می‌پذیرد.',
        ['بعد از الگو و قبل از => یا : می‌آید.', 'می‌تواند به متغیرهای استخراج‌شده دسترسی داشته باشد.', 'برای فیلتر مقدارها کاربرد دارد.'],
        String.raw`void main() {
  int age = 25;
  String group = switch (age) {
    int a when a < 13 => 'کودک',
    int a when a < 20 => 'نوجوان',
    _ => 'بزرگسال',
  };
  print(group);
}`,
        String.raw`بزرگسال`,
        'در switch statement از case pattern when condition استفاده کنید.');

    add(464, 'Exhaustive Switches', 'switch جامع همهٔ حالت‌های ممکن نوع را پوشش می‌دهد و کامپایلر نبود حالت را تشخیص می‌دهد.',
        ['برای sealed class و enum به‌طور خودکار بررسی می‌شود.', 'در switch expression پوشش کامل اجباری است.', 'با _ می‌توان حالت پیش‌فرض اضافه کرد.'],
        String.raw`sealed class Shape {}
class Circle extends Shape {}
class Square extends Shape {}

String name(Shape shape) => switch (shape) {
  Circle() => 'دایره',
  Square() => 'مربع',
};

void main() {
  print(name(Circle()));
}`,
        String.raw`دایره`,
        'switch جامع روی sealedها خطای فراموشی حالت جدید را در زمان کامپایل نشان می‌دهد.');

    add(465, 'Switch Expressions', 'switch expression یک expression کامل است که مقدار را با الگوها مقایسه و مقدار متناظر را برمی‌گرداند.',
        ['هر case با => به نتیجه متصل می‌شود.', 'در انتها نقطه‌ویرگول لازم است.', 'در expressionها مانند مقداردهی یا return قابل استفاده است.'],
        String.raw`void main() {
  String lang = 'dart';
  String tool = switch (lang) {
    'dart' => 'Flutter',
    'js' => 'React',
    _ => 'unknown',
  };
  print(tool);
}`,
        String.raw`Flutter`,
        'switch expression کد تبدیل‌های چندحالته را فشرده و ایمن می‌کند.');

    add(466, 'Sealed Classes', 'کلاس sealed کلاسی است که همهٔ زیرکلاس‌هایش در همان کتابخانه شناخته شده‌اند و اجازهٔ switch جامع می‌دهد.',
        ['با sealed class تعریف می‌شود.', 'زیرکلاس‌ها باید در همان کتابخانه باشند.', 'کامپایلر می‌داند همهٔ زیرنوع‌ها چه هستند.'],
        String.raw`sealed class Message {}
class TextMessage extends Message {
  final String text;
  TextMessage(this.text);
}
class ImageMessage extends Message {
  final String url;
  ImageMessage(this.url);
}

void main() {
  Message m = TextMessage('سلام');
  print(m is TextMessage);
}`,
        String.raw`true`,
        'sealed برای مدل‌سازی حالت‌ها و نتیجه‌ها عالی است.');

    add(467, 'Sealed Class Patterns', 'الگوها روی کلاس‌های sealed می‌توانند هر حالت را با نوع و فیلدهایش تطبیق دهند و switch جامع بنویسند.',
        ['الگوی Object با فیلدها داده را استخراج می‌کند.', 'کامپایلر همهٔ زیرکلاس‌های مستقیم را بررسی می‌کند.', 'برای پردازش AST، وضعیت UI و نتیجه‌ها رایج است.'],
        String.raw`sealed class Result {}
class Ok extends Result {
  final String value;
  Ok(this.value);
}
class Err extends Result {
  final String message;
  Err(this.message);
}

String render(Result r) => switch (r) {
  Ok(value: var v) => 'موفق: ' + v,
  Err(message: var m) => 'خطا: ' + m,
};

void main() {
  print(render(Ok('تمام')));
}`,
        String.raw`موفق: تمام`,
        'ترکیب sealed و الگوی شیء، پردازش امن و کامل را ممکن می‌کند.');
})();
