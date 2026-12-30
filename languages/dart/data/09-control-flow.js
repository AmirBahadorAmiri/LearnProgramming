(function () {
    const add = dartGroup('Dart Control Flow');

    add(207, 'Dart Control Flow', 'کنترل جریان تعیین می‌کند کد در چه ترتیب و شرایطی اجرا شود و شامل شرط‌ها، حلقه‌ها و پرش‌هاست.',
        ['if/else و switch تصمیم‌گیری می‌کنند.', 'حلقه‌ها مانند for و while تکرار را کنترل می‌کنند.', 'break، continue و return جریان را تغییر می‌دهند.'],
        String.raw`void main() {
  int score = 18;
  if (score >= 10) {
    print('قبول');
  } else {
    print('مردود');
  }
}`,
        String.raw`قبول`,
        'ساختار کنترل جریان را ساده و بدون تودرتویی زیاد نگه دارید.');

    add(208, 'If Statement', 'دستور if یک بلوک کد را در صورت درست بودن شرط بولین اجرا می‌کند.',
        ['شرط باید مقدار bool بدهد.', 'اگر شرط false باشد بلوک اجرا نمی‌شود.', 'می‌توان بلوک را با یک دستور ساده نوشت.'],
        String.raw`void main() {
  int temperature = 30;
  if (temperature > 25) {
    print('هوا گرم است');
  }
}`,
        String.raw`هوا گرم است`,
        'شرط را طوری بنویسید که خواندن آن آسان باشد.');

    add(209, 'If...Else', 'ساختار if/else در صورت نادرست بودن شرط، بلوک جایگزین را اجرا می‌کند.',
        ['یکی از دو مسیر اجرا می‌شود.', 'else اختیاری است.', 'شرط و بدنه با آکولاد واضح می‌شوند.'],
        String.raw`void main() {
  bool isLoggedIn = false;
  if (isLoggedIn) {
    print('خوش آمدید');
  } else {
    print('لطفاً وارد شوید');
  }
}`,
        String.raw`لطفاً وارد شوید`,
        'برای مقادیر ساده می‌توانید از عملگر شرطی ?: استفاده کنید.');

    add(210, 'Else If', 'زنجیرهٔ if/else if چند شرط را به‌ترتیب بررسی می‌کند و اولین شرط درست اجرا می‌شود.',
        ['ترتیب شرط‌ها مهم است.', 'در صورت درست بودن یک شرط بقیه بررسی نمی‌شوند.', 'else نهایی می‌تواند حالت پیش‌فرض را پوشش دهد.'],
        String.raw`void main() {
  int score = 75;
  if (score >= 90) {
    print('A');
  } else if (score >= 70) {
    print('B');
  } else {
    print('C');
  }
}`,
        String.raw`B`,
        'شرط‌های خاص‌تر را قبل از شرط‌های کلی‌تر بنویسید.');

    add(211, 'Nested If', 'if تودرتو یعنی یک دستور if درون بلوک if دیگر قرار می‌گیرد.',
        ['برای تصمیم‌های چندسطحی استفاده می‌شود.', 'تودرتویی زیاد خوانایی را کم می‌کند.', 'اغلب با && یا else if می‌توان ساده‌تر کرد.'],
        String.raw`void main() {
  int age = 20;
  bool hasTicket = true;
  if (age >= 18) {
    if (hasTicket) {
      print('ورود مجاز');
    }
  }
}`,
        String.raw`ورود مجاز`,
        'با ترکیب شرط‌ها از تودرتویی غیرضروری پرهیز کنید.');

    add(212, 'Conditional Expressions', 'عبارت شرطی ?: یک شرط را ارزیابی و یکی از دو مقدار را به‌عنوان expression برمی‌گرداند.',
        ['نتیجهٔ آن یک expression است نه statement.', 'برای مقدارهای کوتاه و ساده عالی است.', 'نوع دو شاخه باید سازگار باشد.'],
        String.raw`void main() {
  int age = 15;
  String label = age >= 18 ? 'بزرگسال' : 'نوجوان';
  print(label);
}`,
        String.raw`نوجوان`,
        'از تودرتو کردن زیاد ?: پرهیز کنید و از if/switch استفاده نمایید.');

    add(213, 'Switch Statement', 'دستور switch مقدار یک expression را با چند case مقایسه کرده و بدنهٔ متناظر را اجرا می‌کند.',
        ['هر case با break پایان می‌یابد یا از continue استفاده می‌شود.', 'caseها می‌توانند مقدار ثابت یا الگو باشند.', 'در Dart نیازی به fall-through نیست.'],
        String.raw`void main() {
  int day = 6;
  switch (day) {
    case 5:
      print('جمعه');
      break;
    case 6:
      print('شنبه');
      break;
    default:
      print('روز دیگر');
  }
}`,
        String.raw`شنبه`,
        'در Dart 3 برای مقادیر ساده switch expression خواناتر است.');

    add(214, 'Switch Cases', 'هر case در switch یک مقدار یا الگوی مورد انتظار را مشخص می‌کند و می‌تواند چند الگو را با کاما پوشش دهد.',
        ['caseها نباید با هم تکراری باشند.', 'می‌توان چند الگو را در یک case آورد.', 'default حالت باقی‌مانده را پوشش می‌دهد.'],
        String.raw`void main() {
  String grade = 'B';
  switch (grade) {
    case 'A':
    case 'B':
      print('عالی');
      break;
    default:
      print('سایر');
  }
}`,
        String.raw`عالی`,
        'ترتیب caseها بر خوانایی اثر دارد.');

    add(215, 'Switch Expressions', 'switch expression در دارت ۳ مقدار یک expression را برمی‌گرداند و بدنهٔ هر case با => نوشته می‌شود.',
        ['به endopt semicolon نیاز دارد.', 'تمام حالت‌ها باید پوشش داده شوند.', 'می‌تواند با الگوها و when ترکیب شود.'],
        String.raw`void main() {
  int day = 5;
  String name = switch (day) {
    5 => 'جمعه',
    6 => 'شنبه',
    _ => 'روز دیگر',
  };
  print(name);
}`,
        String.raw`جمعه`,
        'برای switch expressions همیشه حالت پیش‌فرض _ را در نظر بگیرید.');

    add(216, 'Switch Patterns', 'در switch می‌توان از الگوهای مختلف مانند عدد، رشته، رکورد، لیست و نوع استفاده کرد.',
        ['الگوها می‌توانند مقدار را destructure کنند.', 'الگوی _ هر مقداری را می‌پذیرد.', 'ترتیب الگوها از بالا به پایین بررسی می‌شود.'],
        String.raw`void main() {
  Object value = (1, 2);
  String result = switch (value) {
    (0, 0) => 'مبدأ',
    (int x, int y) => 'نقطه $x,$y',
    _ => 'نامشخص',
  };
  print(result);
}`,
        String.raw`نقطه 1,2`,
        'الگوهای خاص را قبل از الگوهای کلی قرار دهید.');

    add(217, 'Pattern Matching', 'تطبیق الگو مقدارها را با ساختار مورد انتظار مقایسه و در صورت تطابق متغیرها را استخراج می‌کند.',
        ['در switch، if-case و destructuring استفاده می‌شود.', 'الگو می‌تواند شرط when داشته باشد.', 'نتیجهٔ تطبیق موفق می‌تواند مقادیر را نام‌گذاری کند.'],
        String.raw`void main() {
  var point = (x: 3, y: 4);
  if (point case (x: int x, y: int y)) {
    print(x + y);
  }
}`,
        String.raw`7`,
        'از if-case برای تطبیق شرطی و استخراج مقدار استفاده کنید.');

    add(218, 'Exhaustiveness Checking', 'بررسی جامعیت تضمین می‌کند switch expression همهٔ حالت‌های ممکن نوع را پوشش دهد.',
        ['کامپایلر در صورت نبود حالت خطا می‌دهد.', 'برای sealed classها و enumها بسیار مفید است.', 'با _ می‌توان حالت پیش‌فرض اضافه کرد.'],
        String.raw`enum Color { red, green, blue }

void main() {
  Color color = Color.green;
  String label = switch (color) {
    Color.red => 'قرمز',
    Color.green => 'سبز',
    Color.blue => 'آبی',
  };
  print(label);
}`,
        String.raw`سبز`,
        'روی unionهای sealed، جامعیت را بدون default تضمین کنید.');

    add(219, 'Guard Clauses', 'بند when به الگو شرط اضافه می‌کند تا تطبیق فقط در صورت درستی شرط پذیرفته شود.',
        ['در switch expression و case استفاده می‌شود.', 'بعد از الگو و before => یا : می‌آید.', 'برای فیلتر عددی یا وضعیت مناسب است.'],
        String.raw`void main() {
  Object value = 42;
  String label = switch (value) {
    int n when n > 0 => 'مثبت',
    int n when n < 0 => 'منفی',
    int _ => 'صفر',
    _ => 'غیرعدد',
  };
  print(label);
}`,
        String.raw`مثبت`,
        'الگوهای دارای when باید قبل از الگوهای کلی‌تر بیایند.');

    add(220, 'Assert Statements', 'assert برای بررسی فرض‌های توسعه استفاده می‌شود و در حالت debug اجرا می‌گردد.',
        ['با dart run --enable-asserts فعال می‌شود.', 'در نسخهٔ production معمولاً غیرفعال است.', 'نباید برای اعتبارسنجی ورودی کاربر به کار رود.'],
        String.raw`void main() {
  int port = 8080;
  assert(port > 0 && port < 65536, 'پورت نامعتبر');
  print('پورت معتبر است');
}`,
        String.raw`پورت معتبر است`,
        'پیام assert را معنادار بنویسید تا اشکال‌زدایی سریع‌تر شود.');

    add(221, 'For Loop', 'حلقهٔ for با مقدار اولیه، شرط و گام تکرار، اجرای بلوک را کنترل می‌کند.',
        ['شرط قبل از هر تکرار بررسی می‌شود.', 'در صورت false بودن شرط حلقه پایان می‌یابد.', 'برای شمارش و پیمایش اندیس‌ها مناسب است.'],
        String.raw`void main() {
  for (int i = 1; i <= 5; i++) {
    print(i);
  }
}`,
        String.raw`1
2
3
4
5`,
        'در حلقه‌های ساده برای خوانایی متغیر شمارنده را i نام‌گذاری کنید.');

    add(222, 'For-In Loop', 'حلقهٔ for-in روی عناصر یک Iterable پیمایش انجام می‌دهد و نیازی به اندیس ندارد.',
        ['برای List، Set و Map.keys/values کاربرد دارد.', 'هر عنصر را در متغیر حلقه قرار می‌دهد.', 'تغییر مجموعه هنگام پیمایش ممنوع است.'],
        String.raw`void main() {
  final names = ['Ali', 'Sara', 'Reza'];
  for (final name in names) {
    print('سلام $name');
  }
}`,
        String.raw`سلام Ali
سلام Sara
سلام Reza`,
        'اگر به اندیس نیاز دارید از for کلاسیک یا indexed استفاده کنید.');

    add(223, 'While Loop', 'حلقهٔ while تا زمانی که شرط درست باشد بلوک را تکرار می‌کند و ممکن است هیچ بار اجرا نشود.',
        ['شرط قبل از هر اجرا بررسی می‌شود.', 'باید داخل حلقه وضعیت شرط تغییر کند تا پایان یابد.', 'برای ورودی نامشخص مناسب است.'],
        String.raw`void main() {
  int count = 3;
  while (count > 0) {
    print(count);
    count--;
  }
}`,
        String.raw`3
2
1`,
        'از حلقهٔ بی‌پایان ناخواسته با تغییر شرط جلوگیری کنید.');

    add(224, 'Do-While Loop', 'حلقهٔ do-while ابتدا بدنه را اجرا و سپس شرط را بررسی می‌کند؛ پس حداقل یک بار اجرا می‌شود.',
        ['مناسب برای منوها و ورودی‌هایی که حداقل یک بار باید انجام شوند.', 'شرط در پایان با while آید.', 'در صورت نیاز با break قابل خروج است.'],
        String.raw`void main() {
  int i = 0;
  do {
    print(i);
    i++;
  } while (i < 3);
}`,
        String.raw`0
1
2`,
        'در do-while نقطه‌ویرگول بعد از while شرط فراموش نشود.');

    add(225, 'Nested Loops', 'حلقهٔ تودرتو حلقه‌ای است که درون بدنهٔ حلقهٔ دیگری قرار دارد و برای داده‌های چندبعدی کاربرد دارد.',
        ['برای هر تکرار حلقهٔ بیرونی، حلقهٔ درونی کامل اجرا می‌شود.', 'پیچیدگی زمانی ضرب تعداد تکرارهاست.', 'برای خروج هم‌زمان از برچسب labels استفاده کنید.'],
        String.raw`void main() {
  for (int i = 1; i <= 2; i++) {
    for (int j = 1; j <= 2; j++) {
      print('$i-$j');
    }
  }
}`,
        String.raw`1-1
1-2
2-1
2-2`,
        'در مجموعه‌های تودرتو از برچسب برای شکستن هر دو حلقه استفاده کنید.');

    add(226, 'Break Statement', 'دستور break اجرای حلقه یا switch را فوراً متوقف می‌کند.',
        ['در حلقه از اولین تکرار خارج می‌شود.', 'در switch اجرای case را پایان می‌دهد.', 'در حلقه‌های تودرتو فقط از درونی‌ترین حلقه خارج می‌شود.'],
        String.raw`void main() {
  for (int i = 1; i <= 5; i++) {
    if (i == 3) break;
    print(i);
  }
}`,
        String.raw`1
2`,
        'برای خروج از حلقه‌های تودرتو از break برچسب‌دار استفاده کنید.');

    add(227, 'Continue Statement', 'دستور continue از تکرار فعلی می‌گذرد و حلقه را با تکرار بعدی ادامه می‌دهد.',
        ['در for، بخش گام تکرار اجرا می‌شود.', 'در while، شرط دوباره بررسی می‌شود.', 'در switch می‌تواند به case بعدی منتقل شود.'],
        String.raw`void main() {
  for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    print(i);
  }
}`,
        String.raw`1
3
5`,
        'continue را برای رد کردن شرایط خاص به‌کار ببرید.');

    add(228, 'Labels', 'برچسب نامی است که قبل از حلقه یا switch می‌آید و با break یا continue هدف‌گذاری می‌شود.',
        ['نحو آن label: for (...) است.', 'فقط برای حلقه‌ها و switch کاربرد دارد.', 'نام برچسب باید شناسهٔ معتبر باشد.'],
        String.raw`void main() {
  outer: for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 2; j++) {
      print('$i$j');
    }
  }
}`,
        String.raw`00
01
10
11`,
        'برچسب‌ها را فقط در حلقه‌های تودرتو و برای خوانایی بیشتر به کار ببرید.');

    add(229, 'Labeled Break', 'برچسب در break مشخص می‌کند از کدام حلقهٔ بیرونی خارج شوید.',
        ['break label; از حلقهٔ دارای آن برچسب خارج می‌شود.', 'برای شکستن هم‌زمان چند حلقه مفید است.', 'نام برچسب باید دقیقاً مطابق تعریف باشد.'],
        String.raw`void main() {
  outer: for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
      if (i == 1 && j == 1) break outer;
      print('$i$j');
    }
  }
}`,
        String.raw`00
01
10`,
        'برچسب نام‌دار معنادار مانند rows انتخاب کنید.');

    add(230, 'Labeled Continue', 'ادامهٔ برچسب‌دار با continue label; به تکرار بعدی حلقهٔ هدف پرش می‌کند.',
        ['بقیهٔ بدنهٔ حلقه‌های درونی اجرا نمی‌شود.', 'به تکرار بعدی حلقهٔ برچسب‌دار می‌رود.', 'در الگوریتم‌های جستجو مفید است.'],
        String.raw`void main() {
  outer: for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
      if (j == 1) continue outer;
      print('$i$j');
    }
  }
}`,
        String.raw`00
10
20`,
        'در صورت امکان حلقه را به منطق ساده‌تر تبدیل کنید.');

    add(231, 'Return Statement', 'دستور return یک تابع را پایان می‌دهد و در صورت وجود نوع بازگشتی مقدار را برمی‌گرداند.',
        ['تابع void معمولاً return بدون مقدار دارد.', 'کد بعد از return اجرا نمی‌شود.', 'برای خروج زودهنگام در شرط‌ها مناسب است.'],
        String.raw`String checkAge(int age) {
  if (age < 0) return 'نامعتبر';
  if (age < 18) return 'کودک';
  return 'بزرگسال';
}

void main() {
  print(checkAge(20));
}`,
        String.raw`بزرگسال`,
        'مسیرهای بازگشت را ساده نگه دارید تا تحلیل نوع درست کار کند.');

    add(232, 'Throw Statement', 'دستور throw یک استثنا یا خطا را ایجاد می‌کند و اجرای عادی را متوقف می‌سازد.',
        ['هر شیء را می‌توان throw کرد اما بهتر است Exception یا Error باشد.', 'با try/catch قابل مدیریت است.', 'پیام خطا را واضح و قابل فهم بنویسید.'],
        String.raw`void withdraw(int balance, int amount) {
  if (amount > balance) {
    throw Exception('موجودی کافی نیست');
  }
  print('برداشت انجام شد');
}

void main() {
  try {
    withdraw(100, 200);
  } catch (e) {
    print(e);
  }
}`,
        String.raw`Exception: موجودی کافی نیست`,
        'برای خطاهای دامنه از Exceptionهای اختصاصی استفاده کنید.');

    add(233, 'Yield Statement', 'yield در تابع مولد مقدار بعدی دنباله را تولید می‌کند و جریان تابع را متوقف و از سر می‌گیرد.',
        ['در تابع sync* از yield و در async* از yield استفاده می‌شود.', 'yield* دنبالهٔ دیگری را واگذار می‌کند.', 'فراخوانی مولد تا زمان پیمایش تنبل است.'],
        String.raw`Iterable<int> numbers() sync* {
  yield 1;
  yield 2;
  yield 3;
}

void main() {
  print(numbers().toList());
}`,
        String.raw`[1, 2, 3]`,
        'مولدها برای تولید داده‌های بزرگ به‌صورت تنبل مفیدند.');

    add(234, 'Dart Ranges', 'دارت عملگر بازهٔ داخلی ندارد؛ برای پیمایش بازه از for، Iterable.generate یا حلقهٔ عددی استفاده می‌شود.',
        ['در دارت می‌توانید از for (int i = start; i < end; i++) استفاده کنید.', 'Iterable.generate(count) دنبالهٔ ساده می‌سازد.', 'پکیج‌های جانبی کلاس Range دارند اما بخشی از زبان نیستند.'],
        String.raw`void main() {
  for (int i = 1; i <= 3; i++) {
    print(i);
  }
  print(Iterable.generate(3, (i) => i));
}`,
        String.raw`1
2
3
(0, 1, 2)`,
        'خروجی Iterable.generate در print با پرانتز نمایش داده می‌شود؛ برای لیست از toList استفاده کنید.');

    add(235, 'Collection Control Flow', 'دارت اجازه می‌دهد if، for و spread را درون literals مجموعه‌ها به کار ببرید.',
        ['ساخت لیست/نقشه را شرطی و پویا می‌کند.', 'در لیست، ست و نقشه کاربرد دارد.', 'کد را کوتاه‌تر و خوانا‌تر می‌سازد.'],
        String.raw`void main() {
  bool showAdmin = true;
  List<String> roles = [
    'user',
    if (showAdmin) 'admin',
  ];
  print(roles);
}`,
        String.raw`[user, admin]`,
        'از collection-if برای ساخت مجموعه‌های پویا استفاده کنید.');

    add(236, 'Collection If', 'collection-if یک عنصر یا مجموعه را بر اساس شرطی درون literal مجموعه قرار می‌دهد.',
        ['نحو: if (condition) element', 'می‌توان else هم اضافه کرد.', 'در نقشه برای درج جفت key/value استفاده می‌شود.'],
        String.raw`void main() {
  int age = 16;
  List<String> items = [
    'ticket',
    if (age >= 18) 'adult' else 'minor',
  ];
  print(items);
}`,
        String.raw`[ticket, minor]`,
        'collection-if جایگزین ساخت لیست سپس add کردن است.');

    add(237, 'Collection For', 'collection-for یک حلقه را درون literal مجموعه قرار می‌دهد تا عناصر تولید شوند.',
        ['نحو: for (var x in items) expression', 'می‌تواند با if همراه شود.', 'در نقشه برای ساخت entries کاربرد دارد.'],
        String.raw`void main() {
  List<int> doubled = [
    for (int i = 1; i <= 3; i++) i * 2,
  ];
  print(doubled);
}`,
        String.raw`[2, 4, 6]`,
        'collection-for کدهای map و add را فشرده می‌کند.');
})();
