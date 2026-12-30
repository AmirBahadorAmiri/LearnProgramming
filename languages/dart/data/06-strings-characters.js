(function () {
    const add = dartGroup('Dart Strings and Characters');

    add(134, 'Dart Strings', 'رشته‌ها در دارت اشیای تغییرناپذیر از نوع String هستند و برای نگهداری و پردازش متن استفاده می‌شوند.',
        ['رشته‌ها دنباله‌ای از کدهای UTF-16 هستند.', 'هر عملیات رشته‌ای رشتهٔ جدیدی برمی‌گرداند.', 'از درون‌یابی و رشته‌های خام پشتیبانی می‌کنند.'],
        String.raw`void main() {
  String message = 'سلام دارت';
  print(message);
  print(message.length);
}`,
        String.raw`سلام دارت
9`,
        'برای متن‌های طولانی و پویا از StringBuffer استفاده کنید.');

    add(135, 'String Literals', 'رشتهٔ ثابت یا literal با نقل‌قول تکی، دوتایی یا سه‌نقل‌قولی نوشته می‌شود.',
        ['نقل‌قول تکی و دوتایی معادل‌اند.', 'سه‌نقل‌قولی برای متن چندخطی است.', 'پیشوند r رشتهٔ خام می‌سازد.'],
        String.raw`void main() {
  String a = 'single';
  String b = "double";
  String c = '''multi
line''';
  print('$a $b');
  print(c);
}`,
        String.raw`single double
multi
line`,
        'در یک پروژه یک سبک نقل‌قول را انتخاب و حفظ کنید.');

    add(136, 'Single-Quoted Strings', 'رشته‌های تک‌نقل‌قولی رایج‌ترین شکل نوشتن متن در دارت هستند و درون آن‌ها می‌توان از دونقل‌قول استفاده کرد.',
        ['نقل‌قول تکی نیاز به escape ندارد مگر درون خودش.', 'درون‌یابی $var در آن کار می‌کند.', 'سبک پیشنهادی Effective Dart است.'],
        String.raw`void main() {
  String text = 'He said "hi"';
  print(text);
}`,
        String.raw`He said "hi"`,
        'برای درج نقل‌قول تکی داخل رشته از \\ استفاده کنید یا از دوتایی استفاده کنید.');

    add(137, 'Double-Quoted Strings', 'رشته‌های دونقل‌قولی برای متنی که شامل نقل‌قول تکی است راحت‌ترند و همان قابلیت‌های String را دارند.',
        ['می‌توان بدون escape نقل‌قول تکی داشت.', 'درون‌یابی و escape یکسان است.', 'استفادهٔ آن با سبک تیمی باید سازگار باشد.'],
        String.raw`void main() {
  String text = "It's Dart";
  print(text);
}`,
        String.raw`It's Dart`,
        'معنای رشته‌های تک و دونقل‌قولی یکی است.');

    add(138, 'Multiline Strings', 'رشتهٔ چندخطی با سه نقل‌قول تکی یا دوتایی نوشته می‌شود و خطوط جدید را حفظ می‌کند.',
        ['همهٔ کاراکترهای بین نقل‌قول‌ها بخشی از رشته‌اند.', 'می‌توان با trimIndent یا trim فاصله‌های اضافه را حذف کرد.', 'درون‌یابی هم پشتیبانی می‌شود.'],
        String.raw`void main() {
  String text = '''
Hello
Dart''';
  print(text);
  print(text.contains('Dart'));
}`,
        String.raw`Hello
Dart
true`,
        'از رشته‌های چندخطی برای متن‌های خوانا و توضیحات استفاده کنید.');

    add(139, 'Raw Strings', 'رشتهٔ خام با پیشوند r نوشته می‌شود و escape و درون‌یابی در آن تفسیر نمی‌شود.',
        ['برای مسیر فایل‌ها و regex مناسب است.', 'در آن \\n به‌صورت دو کاراکتر باقی می‌ماند.', 'درون‌یابی $ هم غیرفعال است.'],
        String.raw`void main() {
  String path = r'C:\temp\file.txt';
  print(path);
  print(r'$name');
}`,
        String.raw`C:\temp\file.txt
$name`,
        'برای الگوهای regex بدون نیاز به escape مضاعف از raw string استفاده کنید.');

    add(140, 'String Interpolation', 'درون‌یابی رشته اجازه می‌دهد مقدار متغیر یا عبارت را مستقیماً درون رشته قرار دهید.',
        ['با $name مقدار متغیر درج می‌شود.', 'برای عبارت‌ها آکولاد بعد از $ می‌آید.', 'در رشته‌های خام غیرفعال است.'],
        String.raw`void main() {
  String name = 'Sara';
  int age = 22;
  print('$name is $age years old');
  print('Next year: ' + (age + 1).toString());
}`,
        String.raw`Sara is 22 years old
Next year: 23`,
        'نام متغیر را بعد از $ بدون فاصله بنویسید.');

    add(141, 'String Concatenation', 'چسباندن رشته‌ها با عملگر + یا قرار دادن کنار هم انجام می‌شود.',
        ['عملگر + دو رشته را ترکیب می‌کند.', 'رشته‌های ثابت کنار هم خودکار ترکیب می‌شوند.', 'در حلقه‌ها StringBuffer کارآمدتر است.'],
        String.raw`void main() {
  String first = 'Hello';
  String second = 'World';
  print(first + ' ' + second);
  print('Dart' 'Course');
}`,
        String.raw`Hello World
DartCourse`,
        'در حلقه‌های طولانی از StringBuffer استفاده کنید تا کپی‌های اضافه ساخته نشود.');

    add(142, 'String Length', 'طول رشته با ویژگی length برابر تعداد واحدهای کد UTF-16 است.',
        ['length یک int برمی‌گرداند.', 'برای رشته‌های فارسی و ایموجی ممکن است تعداد کاراکترها متفاوت باشد.', 'رشتهٔ خالی طول صفر دارد.'],
        String.raw`void main() {
  String text = 'Dart';
  print(text.length);
  print(''.length);
}`,
        String.raw`4
0`,
        'برای شمارش کاراکترهای بینایی از پکیج characters استفاده کنید.');

    add(143, 'String Indexing', 'دسترسی به کاراکترهای رشته با codeUnitAt یا substring انجام می‌شود زیرا عملگر [] روی String وجود ندارد.',
        ['codeUnitAt یک کد UTF-16 برمی‌گرداند.', 'substring بازه‌ای از رشته را برمی‌گرداند.', 'اندیس از صفر شروع می‌شود.'],
        String.raw`void main() {
  String text = 'Dart';
  print(text.codeUnitAt(0));
  print(text.substring(1, 3));
}`,
        String.raw`68
ar`,
        'برای کاراکترهای یونیکد پیشرفته از runes یا characters استفاده کنید.');

    add(144, 'String Access', 'برای دسترسی به بخش‌های رشته از متدهایی مانند substring، codeUnitAt و split استفاده می‌شود.',
        ['substring(start, end) بخش مشخص را برمی‌گرداند.', 'startsWith و endsWith ابتدا و انتها را بررسی می‌کنند.', 'indexOf محل زیررشته را پیدا می‌کند.'],
        String.raw`void main() {
  String text = 'Dart programming';
  print(text.substring(0, 4));
  print(text.startsWith('Dart'));
}`,
        String.raw`Dart
true`,
        'اندیس پایانی در substring شامل خود کاراکتر نمی‌شود.');

    add(145, 'String Comparison', 'مقایسهٔ رشته‌ها با == برای برابری و با compareTo برای ترتیب لغوی انجام می‌شود.',
        ['== به بزرگی و کوچکی حروف حساس است.', 'compareTo مقدار منفی، صفر یا مثبت برمی‌گرداند.', 'برای مقایسهٔ غیرحساس به حروف کوچک و بزرگ، هر دو را lowercase کنید.'],
        String.raw`void main() {
  String a = 'apple';
  String b = 'banana';
  print(a == b);
  print(a.compareTo(b) < 0);
}`,
        String.raw`false
true`,
        'برای مقایسهٔ غیرحساس از toLowerCase استفاده کنید.');

    add(146, 'String Methods', 'کلاس String متدهای زیادی برای جستجو، تغییر، تقسیم و تبدیل متن دارد.',
        ['متدهایی مانند contains، replaceAll، split، trim و toUpperCase.', 'همهٔ آن‌ها رشتهٔ جدید برمی‌گردانند.', 'می‌توان متدها را زنجیره‌ای فراخوانی کرد.'],
        String.raw`void main() {
  String text = '  hello dart  ';
  String result = text.trim().toUpperCase();
  print(result);
  print(result.contains('DART'));
}`,
        String.raw`HELLO DART
true`,
        'زنجیره‌سازی متدها کد را خوانا می‌کند اما خطوط طولانی را بشکنید.');

    add(147, 'String Properties', 'ویژگی‌های مفید رشته شامل length، runes، codeUnits و isEmpty هستند.',
        ['isEmpty و isNotEmpty بررسی خالی بودن را ساده می‌کنند.', 'codeUnits دنبالهٔ واحدهای UTF-16 را می‌دهد.', 'runes دنبالهٔ کدپوینت‌ها را می‌دهد.'],
        String.raw`void main() {
  String text = 'Dart';
  print(text.isEmpty);
  print(text.codeUnits.length);
  print(text.runes.length);
}`,
        String.raw`false
4
4`,
        'برای متن فارسی رایج، length و runes ممکن است یکسان باشند اما برای ایموجی متفاوت‌اند.');

    add(148, 'String Manipulation', 'دستکاری رشته شامل تغییر حروف، حذف فاصله، جایگزینی و ترکیب است.',
        ['toUpperCase و toLowerCase حروف را تغییر می‌دهند.', 'trim فاصله‌های ابتدا و انتها را حذف می‌کند.', 'padLeft و padRight طول را تنظیم می‌کنند.'],
        String.raw`void main() {
  String name = ' dart ';
  print(name.trim().toUpperCase());
  print('7'.padLeft(3, '0'));
}`,
        String.raw`DART
007`,
        'رشته‌ها تغییرناپذیرند؛ نتیجهٔ هر متد را در متغیر جدید نگه دارید.');

    add(149, 'String Replacement', 'جایگزینی متن با replaceAll، replaceFirst و replaceRange انجام می‌شود.',
        ['replaceAll همهٔ رخدادها را جایگزین می‌کند.', 'replaceFirst فقط اولین رخداد را عوض می‌کند.', 'replaceRange بازهٔ مشخصی را جایگزین می‌کند.'],
        String.raw`void main() {
  String text = 'I like cats and cats';
  print(text.replaceAll('cats', 'dogs'));
  print(text.replaceFirst('cats', 'dogs'));
}`,
        String.raw`I like dogs and dogs
I like dogs and cats`,
        'برای جایگزینی الگوهای پیچیده از RegExp استفاده کنید.');

    add(150, 'String Splitting', 'تقسیم رشته با split بر اساس جداکننده یا الگوی regex انجام می‌شود و لیستی از زیررشته‌ها می‌دهد.',
        ['split یک List<String> برمی‌گرداند.', 'جداکننده می‌تواند رشته یا RegExp باشد.', 'با splitMapJoin می‌توان هم‌زمان تبدیل انجام داد.'],
        String.raw`void main() {
  String csv = 'Ali,Sara,Reza';
  List<String> names = csv.split(',');
  print(names);
  print(names.length);
}`,
        String.raw`[Ali, Sara, Reza]
3`,
        'در صورت خالی بودن بخش‌ها، split ممکن است رشته‌های خالی هم تولید کند.');

    add(151, 'String Trimming', 'trim فاصله‌ها و کاراکترهای سفید ابتدا و انتهای رشته را حذف می‌کند.',
        ['trimLeft فقط ابتدا و trimRight فقط انتها را پاک می‌کند.', 'کاراکترهای newline و tab هم حذف می‌شوند.', 'رشتهٔ اصلی تغییر نمی‌کند.'],
        String.raw`void main() {
  String raw = '  hello  ';
  print('[' + raw.trim() + ']');
  print('[' + raw.trimLeft() + ']');
}`,
        String.raw`[hello]
[hello  ]`,
        'ورودی کاربر را همیشه trim کنید.');

    add(152, 'String Searching', 'جستجو در رشته با contains، indexOf، lastIndexOf و startsWith انجام می‌شود.',
        ['indexOf اندیس اولین رخداد یا -1 برمی‌گرداند.', 'contains وجود زیررشته را به‌صورت bool می‌دهد.', 'startsWith و endsWith ابتدا و انتها را بررسی می‌کنند.'],
        String.raw`void main() {
  String text = 'Dart is fun';
  print(text.contains('fun'));
  print(text.indexOf('is'));
  print(text.indexOf('Java'));
}`,
        String.raw`true
5
-1`,
        'برای جستجوی الگو از RegExp و firstMatch استفاده کنید.');

    add(153, 'String Substrings', 'زیررشته بخش پیوسته‌ای از رشته است که با substring یا slice استخراج می‌شود.',
        ['substring(start, end) بین دو اندیس برمی‌گرداند.', 'اگر end حذف شود تا انتها می‌رود.', 'اندیس end خارج از محدوده خطا می‌دهد.'],
        String.raw`void main() {
  String text = 'programming';
  print(text.substring(0, 4));
  print(text.substring(4));
}`,
        String.raw`prog
ramming`,
        'برای بررسی اندیس‌ها از length و شرط استفاده کنید.');

    add(154, 'String Conversion', 'تبدیل رشته با toString، parse و toUpperCase و متدهای عددی انجام می‌شود.',
        ['عدد را می‌توان با toString به رشته تبدیل کرد.', 'رشتهٔ عددی با int.parse یا double.parse به عدد تبدیل می‌شود.', 'رشته‌ها را می‌توان به کدهای عددی تبدیل کرد.'],
        String.raw`void main() {
  int number = 42;
  String text = number.toString();
  int back = int.parse(text);
  print(text + ' / ' + (back + 1).toString());
}`,
        String.raw`42 / 43`,
        'تبدیل نامعتبر در parse استثنا می‌دهد؛ tryParse امن‌تر است.');

    add(155, 'String Formatting', 'قالب‌بندی رشته شامل تنظیم عرض، اعشار و ساخت خروجی منظم است.',
        ['padLeft و padRight برای تراز کردن هستند.', 'toStringAsFixed برای اعداد اعشاری است.', 'برای الگوهای پیشرفته‌تر پکیج intl یا sprintf را بررسی کنید.'],
        String.raw`void main() {
  String name = 'Ali';
  double score = 18.5;
  print(name.padRight(6) + score.toStringAsFixed(1));
}`,
        String.raw`Ali   18.5`,
        'برای خروجی جدولی، عرض ستون‌ها را با padRight یکسان کنید.');

    add(156, 'Escape Characters', 'کاراکترهای escape با بک‌اسلش نوشته می‌شوند تا کاراکترهای خاص مانند newline و tab را نمایش دهند.',
        ['\\n خط جدید و \\t تب است.', 'برای خود بک‌اسلش از \\\\ و برای نقل‌قول از \\ استفاده می‌شود.', 'در raw string پیشوند r تفسیر escape را غیرفعال می‌کند.'],
        String.raw`void main() {
  print('Line1\nLine2');
  print('Tab\there');
  print('Quote: \'ok\'');
}`,
        String.raw`Line1
Line2
Tab	here
Quote: 'ok'`,
        'در نمایش خروجی، tab ممکن است به‌صورت فاصله دیده شود.');

    add(157, 'Unicode Strings', 'دارت از یونیکد پشتیبانی می‌کند و رشته‌ها کدهای UTF-16 را نگهداری می‌کنند.',
        ['می‌توان کاراکترها را با \\u یا \\u{...} نوشت.', 'کاراکترهای خارج از BMP دو واحد کد اشغال می‌کنند.', 'runes کدپوینت واقعی را می‌دهد.'],
        String.raw`void main() {
  String smile = '\u{1F600}';
  print(smile.runes.length);
  print('A'.runes.first);
}`,
        String.raw`1
65`,
        'برای پردازش کاراکترهای گرافیکی از پکیج characters استفاده کنید.');

    add(158, 'Runes', 'Runes نمایش کدپوینت‌های یونیکد رشته است و برای کاراکترهای خارج از محدودهٔ BMP ضروری است.',
        ['هر rune یک عدد صحیح کدپوینت است.', 'ویژگی runes یک Iterable<int> برمی‌گرداند.', 'با String.fromCharCode می‌توان از کدپوینت رشته ساخت.'],
        String.raw`void main() {
  String text = '\u{1F44B}';
  print(text.runes.first);
  print(text.runes.length);
}`,
        String.raw`128075
1`,
        'length برای ایموجی ممکن است ۲ باشد در حالی که runes.length برابر ۱ است.');

    add(159, 'Characters', 'کاراکتر بینایی یک نماد متنی کامل است که ممکن است از چند کدپوینت ساخته شود.',
        ['دارت به‌صورت داخلی کلاس Characters ندارد و از پکیج استفاده می‌کند.', 'مثال: حرف با ترکیب اعراب از چند کدپوینت ساخته می‌شود.', 'شمارش کاراکترهای واقعی با characters انجام می‌شود.'],
        String.raw`void main() {
  String text = 'سلام';
  print(text.runes.length);
  print(text.length);
}`,
        String.raw`4
4`,
        'برای متن‌های دارای اعراب و ایموجی از پکیج characters استفاده کنید.');

    add(160, 'Characters Package', 'پکیج characters کلاس Characters را فراهم می‌کند تا رشته را بر اساس کاراکترهای بینایی پردازش کنید.',
        ['با افزودن characters در pubspec استفاده می‌شود.', 'ویژگی characters روی String در دسترس است.', 'متدهای take، skip و length بینایی می‌دهند.'],
        String.raw`import 'package:characters/characters.dart';

void main() {
  String text = 'a\u0301b';
  print(text.length);
  print(text.characters.length);
}`,
        String.raw`3
2`,
        'در این مثال ترکیب a و اعراب یک کاراکتر بینایی است.');

    add(161, 'StringBuffer', 'کلاس StringBuffer برای ساخت کارآمد رشته‌های بلند به‌ویژه در حلقه‌ها استفاده می‌شود.',
        ['با write و writeln قطعه‌ها اضافه می‌شوند.', 'در پایان با toString رشتهٔ نهایی ساخته می‌شود.', 'از concatenation مکرر در حلقه سریع‌تر است.'],
        String.raw`void main() {
  var buffer = StringBuffer();
  for (int i = 1; i <= 3; i++) {
    buffer.write('$i ');
  }
  print(buffer.toString().trim());
}`,
        String.raw`1 2 3`,
        'StringBuffer تغییرپذیر است و برای متن‌های پویا مناسب‌تر از + است.');
})();
