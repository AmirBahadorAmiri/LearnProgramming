(function () {
    const add = dartGroup('Dart Data Types');

    add(77, 'Dart Data Types', 'نوع داده مشخص می‌کند یک متغیر چه مقادیری و چه عملیاتی را می‌پذیرد و دارت مجموعه‌ای غنی از نوع‌های داخلی دارد.',
        ['نوع‌های پایه شامل int، double، String، bool و null هستند.', 'نوع‌های مجموعه‌ای مانند List، Set و Map بخشی از core هستند.', 'دارت نوع‌دهی ایستا و ایمن دارد.'],
        String.raw`void main() {
  int count = 3;
  String label = 'items';
  bool ready = true;
  print('$count $label $ready');
}`,
        String.raw`3 items true`,
        'انتخاب نوع درست بخش مهمی از طراحی برنامه است.');

    add(78, 'Built-in Types', 'دارت نوع‌های داخلی آماده‌ای برای اعداد، رشته‌ها، بولین، مجموعه‌ها، رکوردها و توابع ارائه می‌دهد.',
        ['همهٔ نوع‌ها زیرنوع Object هستند.', 'Null نیز نوع جداگانه دارد.', 'نوع‌های داخلی در dart:core تعریف شده‌اند.'],
        String.raw`void main() {
  final values = [42, 3.14, 'Dart', true, null];
  values.forEach(print);
}`,
        String.raw`42
3.14
Dart
true
null`,
        'شناخت نوع‌های داخلی پایهٔ استفادهٔ درست از کتابخانه‌هاست.');

    add(79, 'Numbers', 'دارت اعداد را با int برای صحیح، double برای اعشاری و num به‌عنوان نوع پایهٔ مشترک ارائه می‌کند.',
        ['int مقدار صحیح بدون اعشار نگه می‌دارد.', 'double مقدار اعشاری نگه می‌دارد.', 'num می‌تواند هر دو را بپذیرد.'],
        String.raw`void main() {
  int age = 20;
  double price = 12.5;
  num quantity = 3;
  print('$age $price $quantity');
}`,
        String.raw`20 12.5 3`,
        'برای محاسبات مالی دقت double را در نظر بگیرید و در صورت نیاز از decimal استفاده کنید.');

    add(80, 'int', 'نوع int برای اعداد صحیح در دارت استفاده می‌شود و روی پلتفرم‌های بومی معمولاً ۶۴ بیتی است.',
        ['می‌تواند مقادیر مثبت، منفی و صفر بگیرد.', 'عملگرهای // و % برای تقسیم صحیح و باقیمانده کاربرد دارند.', 'در JavaScript به دلیل محدودیت عددی ممکن است دقیقاً ۶۴ بیت نباشد.'],
        String.raw`void main() {
  int a = 17;
  int b = 5;
  print(a ~/ b);
  print(a % b);
}`,
        String.raw`3
2`,
        'برای تقسیم صحیح از ~/ استفاده کنید نه /.');

    add(81, 'double', 'نوع double برای اعداد اعشاری با دقت دوگانه به کار می‌رود و literals اعشاری به‌طور پیش‌فرض double هستند.',
        ['double می‌تواند مقادیر اعشاری و نماد علمی بگیرد.', 'مقادیر ویژه مانند infinity و NaN دارد.', 'با isNaN و isInfinite قابل بررسی است.'],
        String.raw`void main() {
  double ratio = 0.75;
  double total = 2.5e2;
  print(ratio);
  print(total);
}`,
        String.raw`0.75
250.0`,
        'برای مقایسهٔ اعداد اعشاری به دلیل خطای گرد کردن احتیاط کنید.');

    add(82, 'num', 'نوع num والد مشترک int و double است و متغیر از این نوع می‌تواند هر دو را نگه دارد.',
        ['num برای پارامترهایی که هم عدد صحیح و هم اعشاری می‌گیرند مفید است.', 'متدهایی مانند abs و round روی num موجود است.', 'برای استفاده از عملگرهای خاص int باید تبدیل کنید.'],
        String.raw`void main() {
  num value = 10;
  print(value);
  value = 2.5;
  print(value);
}`,
        String.raw`10
2.5`,
        'اگر نوع دقیق مهم است از int یا double صریح استفاده کنید.');

    add(83, 'Strings', 'رشته یا String دنباله‌ای از واحدهای کد UTF-16 است و برای متن به کار می‌رود.',
        ['رشته‌ها تغییرناپذیرند و با عملیات جدید رشتهٔ جدید می‌سازند.', 'با یک جفت تک‌نقل‌قول یا دونقل‌قول نوشته می‌شوند.', 'از درون‌یابی و قالب‌های چندخطی پشتیبانی می‌کنند.'],
        String.raw`void main() {
  String greeting = 'سلام';
  String name = 'دنیا';
  print('$greeting $name');
  print(greeting.length);
}`,
        String.raw`سلام دنیا
4`,
        'رشته‌ها را با String و متن چندخطی با سه‌نقل‌قول بنویسید.');

    add(84, 'bool', 'نوع bool تنها دو مقدار true و false دارد و در شرط‌ها و عملگرهای منطقی استفاده می‌شود.',
        ['حاصل مقایسه‌ها مقدار bool است.', 'عملگرهای &&، || و ! روی bool کار می‌کنند.', 'دارت برخلاف جاوااسکریپت مقادیر دیگر را truthy نمی‌داند.'],
        String.raw`void main() {
  bool isReady = true;
  bool isDone = 3 > 2;
  print(isReady && isDone);
  print(!isReady);
}`,
        String.raw`true
false`,
        'در دارت شرط باید حتماً bool باشد.');

    add(85, 'List', 'لیست دنباله‌ای مرتب از مقادیر هم‌نوع است که ممکن است رشدپذیر یا با طول ثابت باشد.',
        ['عناصر با اندیس از صفر دسترسی می‌یابند.', 'می‌تواند تکراری باشد.', 'با [] یا List<T> ساخته می‌شود.'],
        String.raw`void main() {
  List<String> fruits = ['apple', 'banana'];
  fruits.add('cherry');
  print(fruits[0]);
  print(fruits.length);
}`,
        String.raw`apple
3`,
        'برای مجموعه‌های بدون ترتیب و بدون تکرار از Set استفاده کنید.');

    add(86, 'Set', 'مجموعه یا Set مجموعه‌ای بدون عنصر تکراری و بدون تضمین ترتیب خاص است.',
        ['تکرار مقادیر نادیده گرفته می‌شود.', 'عملگرهای union، intersection و difference دارد.', 'در Dart به‌طور پیش‌فرض LinkedHashSet است و ترتیب درج را حفظ می‌کند.'],
        String.raw`void main() {
  Set<int> numbers = {1, 2, 2, 3};
  print(numbers.length);
  print(numbers.contains(2));
}`,
        String.raw`3
true`,
        'Set برای حذف تکراری‌ها و بررسی عضویت مناسب است.');

    add(87, 'Map', 'نقشه یا Map مجموعه‌ای از جفت‌های کلید و مقدار است که هر کلید فقط یک بار می‌آید.',
        ['به مقدارها با کلید دسترسی پیدا می‌کنید.', 'کلیدها نباید تکراری باشند.', 'Map<K, V> نوع کلید و مقدار را مشخص می‌کند.'],
        String.raw`void main() {
  Map<String, int> scores = {'Ali': 18, 'Sara': 20};
  print(scores['Ali']);
  scores['Ali'] = 19;
  print(scores);
}`,
        String.raw`18
{Ali: 19, Sara: 20}`,
        'برای دسترسی امن به کلید ناموجود از containsKey یا [] با مقدار پیش‌فرض استفاده کنید.');

    add(88, 'Records', 'رکورد یا Record مجموعه‌ای ثابت و سبک از چند مقدار است که می‌تواند فیلدهای مکانی یا نام‌دار داشته باشد.',
        ['رکورد در دارت ۳ اضافه شد و نوع آن anonymous است.', 'با پرانتز و کاما ساخته می‌شود.', 'برای برگرداندن چند مقدار از تابع مناسب است.'],
        String.raw`void main() {
  var user = (name: 'Ali', age: 20);
  print(user.name);
  print(user.age);
}`,
        String.raw`Ali
20`,
        'برای ساختارهای پیچیده‌تر و دارای متد از کلاس استفاده کنید.');

    add(89, 'Functions', 'در دارت تابع یک نوع کامل است و می‌توان آن را به متغیر، پارامتر و مقدار بازگشتی تبدیل کرد.',
        ['نوع تابع مانند int Function(int) نوشته می‌شود.', 'توابع می‌توانند نام‌دار یا بی‌نام باشند.', 'تابع‌ها هم شیء هستند و toString دارند.'],
        String.raw`int square(int x) => x * x;

void main() {
  int Function(int) operation = square;
  print(operation(6));
}`,
        String.raw`36`,
        'توابع مرتبه‌بالا در فصل توابع به‌تفصیل بررسی می‌شوند.');

    add(90, 'Runes', 'Runes دنباله‌ای از کدپوینت‌های یونیکد در رشته است و برای کار با کاراکترهای غیر BMP مفید است.',
        ['هر rune یک کدپوینت یونیکد است.', 'با runes روی String دسترسی دارید.', 'String.fromCharCode برای ساخت از کدپوینت استفاده می‌شود.'],
        String.raw`void main() {
  String text = 'A';
  print(text.runes.first);
  print(String.fromCharCode(65));
}`,
        String.raw`65
A`,
        'برای کاراکترهای گرافیکی ترکیبی از پکیج characters استفاده کنید.');

    add(91, 'Symbols', 'Symbol در دارت نامی منحصربه‌فرد برای متغیر، متد یا عملگر است و در reflection کاربرد دارد.',
        ['با #name یا Symbol("name") ساخته می‌شود.', 'برای reflection و کدهای پویا استفاده می‌شود.', 'در کد معمولی کمتر به آن نیاز دارید.'],
        String.raw`void main() {
  const Symbol symbol = #greet;
  print(symbol);
}`,
        String.raw`Symbol("greet")`,
        'reflection در Flutter به‌طور کامل پشتیبانی نمی‌شود.');

    add(92, 'Null', 'مقدار null نشان‌دهندهٔ نبود مقدار است و با sound null safety فقط در نوع‌های nullable مجاز است.',
        ['نوع nullable با ? نشان داده می‌شود.', 'دسترسی به اعضای null خطای runtime می‌دهد.', 'با ?? و ?. می‌توان null را مدیریت کرد.'],
        String.raw`void main() {
  String? name;
  print(name == null);
  print(name ?? 'ناشناس');
}`,
        String.raw`true
ناشناس`,
        'null را با null safety مدیریت کنید تا خطاهای ناخواسته کاهش یابد.');

    add(93, 'Object', 'Object نوع پایهٔ همهٔ اشیای غیرnullable در دارت است.',
        ['هر مقدار غیرnull زیرنوع Object است.', 'اعضای پایه مانند toString و hashCode دارد.', 'Object نمی‌تواند null بگیرد.'],
        String.raw`void main() {
  Object value = 'hello';
  print(value.toString());
  print(value.hashCode != 0);
}`,
        String.raw`hello
true`,
        'برای ذخیرهٔ مقادیر عمومی و امن از Object استفاده کنید.');

    add(94, 'Object?', 'نوع Object? می‌تواند هر مقدار از جمله null را نگه دارد و نوع پایهٔ nullableها است.',
        ['String? و int? زیرنوع Object? هستند.', 'برای دسترسی به اعضای خاص باید نوع را بررسی یا cast کرد.', 'در کد عمومی به‌جای dynamic امن‌تر است.'],
        String.raw`void main() {
  Object? value = null;
  print(value ?? 'خالی');
  value = 'متن';
  print(value is String);
}`,
        String.raw`خالی
true`,
        'قبل از استفاده از مقدار Object? نوع آن را با is بررسی کنید.');

    add(95, 'dynamic', 'نوع dynamic بررسی نوع را در زمان کامپایل دور می‌زند و امکان فراخوانی پویا را می‌دهد.',
        ['هر مقداری را می‌پذیرد.', 'خطاهای نوعی آن در زمان اجرا ظاهر می‌شوند.', 'کمک‌های analyzer را محدود می‌کند.'],
        String.raw`void main() {
  dynamic value = 'Dart';
  print(value.length);
  value = 42;
  print(value.isEven);
}`,
        String.raw`4
true`,
        'در صورت امکان از Object? یا ژنریک به‌جای dynamic استفاده کنید.');

    add(96, 'Never', 'نوع Never نشان می‌دهد یک تابع هرگز به‌طور عادی برنمی‌گردد؛ مثلاً همیشه خطا پرتاب می‌کند.',
        ['Never برای توابع throwکننده استفاده می‌شود.', 'analyzer می‌داند کد بعد از آن غیرقابل‌دسترس است.', 'زیرنوع همهٔ نوع‌ها است.'],
        String.raw`Never fail(String message) {
  throw StateError(message);
}

void main() {
  if (false) {
    fail('never');
  }
  print('Never returns');
}`,
        String.raw`Never returns`,
        'برای توابعی که همیشه استثنا می‌دهند Never دقیق‌تر از void است.');

    add(97, 'void', 'نوع void نشان می‌دهد یک تابع مقداری برنمی‌گرداند.',
        ['تابع void می‌تواند کار انجام دهد اما return با مقدار ندارد.', 'مقدار void قابل استفاده نیست.', 'در callbackها رایج است.'],
        String.raw`void log(String message) {
  print('LOG: $message');
}

void main() {
  log('شروع');
}`,
        String.raw`LOG: شروع`,
        'برای تابعی که همیشه خطا می‌دهد از Never استفاده کنید.');

    add(98, 'Type System', 'سیستم نوع دارت ایستا، قوی و دارای null safety است و نوع‌ها را در کامپایل بررسی می‌کند.',
        ['نوع‌ها در زمان کامپایل بررسی می‌شوند.', 'زیرتیپ‌ها و ژنریک‌ها بخشی از سیستم هستند.', 'null safety بخشی جدایی‌ناپذیر از سیستم نوع است.'],
        String.raw`int add(int a, int b) => a + b;

void main() {
  print(add(2, 3));
}`,
        String.raw`5`,
        'سیستم نوع به جلوگیری از خطاهای رایج کمک می‌کند.');

    add(99, 'Static Typing', 'نوع‌دهی ایستا یعنی نوع متغیرها در زمان کامپایل معلوم و بررسی می‌شود.',
        ['analyzer خطاهای نوع را قبل از اجرا نشان می‌دهد.', 'استنتاج نوع با static typing سازگار است.', 'کد سریع‌تر و ایمن‌تر می‌شود.'],
        String.raw`void main() {
  int count = 5;
  print(count + 2);
}`,
        String.raw`7`,
        'حتی وقتی از var استفاده می‌کنید نوع در کامپایل ثابت است.');

    add(100, 'Strong Typing', 'نوع‌دهی قوی یعنی تبدیل ضمنی نامناسب بین نوع‌ها انجام نمی‌شود و باید صریح عمل کنید.',
        ['String و int به‌طور خودکار به هم تبدیل نمی‌شوند.', 'تبدیل‌ها باید با parse، toString یا cast انجام شوند.', 'خطاهای پنهان کاهش می‌یابند.'],
        String.raw`void main() {
  int age = int.parse('25');
  print(age + 5);
}`,
        String.raw`30`,
        'برای تبدیل رشته به عدد از tryParse یا parse استفاده کنید.');

    add(101, 'Type Inference', 'استنتاج نوع یعنی کامپایلر نوع را از روی مقدار اولیه یا context تعیین می‌کند.',
        ['var و final از مقدار اولیه نوع می‌گیرند.', 'در لیست‌ها و ژنریک‌ها نوع عناصر استنتاج می‌شود.', 'نوع استنتاج‌شده دیگر تغییر نمی‌کند.'],
        String.raw`void main() {
  var values = [1, 2, 3];
  var name = 'Sara';
  print(values.length);
  print(name);
}`,
        String.raw`3
Sara`,
        'برای APIهای عمومی نوع صریح بنویسید تا قرارداد روشن باشد.');

    add(102, 'Runtime Type', 'نوع زمان اجرا نوع واقعی شیء در حافظه است که با runtimeType قابل مشاهده است.',
        ['runtimeType برای اشیای مختلف مقدار متفاوت برمی‌گرداند.', 'نوع استاتیک و نوع runtime می‌توانند متفاوت باشند.', 'برای بررسی دقیق نوع از is استفاده کنید.'],
        String.raw`void main() {
  Object value = 'Dart';
  print(value.runtimeType);
  print(42.runtimeType);
}`,
        String.raw`String
int`,
        'در منطق برنامه به‌جای مقایسهٔ رشته‌ای runtimeType از is بهره ببرید.');

    add(103, 'Type Checking', 'بررسی نوع یعنی اطمینان از اینکه یک مقدار در زمان اجرا یا کامپایل با نوع مورد انتظار سازگار است.',
        ['analyzer بررسی کامپایل انجام می‌دهد.', 'عملگر is بررسی زمان اجرا انجام می‌دهد.', 'Type promotion بعد از بررسی نوع فعال می‌شود.'],
        String.raw`void main() {
  Object value = 10;
  print(value is int);
  print(value is String);
}`,
        String.raw`true
false`,
        'با is بررسی کنید و سپس بدون cast از مقدار استفاده کنید.');

    add(104, 'Type Conversion', 'تبدیل نوع یعنی تغییر نوع یک مقدار به نوع دیگر به‌صورت صریح یا با متدهای تبدیل.',
        ['int.parse و double.parse رشته را به عدد تبدیل می‌کنند.', 'toString مقدار را به رشته تبدیل می‌کند.', 'toInt و toDouble روی اعداد اعشاری کار می‌کنند.'],
        String.raw`void main() {
  int count = int.parse('42');
  String text = count.toString();
  double value = 3.9;
  print('$count $text ' + value.toInt().toString());
}`,
        String.raw`42 42 3`,
        'تبدیل ناموفق رشته به عدد استثنا می‌دهد؛ با tryParse امن‌تر است.');

    add(105, 'Type Casting', 'cast نوع یک شیء را با عملگر as به نوع مشخصی تبدیل می‌کند و در صورت ناسازگاری خطا می‌دهد.',
        ['از as وقتی مطمئن هستید نوع واقعی درست است استفاده کنید.', 'cast نامعتبر استثنای TypeError می‌دهد.', 'برای نوع‌های ساده‌تر می‌توان از is استفاده کرد.'],
        String.raw`void main() {
  Object value = 'Dart';
  String text = value as String;
  print(text.length);
}`,
        String.raw`4`,
        'پیش از cast درست بودن نوع را بررسی کنید تا خطای runtime نگیرید.');

    add(106, 'Type Promotion', 'ارتقای نوع یعنی کامپایلر پس از بررسی موفق نوع، متغیر را در ادامهٔ بلوک با نوع دقیق‌تر می‌شناسد.',
        ['پس از if (x is String) نوع x به String ارتقا می‌یابد.', 'برای متغیرهای local و final بهتر کار می‌کند.', 'null check نیز نوع nullable را غیرnullable می‌کند.'],
        String.raw`void main() {
  Object value = 'hello';
  if (value is String) {
    print(value.toUpperCase());
  }
}`,
        String.raw`HELLO`,
        'از ارتقای نوع استفاده کنید تا cast اضافه لازم نباشد.');

    add(107, 'Type Tests', 'آزمون نوع با عملگرهای is و is! انجام می‌شود و نوع زمان اجرا را بررسی می‌کند.',
        ['is در صورت سازگاری true می‌دهد.', 'is! نتیجهٔ منفی test است.', 'روی null و نوع‌های ژنریک هم کار می‌کند.'],
        String.raw`void main() {
  num value = 5;
  print(value is int);
  print(value is double);
  print(value is! String);
}`,
        String.raw`true
false
true`,
        'آزمون نوع را قبل از cast یا دسترسی خاص انجام دهید.');

    add(108, 'is Operator', 'عملگر is بررسی می‌کند که آیا مقدار از یک نوع یا زیرنوع آن است و مقدار bool برمی‌گرداند.',
        ['اگر شیء سازگار با نوع باشد true می‌شود.', 'برای نوع‌های nullable هم کار می‌کند.', 'باعث ارتقای نوع در شرط می‌شود.'],
        String.raw`void main() {
  Object item = 'book';
  if (item is String) {
    print('Length: ' + item.length.toString());
  }
}`,
        String.raw`Length: 4`,
        'برای بررسی زیرنوع‌ها نیز is مناسب است.');

    add(109, 'is! Operator', 'عملگر is! نقیض is است و وقتی مقدار با نوع سازگار نباشد true برمی‌گرداند.',
        ['برای شرط‌های منفی خوانا است.', 'در صورت true ممکن است نوع نامعلوم بماند.', 'بعد از شرط منفی برای cast نیاز به بررسی یا as دارید.'],
        String.raw`void main() {
  Object value = 42;
  if (value is! String) {
    print('Not a string');
  }
}`,
        String.raw`Not a string`,
        'برای بررسی منفی از is! به‌جای !(x is T) استفاده کنید.');

    add(110, 'as Operator', 'عملگر as یک cast صریح انجام می‌دهد و نوع مورد انتظار را اعلام می‌کند.',
        ['اگر نوع واقعی سازگار نباشد TypeError رخ می‌دهد.', 'برای دسترسی به اعضای نوع خاص لازم است.', 'با is می‌توان امنیت cast را بررسی کرد.'],
        String.raw`void main() {
  dynamic value = 7;
  int number = value as int;
  print(number * 2);
}`,
        String.raw`14`,
        'تا حد امکان از as برای داده‌های ورودی نامطمئن استفاده نکنید.');

    add(111, 'Runtime Type Checks', 'بررسی نوع در زمان اجرا برای داده‌های پویا و اشیای عمومی لازم است و با is، as و runtimeType انجام می‌شود.',
        ['is امن‌ترین روش بررسی است.', 'as وقتی مطمئن هستیم کوتاه است.', 'runtimeType فقط برای نمایش یا اشکال‌زدایی مناسب است.'],
        String.raw`void describe(Object value) {
  if (value is int) {
    print('integer: $value');
  } else if (value is String) {
    print('string: $value');
  }
}

void main() {
  describe(10);
  describe('Dart');
}`,
        String.raw`integer: 10
string: Dart`,
        'برای چند نوع از switch الگو یا if/else with is استفاده کنید.');

    add(112, 'Type Safety', 'ایمنی نوع یعنی زبان تضمین می‌کند عملیات فقط روی مقادیر مجاز انجام شود و خطاهای نوعی زود کشف شوند.',
        ['Static typing، strong typing و null safety سه ستون ایمنی نوع‌اند.', 'از dynamic و castهای ناامن کم استفاده کنید.', 'نوع‌های nullable را صریح مدیریت کنید.'],
        String.raw`String? findName(bool found) {
  return found ? 'Ali' : null;
}

void main() {
  String name = findName(true) ?? 'ناشناس';
  print(name);
}`,
        String.raw`Ali`,
        'کد ایمن نوع، خطاهای زمان اجرا را به‌طور چشمگیری کم می‌کند.');
})();
