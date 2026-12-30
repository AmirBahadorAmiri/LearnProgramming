(function () {
    const add = dartGroup('Dart Null Safety');

    add(187, 'Dart Null Safety', 'Null safety سیستمی در دارت است که خطاهای مربوط به null را از زمان اجرا به زمان کامپایل منتقل می‌کند.',
        ['نوع‌ها به‌طور پیش‌فرض غیرnullable هستند.', 'برای پذیرش null از ? استفاده می‌شود.', 'کامپایلر دسترسی ناامن به null را رد می‌کند.'],
        String.raw`void main() {
  String name = 'Dart';
  String? nickname;
  print(name);
  print(nickname);
}`,
        String.raw`Dart
null`,
        'Null safety باعث می‌شود برنامه‌های پایدارتری بنویسید.');

    add(188, 'Nullable Types', 'نوع nullable با افزودن ? به نوع ساخته می‌شود و می‌تواند مقدار null بگیرد.',
        ['مانند String? یا int?.', 'برای دسترسی به اعضای آن باید null را بررسی کنید.', 'null بخشی از دامنهٔ مقادیر مجاز است.'],
        String.raw`void main() {
  int? age = null;
  String? name = 'Ali';
  print(age);
  print(name);
}`,
        String.raw`null
Ali`,
        'نوع nullable را فقط وقتی null واقعاً ممکن است استفاده کنید.');

    add(189, 'Non-Nullable Types', 'نوع غیرnullable نمی‌تواند null بگیرد و باید همیشه مقدار معتبر داشته باشد.',
        ['String، int و List به‌طور پیش‌فرض غیرnullable هستند.', 'مقدار null به آن‌ها خطای کامپایل می‌دهد.', 'این ویژگی بخش اصلی sound null safety است.'],
        String.raw`void main() {
  String city = 'Tehran';
  int population = 9000000;
  print('$city $population');
}`,
        String.raw`Tehran 9000000`,
        'برای متغیرهایی که ممکن است مقدار نداشته باشند، صریحاً ? بگذارید.');

    add(190, 'Null Values', 'null نشان‌دهندهٔ نبود مقدار است و فقط در نوع‌های nullable یا متغیرهای late قابل استفاده است.',
        ['null یک شیء از نوع Null است.', 'در رشته‌ها و چاپ به‌صورت null نمایش داده می‌شود.', 'استفاده از null در نوع غیرnullable خطای کامپایل دارد.'],
        String.raw`void main() {
  String? note = null;
  print(note == null);
  note = 'سلام';
  print(note);
}`,
        String.raw`true
سلام`,
        'مقدار null را با پیام مناسب به کاربر نمایش دهید.');

    add(191, 'Null Checks', 'بررسی null با شرط == null یا != null انجام می‌شود و در صورت ارتقای نوع، دسترسی امن می‌دهد.',
        ['if (value != null) نوع را غیرnullable می‌کند.', 'برای کوتاه‌نویسی از ?. و ?? استفاده کنید.', 'با is Null نیز می‌توان بررسی کرد.'],
        String.raw`void main() {
  String? name;
  if (name == null) {
    print('No name');
  } else {
    print(name.length);
  }
}`,
        String.raw`No name`,
        'در شاخهٔ after check، Dart نوع را خودکار ارتقا می‌دهد.');

    add(192, 'Null-Aware Operators', 'عملگرهای null-aware رفتارهای امن در برابر null را با نحو کوتاه فراهم می‌کنند.',
        ['?. دسترسی امن، ?? جایگزین و ??= تخصیص شرطی است.', '! ادعای غیرnull بودن است.', '...? برای اسپرد ایمن است.'],
        String.raw`void main() {
  String? value;
  print(value?.length);
  print(value ?? 'empty');
}`,
        String.raw`null
empty`,
        'از ! فقط وقتی مطمئن هستید null نیست استفاده کنید.');

    add(193, 'Null-Aware Access', 'دسترسی آگاه از null با ?. از خطای فراخوانی متد روی null جلوگیری می‌کند.',
        ['اگر شیء null باشد نتیجه null می‌شود.', 'می‌توان زنجیره‌ای از دسترسی‌ها را امن کرد.', 'در ادامه می‌توان از ?? مقدار جایگزین داد.'],
        String.raw`void main() {
  String? name;
  print(name?.toUpperCase());
  name = 'dart';
  print(name?.toUpperCase());
}`,
        String.raw`null
DART`,
        '?. روی مقدار غیرnull اگر لازم است از نوع غیرnullable استفاده کنید.');

    add(194, 'Null-Aware Assignment', 'عملگر ??= فقط زمانی مقدار را تخصیص می‌دهد که متغیر null باشد.',
        ['اگر متغیر مقدار داشته باشد دست‌نخورده می‌ماند.', 'برای تنظیم مقدار پیش‌فرض یک‌باره مناسب است.', 'روی نوع‌های nullable کار می‌کند.'],
        String.raw`void main() {
  String? name;
  name ??= 'ناشناس';
  print(name);
  name ??= 'تعویض‌شده';
  print(name);
}`,
        String.raw`ناشناس
ناشناس`,
        '??= جایگزین کد چندخطی if (name == null) است.');

    add(195, 'Null-Aware Spread', 'اسپرد آگاه از null با ...? فقط زمانی عناصر مجموعه را اضافه می‌کند که مجموعه null نباشد.',
        ['در ساخت لیست، ست و نقشه کاربرد دارد.', 'در صورت null بودن، هیچ عنصری اضافه نمی‌شود.', 'خطای null را حذف می‌کند.'],
        String.raw`void main() {
  List<int>? maybeNull;
  List<int> values = [0, ...?maybeNull, 1];
  print(values);
}`,
        String.raw`[0, 1]`,
        'برای مجموعه‌های nullable از ...? به‌جای بررسی دستی استفاده کنید.');

    add(196, 'Null-Aware Cascade', 'کاسکید آگاه از null با ?.. زنجیرهٔ عملیات را در صورت null بودن شیء متوقف می‌کند.',
        ['فقط اولین عملگر ?.. است.', 'اگر شیء null باشد بقیهٔ زنجیره اجرا نمی‌شود.', 'برای پیکربندی اختیاری مفید است.'],
        String.raw`void main() {
  List<int>? numbers;
  numbers?..add(1)..add(2);
  print(numbers);
  numbers = [];
  numbers..add(1)..add(2);
  print(numbers);
}`,
        String.raw`null
[1, 2]`,
        'پس از مقداردهی می‌توانید از cascade معمولی استفاده کنید.');

    add(197, 'Null Assertion Operator', 'عملگر ! به کامپایلر اعلام می‌کند که مقدار null نیست و در صورت null بودن خطای runtime می‌دهد.',
        ['روی نوع nullable استفاده می‌شود.', 'در صورت null بودن null check operator used on a null value رخ می‌دهد.', 'کمتر استفاده شود و در صورت نیاز پیش‌شرط را بررسی کنید.'],
        String.raw`void main() {
  String? name = 'Dart';
  print(name!.length);
}`,
        String.raw`4`,
        'قبل از ! مطمئن شوید مقدار واقعاً null نیست.');

    add(198, 'Null Coalescing', 'عملگر ?? اولین مقدار غیرnull را برمی‌گرداند و در صورت null بودن سمت چپ، سمت راست را می‌دهد.',
        ['?? برای معرفی مقدار پیش‌فرض است.', 'می‌توان آن را زنجیره‌ای به کار برد.', 'نوع نتیجه با عملوندها سازگار است.'],
        String.raw`void main() {
  String? username;
  String display = username ?? 'مهمان';
  print(display);
  username = 'Ali';
  print(username ?? 'مهمان');
}`,
        String.raw`مهمان
Ali`,
        '?? مقدار false یا 0 را جایگزین نمی‌کند؛ فقط null را.');

    add(199, 'Null Shorting', 'Null shorting یعنی وقتی در زنجیره‌ای از دسترسی‌ها ?. به null برسد، ادامهٔ زنجیره کوتاه می‌شود.',
        ['بخش‌های بعدی زنجیره ارزیابی نمی‌شوند.', 'نتیجهٔ کل زنجیره null است.', 'با ?? می‌توان مقدار جایگزین داد.'],
        String.raw`class User {
  String? name;
}

String? readName(User? user) {
  return user?.name;
}

void main() {
  print(readName(null));
  print(readName(User()..name = 'Sara'));
}`,
        String.raw`null
Sara`,
        'null shorting از خطای نصفه‌کاره دسترسی جلوگیری می‌کند.');

    add(200, 'Late Variables', 'متغیر late امکان تعریف متغیر غیرnullable بدون مقدار اولیه را می‌دهد و مقدار آن بعداً تعیین می‌شود.',
        ['مقداردهی باید پیش از دسترسی انجام شود.', 'در سازنده‌ها و فیلدهای وابسته مفید است.', 'اگر پیش از مقداردهی خوانده شود خطای runtime می‌دهد.'],
        String.raw`late String token;

void main() {
  token = 'abc123';
  print(token);
}`,
        String.raw`abc123`,
        'در پروژه‌های واقعی مقداردهی late را در سازنده یا initState تضمین کنید.');

    add(201, 'Late Final Variables', 'ترکیب late و final متغیری می‌سازد که فقط یک بار می‌تواند مقدار بگیرد اما زمان مقداردهی آزاد است.',
        ['مقداردهی در زمان اجرا انجام می‌شود.', 'تلاش برای مقداردهی دوباره خطا می‌دهد.', 'برای فیلدهای immutable وابسته به constructor مناسب است.'],
        String.raw`late final String id;

void main() {
  id = 'u-42';
  print(id);
}`,
        String.raw`u-42`,
        'برای فیلدهای نهایی که در سازنده مقدار می‌گیرند late final کافی است.');

    add(202, 'Required Non-Nullable Parameters', 'برای پارامترهای نام‌دار غیرnullable که مقدار پیش‌فرض ندارند باید از required استفاده کنید.',
        ['required قبل از پارامتر نام‌دار می‌آید.', 'بدون آن کامپایلر مقدار پیش‌فرض null یا خطا می‌دهد.', 'نوع غیرnullable تضمین می‌کند null وارد نشود.'],
        String.raw`String greet({required String name, String title = 'خانم'}) {
  return '$title $name';
}

void main() {
  print(greet(name: 'Sara'));
}`,
        String.raw`خانم Sara`,
        'برای پارامترهای ضروری نام‌دار از required استفاده کنید.');

    add(203, 'Type Promotion', 'ارتقای نوع nullable پس از بررسی null یا نوع، آن را در ادامهٔ کنترل جریان غیرnullable می‌کند.',
        ['با if (x != null) نوع x ارتقا می‌یابد.', 'برای متغیرهای final و محلی قابل اعتمادتر است.', 'با شرط‌های is نیز نوع دقیق‌تر می‌شود.'],
        String.raw`void printLength(String? text) {
  if (text != null) {
    print(text.length);
  }
}

void main() {
  printLength('hello');
  printLength(null);
}`,
        String.raw`5`,
        'Type promotion نیاز به ! غیرضروری را حذف می‌کند.');

    add(204, 'Null Safety and Collections', 'نوع عناصر مجموعه‌ها نیز می‌تواند nullable یا غیرnullable باشد و safety روی آن‌ها اعمال می‌شود.',
        ['List<int?> می‌تواند null داشته باشد اما List<int> خیر.', 'برای درج شرطی از ...? و for استفاده کنید.', 'دسترسی به عنصر ناموجود null برمی‌گرداند نه خطا.'],
        String.raw`void main() {
  List<int?> scores = [18, null, 20];
  print(scores[1]);
  List<int> valid = scores.whereType<int>().toList();
  print(valid);
}`,
        String.raw`null
[18, 20]`,
        'برای حذف nullها از whereType یا غیرnullable کردن نوع استفاده کنید.');

    add(205, 'Null Safety Best Practices', 'برای استفادهٔ درست از null safety باید نوع‌ها را دقیق انتخاب کنید و از ! و late بی‌مورد پرهیز نمایید.',
        ['نوع nullable را فقط در صورت امکان واقعی null انتخاب کنید.', 'از ?. و ?? به‌جای بررسی‌های طولانی استفاده کنید.', 'از ! فقط پس از اثبات غیرnull بودن استفاده کنید.'],
        String.raw`String formatName(String? name) {
  return (name ?? '').trim().isEmpty ? 'ناشناس' : name!.trim();
}

void main() {
  print(formatName(null));
  print(formatName('  Ali '));
}`,
        String.raw`ناشناس
Ali`,
        'کد null-safe معمولاً کوتاه‌تر و خواناتر است.');

    add(206, 'Sound Null Safety', 'Sound null safety یعنی null هرگز نمی‌تواند به نوع غیرnullable نشت کند و این تضمین در کل برنامه برقرار است.',
        ['همهٔ کدها و وابستگی‌ها باید null-safe باشند.', 'خطاهای null در زمان کامپایل کشف می‌شوند.', 'بهینه‌سازی‌های runtime و AOT را ممکن می‌کند.'],
        String.raw`String? find(bool ok) => ok ? 'found' : null;

void main() {
  String result = find(false) ?? 'not found';
  print(result);
}`,
        String.raw`not found`,
        'پروژه‌های قدیمی را با dart migrate به null safety منتقل کنید.');
})();
