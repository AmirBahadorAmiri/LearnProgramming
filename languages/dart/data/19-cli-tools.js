(function () {
    const add = dartGroup('Dart Command-Line Tools');

    add(663, 'Dart CLI', 'ابزار خط فرمان dart نقطهٔ ورود یکپارچه برای ساخت، اجرا، تست، تحلیل، قالب‌بندی و مدیریت پکیج‌های دارت است.',
        ['دستورات به شکل dart <command> اجرا می‌شوند.', 'dart --help فهرست دستورها را نشان می‌دهد.', 'بسیاری از دستورها گزینه‌های اختصاصی دارند.'],
        String.raw`// نمونه دستورها:
// dart --version
// dart run
// dart test
// dart analyze
void main() {
  print('Dart CLI ابزار اصلی توسعهٔ روزمره است');
}`,
        String.raw`Dart CLI ابزار اصلی توسعهٔ روزمره است`,
        'نسخهٔ SDK پروژه را با dart --version بررسی کنید.');

    add(664, 'dart Command', 'دستور dart برنامهٔ اصلی ابزار SDK است و زیرفرمان‌هایی برای چرخهٔ توسعه ارائه می‌دهد.',
        ['dart help <command> راهنمای زیرفرمان را نشان می‌دهد.', 'گزینه‌های سراسری مانند --version و --verbose دارند.', 'برای اجرای برنامه از dart run استفاده کنید.'],
        String.raw`// dart --version
// dart help analyze
// dart analyze lib
void main(List<String> args) {
  print(args.isEmpty ? 'آرگومانی داده نشد' : args.join(' '));
}`,
        String.raw`آرگومانی داده نشد`,
        'وقتی دستوری خطا داد، با help گزینه‌های همان نسخهٔ SDK را ببینید.');

    add(665, 'dart create', 'دستور dart create پروژهٔ جدید دارت را بر اساس قالب آماده می‌سازد و ساختار پوشه‌ها را ایجاد می‌کند.',
        ['قالب‌ها شامل console، package و server هستند.', 'گزینهٔ --template قالب را مشخص می‌کند.', 'نام پوشه از نام پروژه گرفته می‌شود.'],
        String.raw`// dart create my_app
// dart create -t package shared_utils
// dart create -t server simple_server
void main() {
  print('قالب مناسب کار را از ابتدا انتخاب کنید');
}`,
        String.raw`قالب مناسب کار را از ابتدا انتخاب کنید`,
        'نام پکیج را با حروف کوچک و زیرخط انتخاب کنید.');

    add(666, 'dart run', 'دستور dart run برنامهٔ دارت را کامپایل و اجرا می‌کند و می‌تواند اسکریپت پکیج یا فایل مشخصی را اجرا کند.',
        ['dart run برای اجرای point ورود پیش‌فرض است.', 'می‌توان bin/app.dart را صریح داد.', 'آرگومان‌های بعدی به برنامه منتقل می‌شوند.'],
        String.raw`// dart run
// dart run bin/my_tool.dart --mode=fast
// در main:
void main(List<String> args) {
  print(args);
}`,
        String.raw`[--mode=fast]`,
        'پیش از اجرا مطمئن شوید pub get انجام شده است.');

    add(667, 'dart compile', 'دستور dart compile کد دارت را به خروجی اجرایی، JavaScript یا snapshot تبدیل می‌کند.',
        ['dart compile exe برای فایل اجرایی بومی است.', 'dart compile js برای وب است.', 'dart compile aot-snapshot و kernel نیز وجود دارند.'],
        String.raw`// dart compile exe bin/app.dart -o build/app
// dart compile js web/main.dart -o web/main.dart.js
void main() {
  print('کامپایل، برنامه را از SDK مستقل یا برای پلتفرم مقصد آماده می‌کند');
}`,
        String.raw`کامپایل، برنامه را از SDK مستقل یا برای پلتفرم مقصد آماده می‌کند`,
        'کامپایل تخصصی مانند exe باید روی سیستم‌عامل مقصد یا با cross-compile پشتیبانی‌شده انجام شود.');

    add(668, 'dart analyze', 'دستور dart analyze کد را از نظر خطا، هشدار و lintهای فعال در analysis_options بررسی می‌کند.',
        ['برای همهٔ پروژه یا یک پوشه اجرا می‌شود.', 'خروجی شامل فایل، خط و شدت است.', 'برای CI با --fatal-infos یا --fatal-warnings قابل تنظیم است.'],
        String.raw`// dart analyze
// dart analyze lib
// dart analyze --fatal-infos
void main() {
  print('analyze قبل از commit و در CI اجرا شود');
}`,
        String.raw`analyze قبل از commit و در CI اجرا شود`,
        'هشدارهای analyzer را قبل از تبدیل به باگ جدی رفع کنید.');

    add(669, 'dart format', 'دستور dart format کد را بر اساس سبک رسمی دارت قالب‌بندی و فاصله‌گذاری را یکدست می‌کند.',
        ['می‌توان فایل یا پوشه داد.', 'با --output=none و --set-exit-if-changed در CI بررسی می‌شود.', 'قالب‌بندی معنای کد را تغییر نمی‌دهد.'],
        String.raw`// dart format .
// dart format lib/main.dart
// dart format --output=none --set-exit-if-changed .
void main() {
  print('کد قالب‌بندی‌شده برای بازبینی و diff بهتر است');
}`,
        String.raw`کد قالب‌بندی‌شده برای بازبینی و diff بهتر است`,
        'قالب‌بندی را جدا از تغییرات منطقی در commit انجام دهید.');

    add(670, 'dart fix', 'دستور dart fix اصلاح‌های خودکار analyzer را با گزینهٔ --apply اعمال می‌کند.',
        ['dry-run پیش‌فرض است و فقط پیشنهاد می‌دهد.', 'با --apply تغییرات نوشته می‌شوند.', 'برای lintهای قابل رفع خودکار مفید است.'],
        String.raw`// dart fix --dry-run
// dart fix --apply
void main() {
  print('پیش از اعمال، تغییرات پیشنهادی را مرور کنید');
}`,
        String.raw`پیش از اعمال، تغییرات پیشنهادی را مرور کنید`,
        'dart fix همهٔ مشکلات منطقی را حل نمی‌کند؛ تست را دوباره اجرا کنید.');

    add(671, 'dart doc', 'دستور dart doc از کامنت‌های مستندات API برای پکیج، مستندات HTML تولید می‌کند.',
        ['کامنت‌های /// را می‌خواند.', 'خروجی پیش‌فرض در doc/api است.', 'نام پکیج و لینک‌ها را از pubspec استفاده می‌کند.'],
        String.raw`/// ضرب دو عدد صحیح را برمی‌گرداند.
int multiply(int a, int b) => a * b;

void main() {
  print(multiply(4, 5));
}`,
        String.raw`20`,
        'مستندات را برای API عمومی بنویسید، نه کامنت‌های بدیهی داخل توابع.');

    add(672, 'dart test', 'دستور dart test تست‌های پکیج را با فریم‌ورک package:test اجرا می‌کند.',
        ['فایل‌های test/**/*_test.dart را پیدا می‌کند.', 'با نام فایل یا --name زیرمجموعه را اجرا کنید.', 'خروجی موفق و ناموفق را با کد خروج مشخص می‌کند.'],
        String.raw`// test/math_test.dart
// import 'package:test/test.dart';
// void main() {
//   test('جمع', () {
//     expect(2 + 3, 5);
//   });
// }
// اجرا: dart test
void main() {
  print('تست‌ها باید قابل تکرار و مستقل باشند');
}`,
        String.raw`تست‌ها باید قابل تکرار و مستقل باشند`,
        'در CI دستور dart test را با کد خروجی بررسی کنید.');

    add(673, 'dart pub', 'زیرفرمان dart pub مدیریت وابستگی‌ها، دریافت، ارتقا، انتشار و بررسی پکیج‌ها را انجام می‌دهد.',
        ['get، upgrade، add، remove و publish زیرفرمان‌ها هستند.', 'pubspec.yaml و pubspec.lock را مدیریت می‌کند.', 'help برای هر زیرفرمان موجود است.'],
        String.raw`// dart pub get
// dart pub outdated
// dart pub deps
void main() {
  print('تغییرات pub را با بازبینی lock و تست همراه کنید');
}`,
        String.raw`تغییرات pub را با بازبینی lock و تست همراه کنید`,
        'دستورهای pub را از ریشهٔ پروژه‌ای که pubspec دارد اجرا کنید.');

    add(674, 'Dart Compiler', 'کامپایلر دارت کد را تحلیل، بهینه و به کد ماشین، JavaScript، Wasm یا فرمت‌های میانی تبدیل می‌کند.',
        ['کامپایلر JIT برای توسعه و AOT برای اجرای سریع است.', 'dart compile رابط خط فرمان است.', 'درخت نحو و تحلیل نوع بخشی از کامپایل است.'],
        String.raw`// JIT در حین اجرای dart run استفاده می‌شود.
// AOT برای خروجی exe استفاده می‌شود.
void main() {
  print('کامپایلر هم تحلیل نوع و هم تولید کد را انجام می‌دهد');
}`,
        String.raw`کامپایلر هم تحلیل نوع و هم تولید کد را انجام می‌دهد`,
        'خطاهای کامپایل را ریشه‌ای رفع کنید و صرفاً نوع را به dynamic تبدیل نکنید.');

    add(675, 'Dart Analyzer', 'تحلیل‌گر دارت کد را قبل از اجرا بررسی می‌کند و خطاهای نوع، importهای نامعتبر و lintها را گزارش می‌دهد.',
        ['در IDE و dart analyze فعال است.', 'سطوح severity شامل error، warning و info است.', 'قواعد با analysis_options.yaml تنظیم می‌شوند.'],
        String.raw`// analyze روی کد زیر خطای نوع گزارش می‌دهد:
// int x = 'متن';
// dart analyze
void main() {
  print('تحلیل ایستا خطا را قبل از اجرا پیدا می‌کند');
}`,
        String.raw`تحلیل ایستا خطا را قبل از اجرا پیدا می‌کند`,
        'خطاهای analyzer را جدی بگیرید؛ سرکوب بی‌دلیل آن‌ها بدهی فنی می‌سازد.');

    add(676, 'Dart Formatter', 'قالب‌بند دارت ابزار رسمی برای اعمال سبک یکدست روی کد است و از طریق dart format یا IDE استفاده می‌شود.',
        ['سبک رسمی بر اساس dart_style است.', 'گزینه‌های خط و صفحه را می‌پذیرد.', 'خروجی قالب‌بندی‌شده قابل پیش‌بینی است.'],
        String.raw`// کد نامرتب:
// void main(){print( 'سلام');}
// dart format lib/main.dart
void main() {
  print('سلام');
}`,
        String.raw`سلام`,
        'قالب‌بند را در IDE فعال کنید تا هر فایل ذخیره یکدست شود.');

    add(677, 'Dart DevTools', 'Dart DevTools مجموعهٔ ابزارهای وب برای اشکال‌زدایی، پروفایل عملکرد، حافظه، شبکه و بررسی ویجت‌ها است.',
        ['با dart devtools اجرا می‌شود.', 'برای برنامهٔ در حال اجرا از طریق Observatory/VM Service وصل می‌شود.', 'در Flutter نیز استفاده می‌شود.'],
        String.raw`// dart devtools
// سپس URL نمایش‌داده‌شده را در مرورگر باز کنید.
void main() {
  print('DevTools برای مشاهدهٔ رفتار زمان اجرا مفید است');
}`,
        String.raw`DevTools برای مشاهدهٔ رفتار زمان اجرا مفید است`,
        'در محیط تولید DevTools را فعال و عمومی نکنید.');

    add(678, 'Debugging Dart', 'اشکال‌زدایی در دارت با breakpoint، اجرای گام‌به‌گام، بررسی متغیرها، stack trace و log انجام می‌شود.',
        ['IDE و DevTools قابلیت debug دارند.', 'حدس نزنید؛ علت را با شواهد پیدا کنید.', 'باگ را با تست کوچک بازتولید کنید.'],
        String.raw`void main() {
  var total = 0;
  for (var i = 1; i <= 3; i++) {
    total += i;
  }
  print(total);
}`,
        String.raw`6`,
        'در زمان اشکال‌زدایی، حالت اجرا و ورودی را ثابت نگه دارید تا رفتار مقایسه‌پذیر شود.');

    add(679, 'Debugging Tools', 'ابزارهای اشکال‌زدایی شامل IDE، DevTools، VM Service، log، assert و تست‌های خودکار هستند.',
        ['chop/step over/step into در IDE موجود است.', 'دستور dart --observe یا سرویس VM برای برنامه‌های کنسولی.', 'assert فقط در حالت debug فعال است.'],
        String.raw`void main() {
  var value = 10;
  assert(value > 0, 'value باید مثبت باشد');
  print('بررسی شد');
}`,
        String.raw`بررسی شد`,
        'assert برای بررسی فرض‌های توسعه است، نه اعتبارسنجی ورودی کاربر.');

    add(680, 'Breakpoints', 'نقطهٔ توقف محلی در کد است که اجرای برنامه را متوقف می‌کند تا وضعیت متغیرها و مسیر اجرا بررسی شود.',
        ['نقطهٔ توقف شرطی فقط با شرط درست فعال می‌شود.', 'logpoint بدون توقف لاگ می‌زند.', 'در DevTools و IDE قابل مدیریت است.'],
        String.raw`void main() {
  for (var i = 0; i < 5; i++) {
    if (i == 3) {
      print('نقطهٔ بررسی: i=' + i.toString());
    }
  }
}`,
        String.raw`نقطهٔ بررسی: i=3`,
        'نقطه‌های توقف را بعد از رفع مشکل حذف کنید تا جریان debug تمیز بماند.');

    add(681, 'Stack Traces', 'پشتهٔ فراخوانی فهرست تابع‌ها و خطوطی است که به خطا رسیده‌اند و برای یافتن ریشهٔ خطا استفاده می‌شود.',
        ['از بالا به پایین یا پایین به بالا بسته به ابزار بخوانید.', 'خطای async ممکن است stack را در Future نگه دارد.', 'با StackTrace.current می‌توان پشته گرفت.'],
        String.raw`void main() {
  try {
    throw StateError('خطای نمونه');
  } catch (e, stack) {
    print(e);
    print(stack.toString().contains('main'));
  }
}`,
        String.raw`Bad state: خطای نمونه
true`,
        'در لاگ‌ها stack trace را نگه دارید اما اطلاعات حساس را حذف کنید.');

    add(682, 'Logging', 'لاگ‌گذاری ثبت منظم رویدادها با سطح، زمان و زمینه برای تشخیص مشکل در توسعه و تولید است.',
        ['از print برای متن ساده و از log یا پکیج logging برای ساختار استفاده کنید.', 'سطح‌ها شامل debug، info، warning و error است.', 'اطلاعات حساس مانند رمز را لاگ نکنید.'],
        String.raw`import 'dart:developer' as dev;

void main() {
  dev.log('برنامه شروع شد', name: 'app', level: 800);
  print('ok');
}`,
        String.raw`ok`,
        'در تولید از لاگ ساختاریافته و سطح‌بندی‌شده استفاده کنید.');

    add(683, 'Performance Profiling', 'پروفایل عملکرد با نمونه‌گیری CPU، Timeline، DevTools و اندازه‌گیری زمان اجرای بخش‌های کد انجام می‌شود.',
        ['ابتدا اندازه‌گیری کنید بعد بهینه کنید.', 'گلوگاه‌های CPU، I/O و تخصیص حافظه را جدا کنید.', 'با تغییر کوچک و اندازه‌گیری دوباره بهبود را بسنجید.'],
        String.raw`void main() {
  var sw = Stopwatch()..start();
  var sum = 0;
  for (var i = 0; i < 100000; i++) {
    sum += i;
  }
  sw.stop();
  print(sum > 0);
  print(sw.elapsedMilliseconds >= 0);
}`,
        String.raw`true
true`,
        'زمان اجرای واقعی را روی داده و محیط واقعی بسنجید، نه حدس.');

    add(684, 'Memory Profiling', 'پروفایل حافظه برای یافتن نشتی، رشد بی‌رویه اشیاء و فشار GC با DevTools و VM Service انجام می‌شود.',
        ['Heap snapshot و allocation sampling مفید است.', 'جریان‌ها و listenerهای باز می‌توانند نشتی بسازند.', 'پس از پایان کار، resourceها را ببندید.'],
        String.raw`void main() {
  var items = <String>[];
  for (var i = 0; i < 1000; i++) {
    items.add(i.toString());
  }
  print(items.length);
  items.clear();
  print(items.isEmpty);
}`,
        String.raw`1000
true`,
        'بهینه‌سازی حافظه را فقط با اندازه‌گیری و نیاز واقعی انجام دهید.');

    add(685, 'Code Inspection', 'بازرسی کد شامل بررسی نوع‌ها، APIها، هشدارهای IDE، قواعد lint و بازبینی دستی برای یافتن اشکال است.',
        ['IDE با hover نوع و مستندات را نشان می‌دهد.', 'analyzer هشدارهای ساختاری می‌دهد.', 'بازبینی همتا منطق و خوانایی را می‌سنجد.'],
        String.raw`void main() {
  var names = ['Ali', 'Sara'];
  for (var name in names) {
    print(name.toUpperCase());
  }
}`,
        String.raw`ALI
SARA`,
        'هشدارهای IDE را جدی بگیرید؛ اغلب نشانهٔ باگ یا کد مرده‌اند.');

    add(686, 'Static Analysis', 'تحلیل ایستا بررسی کد بدون اجرای آن است و خطاهای نوع، ارجاع نامعتبر و الگوهای مشکل‌دار را پیدا می‌کند.',
        ['analyzer دارت این کار را انجام می‌دهد.', 'با lintها قواعد سبک و کیفیت اضافه می‌شود.', 'در CI باید خطاها مانع merge شوند.'],
        String.raw`// نمونه‌ای که تحلیل ایستا می‌گیرد:
// var x = null;
// print(x.length);
void main() {
  String? text;
  print(text?.length);
}`,
        String.raw`null`,
        'خطاهای تحلیل ایستا را با تغییر نوع درست حل کنید نه با cast کورکورانه.');

    add(687, 'Lints', 'Lintها قواعد تحلیلی هستند که الگوهای غیرایده‌آل یا خطرناک را در کد شناسایی می‌کنند.',
        ['پکیج lints مجموعه‌های توصیه‌شده دارد.', 'در analysis_options.yaml فعال یا غیرفعال می‌شوند.', 'هر lint دلیل و راهکار مشخص دارد.'],
        String.raw`// analysis_options.yaml:
// include: package:lints/recommended.yaml
// linter:
//   rules:
//     avoid_print: true
void main() {
  print('در کتابخانه به‌جای print از logging استفاده کنید');
}`,
        String.raw`در کتابخانه به‌جای print از logging استفاده کنید`,
        'قواعد را آگاهانه انتخاب کنید و برای هر سرکوب دلیل بنویسید.');

    add(688, 'Analysis Options', 'تنظیمات تحلیل در analysis_options.yaml تعریف می‌شوند و شامل زبان، analyzer، lintها و excludeها هستند.',
        ['می‌توان از فایل‌های استاندارد include گرفت.', 'analyzer می‌تواند خطاها را سخت‌گیرتر کند.', 'مسیرهای تولیدشده را exclude کنید.'],
        String.raw`// analysis_options.yaml
// include: package:lints/recommended.yaml
// analyzer:
//   errors:
//     unused_import: warning
// linter:
//   rules:
//     prefer_const_constructors: true
void main() {
  print('تنظیمات تحلیل باید در کل تیم یکسان باشد');
}`,
        String.raw`تنظیمات تحلیل باید در کل تیم یکسان باشد`,
        'تغییر analysis_options را در بازبینی بررسی کنید تا قواعد ناخواسته خاموش نشوند.');

    add(689, 'analysis_options.yaml', 'فایل analysis_options.yaml در ریشهٔ پروژه قواعد analyzer و linter را برای کل کد اعمال می‌کند.',
        ['YAML معتبر با بخش‌های analyzer و linter.', 'include قواعد پایه را می‌آورد.', 'exclude پوشه‌های تولیدشده را کنار می‌گذارد.'],
        String.raw`// analysis_options.yaml
// include: package:lints/recommended.yaml
// analyzer:
//   exclude:
//     - build/**
void main() {
  print('analysis_options قرارداد کیفیت کد پروژه است');
}`,
        String.raw`analysis_options قرارداد کیفیت کد پروژه است`,
        'فایل را در ریشه نگه دارید تا ابزارها آن را خودکار پیدا کنند.');

    add(690, 'Dart Style Guide', 'راهنمای سبک دارت قواعد نام‌گذاری، قالب‌بندی، importها و ساختار کد را برای خوانایی و یکدستی تعریف می‌کند.',
        ['نام فایل‌ها snake_case است.', 'کلاس‌ها UpperCamelCase و متغیرها lowerCamelCase.', 'قالب‌بندی با dart format انجام می‌شود.'],
        String.raw`class UserProfile {
  final String userName;
  UserProfile(this.userName);
}

void main() {
  var profile = UserProfile('ali');
  print(profile.userName);
}`,
        String.raw`ali`,
        'سبک را خودکار کنید تا بحث سلیقه‌ای در بازبینی کمتر شود.');

    add(691, 'Effective Dart', 'Effective Dart مجموعه راهنماهای رسمی برای نوشتن کد واضح، کارا، مستند و قابل نگهداری در دارت است.',
        ['چهار بخش Style، Documentation، Usage و Design دارد.', 'راهنماها شامل باید، توصیه و پرهیز هستند.', 'هدف، خوانایی و پیش‌بینی‌پذیری برای توسعه‌دهنده است.'],
        String.raw`// نمونهٔ پیروی از Effective Dart:
String formatName(String first, String last) => first + ' ' + last;

void main() {
  print(formatName('Ali', 'Rezaei'));
}`,
        String.raw`Ali Rezaei`,
        'قواعد را با هدف یادگیری بخوانید، نه صرفاً حفظ کردن.');

    add(692, 'Effective Dart: Style', 'بخش Style راهنمای نام‌گذاری، ترتیب اعضا، importها، قالب‌بندی و الگوهای نگارشی دارت است.',
        ['اعضای کلاس به ترتیب منطقی قرار گیرند.', 'importها مرتب و بدون تکرار باشند.', 'نام‌ها کوتاه اما گویا باشند.'],
        String.raw`class Point {
  final double x;
  final double y;
  const Point(this.x, this.y);

  double distanceTo(Point other) {
    var dx = x - other.x;
    var dy = y - other.y;
    return (dx * dx + dy * dy);
  }
}

void main() {
  print(const Point(0, 0).distanceTo(const Point(3, 4)));
}`,
        String.raw`25.0`,
        'برای نام‌گذاری، سبک رسمی را از dart format و lintهای توصیه‌شده بگیرید.');

    add(693, 'Effective Dart: Documentation', 'راهنمای مستندسازی بر نوشتن کامنت‌های API با ///، توضیح هدف، پارامترها، return و مثال‌های روشن تمرکز دارد.',
        ['برای API عمومی مثال بدهید.', 'دربارهٔ چرا و قرارداد بنویسید، نه تکرار کد.', 'لینک‌های [] برای ارجاع به اعضا استفاده کنید.'],
        String.raw`/// مساحت مستطیل را با طول و عرض مثبت محاسبه می‌کند.
///
/// اگر هر مقدار منفی باشد، [ArgumentError] پرتاب می‌شود.
double area(double width, double height) {
  if (width < 0 || height < 0) throw ArgumentError('ابعاد منفی');
  return width * height;
}

void main() {
  print(area(3, 4));
}`,
        String.raw`12.0`,
        'مستندات را هنگام تغییر قرارداد API هم‌زمان به‌روز کنید.');

    add(694, 'Effective Dart: Usage', 'بخش Usage دربارهٔ استفادهٔ درست از نوع‌ها، مجموعه‌ها، توابع، رشته‌ها، null و همگامی در کد روزمره است.',
        ['از نوع‌های مشخص به‌جای dynamic استفاده کنید.', 'برای ساخت رشته از interpolation خوانا استفاده کنید.', 'منابع async را درست ببندید.'],
        String.raw`Future<void> main() async {
  var values = [1, 2, 3];
  var total = values.fold<int>(0, (a, b) => a + b);
  print(total);
}`,
        String.raw`6`,
        'قواعد Usage را در بازبینی کد به‌عنوان چک‌لیست به کار ببرید.');

    add(695, 'Effective Dart: Design', 'بخش Design راهنمای طراحی API، کلاس‌ها، کتابخانه‌ها و قراردادها برای استفادهٔ آسان و پیش‌بینی‌پذیر است.',
        ['API کوچک و متمرکز بسازید.', 'نام‌ها قرارداد را واضح منتقل کنند.', 'از تغییرات شکست‌دهنده بی‌دلیل پرهیز کنید.'],
        String.raw`class Counter {
  int _value = 0;
  int get value => _value;
  void increment() => _value++;
}

void main() {
  var c = Counter()..increment();
  print(c.value);
}`,
        String.raw`1`,
        'جزئیات داخلی را پنهان کنید و فقط رفتار لازم را عمومی کنید.');
})();
