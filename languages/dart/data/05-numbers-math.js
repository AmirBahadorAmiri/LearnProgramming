(function () {
    const add = dartGroup('Dart Numbers and Math');

    add(113, 'Dart Numbers', 'دارت اعداد را با سه نوع num، int و double پوشش می‌دهد و عملیات ریاضی رایج را پشتیبانی می‌کند.',
        ['int برای اعداد صحیح و double برای اعشاری است.', 'num نوع مشترک هر دو است.', 'عملگرهای +، -، *، /، ~/ و % روی اعداد کار می‌کنند.'],
        String.raw`void main() {
  int a = 12;
  double b = 4.5;
  print(a + b);
  print(a * 2);
}`,
        String.raw`16.5
24`,
        'نوع عددی مناسب را بر اساس نیاز به اعشار انتخاب کنید.');

    add(114, 'Integer Numbers', 'اعداد صحیح یا int برای شمارش، اندیس و مقادیر بدون جزء اعشاری استفاده می‌شوند.',
        ['می‌توانند مثبت یا منفی باشند.', 'در دارت بومی ۶۴ بیتی هستند.', 'عملگر // برای تقسیم صحیح نیاز نیست و از ~/ استفاده می‌شود.'],
        String.raw`void main() {
  int count = -5;
  int total = count.abs();
  print(total);
  print(count.isNegative);
}`,
        String.raw`5
true`,
        'برای اندیس‌ها و شمارش از int استفاده کنید.');

    add(115, 'Double Numbers', 'اعداد اعشاری یا double برای اندازه‌گیری، نسبت و محاسبات پیوسته به کار می‌روند.',
        ['شامل بخش اعشاری هستند.', 'مقادیر خاص infinity و NaN دارند.', 'در محاسبات مالی ممکن است به دقت بیشتری نیاز باشد.'],
        String.raw`void main() {
  double price = 19.99;
  double tax = price * 0.09;
  print(tax.toStringAsFixed(2));
}`,
        String.raw`1.80`,
        'خروجی اعشاری را با toStringAsFixed برای نمایش کنترل کنید.');

    add(116, 'Numeric Literals', 'عدد ثابت یا numeric literal می‌تواند به شکل ده‌دهی، شانزده‌شانزدهی یا علمی نوشته شود.',
        ['پیشوند 0x برای شانزده‌شانزدهی است.', 'نماد e برای توان ده به کار می‌رود.', 'عدد اعشاری برای double و صحیح برای int است.'],
        String.raw`void main() {
  int hex = 0xFF;
  int binary = 0b1010;
  double big = 1.5e3;
  print(hex);
  print(binary);
  print(big);
}`,
        String.raw`255
10
1500.0`,
        'در نسخه‌های جدید دارت می‌توان برای خوانایی از جداکنندهٔ زیرخط مانند 1_000 استفاده کرد.');

    add(117, 'Number Operations', 'عملیات عددی شامل جمع، تفریق، ضرب، تقسیم، تقسیم صحیح و باقیمانده است.',
        ['تقسیم با / همیشه double می‌دهد.', 'تقسیم صحیح با ~/ نتیجهٔ int می‌دهد.', 'باقیمانده با % به دست می‌آید.'],
        String.raw`void main() {
  int a = 7;
  int b = 2;
  print(a + b);
  print(a / b);
  print(a ~/ b);
  print(a % b);
}`,
        String.raw`9
3.5
3
1`,
        'به نوع خروجی تقسیم دقت کنید.');

    add(118, 'Number Conversion', 'تبدیل بین انواع عددی با متدهایی مانند toInt، toDouble و toString انجام می‌شود.',
        ['toInt قسمت اعشاری را حذف می‌کند.', 'toDouble عدد صحیح را به اعشاری تبدیل می‌کند.', 'toString نمایش رشته‌ای می‌دهد.'],
        String.raw`void main() {
  double value = 3.8;
  print(value.toInt());
  print(3.toDouble());
  print(42.toString());
}`,
        String.raw`3
3.0
42`,
        'toInt گرد نمی‌کند و فقط بخش اعشاری را حذف می‌کند.');

    add(119, 'Integer Division', 'تقسیم صحیح با عملگر ~/ انجام می‌شود و نتیجه را به سمت صفر گرد می‌کند.',
        ['~/ نتیجه را int برمی‌گرداند.', 'برای اعداد مثبت مثل کف تقسیم است.', 'برای اعداد منفی به سمت صفر نزدیک می‌شود.'],
        String.raw`void main() {
  print(9 ~/ 2);
  print(-9 ~/ 2);
  print(9 / 2);
}`,
        String.raw`4
-4
4.5`,
        'در صورت نیاز به گرد کردن ریاضی از (a / b).floor() استفاده کنید.');

    add(120, 'Remainder Operator', 'عملگر باقیمانده یا % باقی‌ماندهٔ تقسیم صحیح را برمی‌گرداند.',
        ['برای بررسی زوج یا فرد بودن استفاده می‌شود.', 'نتیجهٔ آن در محدودهٔ مقسوم‌علیه است.', 'در اعداد منفی علامت مقسوم دارد.'],
        String.raw`void main() {
  int n = 17;
  print(n % 5);
  print(n.isOdd);
}`,
        String.raw`2
true`,
        'برای زوج/فرد بودن از isEven و isOdd نیز می‌توانید استفاده کنید.');

    add(121, 'Number Parsing', 'برای تبدیل رشته به عدد از int.parse، int.tryParse، double.parse و double.tryParse استفاده می‌شود.',
        ['parse در ورودی نامعتبر استثنا می‌دهد.', 'tryParse در صورت خطا null برمی‌گرداند.', 'برای ورودی کاربر tryParse امن‌تر است.'],
        String.raw`void main() {
  int? a = int.tryParse('42');
  double? b = double.tryParse('3.14');
  print(a);
  print(b);
  print(int.tryParse('abc'));
}`,
        String.raw`42
3.14
null`,
        'برای داده‌های خارجی همیشه از tryParse استفاده کنید.');

    add(122, 'Number Formatting', 'قالب‌بندی اعداد نمایش آن‌ها را با تعداد اعشار و جداکنندهٔ هزارگان کنترل می‌کند.',
        ['toStringAsFixed تعداد اعشار را تعیین می‌کند.', 'toStringAsPrecision تعداد ارقام معنادار را تنظیم می‌کند.', 'برای قالب‌بندی کامل‌تر از پکیج intl استفاده می‌شود.'],
        String.raw`void main() {
  double pi = 3.14159265;
  print(pi.toStringAsFixed(2));
  print(1234.toString());
}`,
        String.raw`3.14
1234`,
        'برای ارقام محلی و جداکنندهٔ هزارگان پکیج intl را بررسی کنید.');

    add(123, 'Number Comparison', 'مقایسهٔ اعداد با عملگرهای ==، !=، <، >، <= و >= انجام می‌شود.',
        ['نتیجهٔ مقایسه bool است.', 'compareTo برای ترتیب‌بندی مقدار منفی، صفر یا مثبت می‌دهد.', 'مقایسهٔ double با == به خطای اعشاری حساس است.'],
        String.raw`void main() {
  int a = 10;
  int b = 20;
  print(a < b);
  print(a.compareTo(b));
  print(a == 10);
}`,
        String.raw`true
-1
true`,
        'برای مقایسهٔ اعداد اعشاری از اختلاف کوچک یا toStringAsFixed استفاده کنید.');

    add(124, 'Dart Math Library', 'کتابخانهٔ dart:math توابع و ثابت‌های ریاضی رایج را برای شما فراهم می‌کند.',
        ['با import dart:math استفاده می‌شود.', 'شامل max، min، sqrt، pow و توابع مثلثاتی است.', 'می‌توان با as نام کتابخانه را کوتاه کرد.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.max(3, 7));
  print(math.sqrt(16));
}`,
        String.raw`7
4.0`,
        'برای دسترسی به اعضای کتابخانه از پیشوند as استفاده کنید.');

    add(125, 'Mathematical Constants', 'دارت ثابت‌هایی مانند pi، e و ln10 را در کتابخانهٔ math دارد.',
        ['pi نسبت محیط به قطر دایره است.', 'e پایهٔ لگاریتم طبیعی است.', 'ln2 و ln10 نیز در دسترس هستند.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.pi.toStringAsFixed(2));
  print(math.e.toStringAsFixed(2));
}`,
        String.raw`3.14
2.72`,
        'از ثابت‌های کتابخانه به‌جای نوشتن دستی عدد استفاده کنید.');

    add(126, 'Mathematical Functions', 'توابع ریاضی دارت شامل قدر مطلق، توان، ریشه، گرد کردن و توابع مثلثاتی است.',
        ['بیشتر آن‌ها در dart:math هستند.', 'بعضی مانند abs و round روی خود عدد هم متد دارند.', 'ورودی و خروجی ممکن است double باشد.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.pow(2, 8));
  print(math.sqrt(81));
  print((-5).abs());
}`,
        String.raw`256.0
9.0
5`,
        'برای توابع تخصصی‌تر کتابخانهٔ math را کامل بشناسید.');

    add(127, 'Absolute Values', 'قدر مطلق فاصلهٔ عدد از صفر را بدون علامت برمی‌گرداند.',
        ['متد abs روی int و double موجود است.', 'خروجی همیشه نامنفی است.', 'همان نوع عدد را حفظ می‌کند.'],
        String.raw`void main() {
  int a = -12;
  double b = -3.5;
  print(a.abs());
  print(b.abs());
}`,
        String.raw`12
3.5`,
        'برای محاسبهٔ فاصله بین دو عدد از (a - b).abs() استفاده کنید.');

    add(128, 'Minimum and Maximum', 'برای یافتن کوچک‌ترین یا بزرگ‌ترین مقدار از min یا max در dart:math استفاده می‌شود.',
        ['باید از یک کتابخانه import شود.', 'برای دو مقدار هم‌نوع کار می‌کند.', 'روی مجموعه‌ها می‌توانید reduce یا fold استفاده کنید.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.min(4, 9));
  print(math.max(4.5, 1.2));
}`,
        String.raw`4
4.5`,
        'برای بازه‌ها clamp نیز کنترل مقدار را ساده می‌کند.');

    add(129, 'Power and Exponentiation', 'توان با math.pow یا برای مربع با ضرب انجام می‌شود و همیشه نتیجهٔ num برمی‌گرداند.',
        ['math.pow(base, exponent) مقدار num می‌دهد.', 'برای توان صحیح می‌توانید خروجی را toInt کنید.', 'برای e به توان x از math.exp استفاده کنید.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.pow(2, 10));
  print(math.exp(1).toStringAsFixed(2));
}`,
        String.raw`1024.0
2.72`,
        'خروجی pow ممکن است double باشد حتی برای ورودی صحیح.');

    add(130, 'Square Root', 'ریشهٔ دوم با math.sqrt محاسبه می‌شود و ورودی منفی نتیجهٔ NaN می‌دهد.',
        ['خروجی همیشه double است.', 'برای ریشهٔ nام می‌توان از pow با توان کسری استفاده کرد.', 'با isNaN می‌توان ورودی نامعتبر را تشخیص داد.'],
        String.raw`import 'dart:math' as math;

void main() {
  print(math.sqrt(25));
  print(math.sqrt(-1).isNaN);
}`,
        String.raw`5.0
true`,
        'sqrt همیشه double برمی‌گرداند، حتی برای مربع کامل.');

    add(131, 'Rounding Numbers', 'گرد کردن اعداد در دارت با round، floor، ceil و truncate انجام می‌شود.',
        ['round به نزدیک‌ترین صحیح گرد می‌کند.', 'floor به پایین و ceil به بالا می‌رود.', 'truncate بخش اعشاری را حذف می‌کند.'],
        String.raw`void main() {
  double value = 4.6;
  print(value.round());
  print(value.floor());
  print(value.ceil());
  print(value.truncate());
}`,
        String.raw`5
4
5
4`,
        'round در نیمه‌ها معمولاً به سمت عدد زوج یا بالا رفتار مشخص دارد؛ از toStringAsFixed هم استفاده کنید.');

    add(132, 'Random Numbers', 'تولید عدد تصادفی با کلاس Random در dart:math انجام می‌شود و می‌توان دانهٔ آن را تعیین کرد.',
        ['Random() تصادفی سیستم‌عامل را می‌گیرد.', 'Random(seed) خروجی تکرارپذیر می‌دهد.', 'nextInt(max) عددی در بازهٔ صفر تا max منهای یک می‌دهد.'],
        String.raw`import 'dart:math';

void main() {
  var random = Random(7);
  int value = random.nextInt(10);
  print(value >= 0 && value < 10);
}`,
        String.raw`true`,
        'در تست‌ها از seed ثابت استفاده کنید تا خروجی تکرارپذیر باشد.');

    add(133, 'Trigonometric Functions', 'توابع مثلثاتی مانند sin، cos، tan و معکوس‌های آن‌ها در dart:math با ورودی رادیان در دسترس‌اند.',
        ['ورودی زاویه بر حسب رادیان است.', 'برای تبدیل درجه به رادیان در عدد pi ضرب کنید.', 'توابع معکوس asin، acos و atan هستند.'],
        String.raw`import 'dart:math' as math;

void main() {
  double angle = math.pi / 2;
  print(math.sin(angle).round());
  print(math.cos(0));
}`,
        String.raw`1
1.0`,
        'برای تبدیل درجه به رادیان: degree * pi / 180');
})();
