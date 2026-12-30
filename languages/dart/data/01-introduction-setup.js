(function () {
    const add = dartGroup('Dart Introduction and Setup');

    add(1, 'Dart Introduction', 'دارت یک زبان برنامه‌نویسی مدرن، شیءگرا و چندسکویی است که برای ساخت اپلیکیشن‌های وب، موبایل، دسکتاپ و سرور استفاده می‌شود.',
        ['دارت توسط گوگل توسعه داده شده و قلب فریم‌ورک Flutter است.', 'این زبان از نوع‌دهی ایستا، null safety و برنامه‌نویسی ناهمگام پشتیبانی می‌کند.', 'برنامهٔ دارت از تابع main شروع می‌شود.'],
        String.raw`void main() {
  print('Hello, Dart!');
}`,
        String.raw`Hello, Dart!`,
        'هر برنامهٔ دارت باید یک تابع main داشته باشد.');

    add(2, 'What is Dart?', 'دارت زبانی با نحو آشنا شبیه جاوا و جاوااسکریپت است که کد آن ابتدا تحلیل و سپس کامپایل یا تفسیر می‌شود.',
        ['دارت از استنتاج نوع پشتیبانی می‌کند اما در زمان اجرا نوع‌ها را بررسی می‌کند.', 'کد دارت می‌تواند به جاوااسکریپت یا WebAssembly هم کامپایل شود.', 'همه‌چیز در دارت یک شیء است، حتی اعداد.'],
        String.raw`void main() {
  var language = 'Dart';
  int version = 3;
  print('$language $version');
}`,
        String.raw`Dart 3`,
        'برای شروع کار با دارت کافی است مفاهیم نوع و تابع را بشناسید.');

    add(3, 'Dart Features', 'دارت امکاناتی مانند sound null safety، async/await، ژنریک‌ها، میسین‌ها و کامپایل AOT را یک‌جا ارائه می‌دهد.',
        ['Null safety خطاهای null را در زمان کامپایل پیدا می‌کند.', 'async و await کد ناهمگام را خوانا می‌سازند.', 'AOT خروجی بومی سریع و JIT توسعهٔ سریع می‌دهد.'],
        String.raw`Future<String> fetchName() async {
  await Future.delayed(Duration(milliseconds: 10));
  return 'Dart';
}

void main() async {
  print(await fetchName());
}`,
        String.raw`Dart`,
        'ویژگی‌های دارت را در فصل‌های بعدی به‌صورت عملی تمرین می‌کنید.');

    add(4, 'Dart Use Cases', 'از دارت برای اپلیکیشن‌های موبایل فلاتر، وب‌سایت، سرویس‌های سرور، ابزارهای خط فرمان و اسکریپت‌نویسی استفاده می‌شود.',
        ['Flutter با دارت رابط کاربری چندسکویی می‌سازد.', 'dar:io برای فایل، شبکه و سرور کاربرد دارد.', 'کدوب می‌تواند با dart2js یا dart2wasm اجرا شود.'],
        String.raw`void main() {
  List<String> uses = ['Mobile', 'Web', 'Server', 'CLI'];
  print(uses.join(', '));
}`,
        String.raw`Mobile, Web, Server, CLI`,
        'تمرکز اصلی این دوره بر خود زبان دارت است، نه یک فریم‌ورک خاص.');

    add(5, 'Dart and Flutter', 'فلاتر فریم‌ورک رابط کاربری گوگل است که با دارت نوشته شده و ویجت‌ها و منطق برنامه را با همین زبان می‌سازید.',
        ['دارت در Flutter هم برای ویجت‌ها و هم برای منطق استفاده می‌شود.', 'Hot reload به دلیل JIT بودن دارت سریع است.', 'خروجی نهایی Flutter با AOT ساخته می‌شود.'],
        String.raw`String buildGreeting(String name) {
  return 'سلام $name';
}

void main() {
  print(buildGreeting('Flutter'));
}`,
        String.raw`سلام Flutter`,
        'یادگیری اصول دارت پیش‌نیاز خوبی برای ورود به Flutter است.');

    add(6, 'Dart Platform Overview', 'دارت از چندین پلتفرم اجرا پشتیبانی می‌کند: Dart VM، کامپایل بومی، وب و WebAssembly.',
        ['Dart VM برای توسعه و اجرای کد روی سرور استفاده می‌شود.', 'کامپایل بومی خروجی exe یا aot می‌دهد.', 'پلتفرم وب به JavaScript یا WebAssembly تبدیل می‌شود.'],
        String.raw`void main() {
  final platforms = ['VM', 'Native', 'Web', 'Wasm'];
  for (final p in platforms) {
    print(p);
  }
}`,
        String.raw`VM
Native
Web
Wasm`,
        'انتخاب پلتفرم به نوع برنامه و محیط اجرای آن بستگی دارد.');

    add(7, 'Dart SDK', 'Dart SDK مجموعه‌ای شامل کامپایلر dart، ابزار تحلیل، فرمتر، تست و کتابخانه‌های استاندارد است.',
        ['دستور dart همهٔ ابزارهای اصلی را در دسترس قرار می‌دهد.', 'برای اجرای برنامه‌های سیستمی به dart:io نیاز دارید.', 'نسخهٔ SDK را می‌توان با dart --version دید.'],
        String.raw`import 'dart:io';

void main() {
  print('Platform: ' + Platform.operatingSystem);
}`,
        String.raw`Platform: windows`,
        'خروجی این مثال به سیستم‌عامل شما بستگی دارد.');

    add(8, 'Dart Installation', 'برای نصب دارت باید SDK رسمی را از dart.dev دریافت کنید یا از طریق مدیر بستهٔ سیستم نصب کنید.',
        ['بعد از نصب، دستور dart باید در PATH باشد.', 'نصب Flutter نیز نسخه‌ای از Dart را همراه دارد.', 'برای بررسی نصب، dart --version را اجرا کنید.'],
        String.raw`void main() {
  print('Dart installation is ready');
}`,
        String.raw`Dart installation is ready`,
        'نصب را با دستور dart --version بررسی کنید.');

    add(9, 'Install Dart SDK', 'نصب SDK چند مرحله دارد: دانلود، استخراج، افزودن به PATH و بررسی نسخه.',
        ['فایل SDK را در مسیر بدون فاصله قرار دهید.', 'در ویندوز مسیر bin را به PATH اضافه کنید.', 'با dart doctor یا dart --version سلامت نصب را بررسی کنید.'],
        String.raw`void main() {
  print('SDK path configured');
}`,
        String.raw`SDK path configured`,
        'پس از تغییر PATH ترمینال را دوباره باز کنید.');

    add(10, 'DartPad', 'DartPad محیط آنلاین و بدون نصب دارت است که برای تمرین سریع نمونه‌کدها مناسب است.',
        ['کد را در مرورگر اجرا می‌کند و نیازی به نصب ندارد.', 'برای آزمایش کدهای کوچک و اشتراک‌گذاری مفید است.', 'کتابخانه‌های محدودی مانند dart:html در آن در دسترس‌اند.'],
        String.raw`void main() {
  print('Running in DartPad');
}`,
        String.raw`Running in DartPad`,
        'برای پروژه‌های واقعی از SDK محلی استفاده کنید.');

    add(11, 'Dart Development Tools', 'ابزارهای توسعهٔ دارت شامل analyzer، formatter، test runner، DevTools و debugger هستند.',
        ['dart analyze کد را از نظر خطا بررسی می‌کند.', 'dart format قالب‌بندی استاندارد را اعمال می‌کند.', 'DevTools برای بررسی حافظه، عملکرد و پروفایل است.'],
        String.raw`void main() {
  final ok = true;
  if (ok) {
    print('Tools are ready');
  }
}`,
        String.raw`Tools are ready`,
        'این ابزارها در فصل ابزارهای خط فرمان کامل معرفی می‌شوند.');

    add(12, 'IDEs and Editors', 'می‌توانید دارت را با VS Code، IntelliJ IDEA، Android Studio یا هر ویرایشگر متنی دیگری بنویسید.',
        ['افزونهٔ Dart و Flutter تجربهٔ کامل را فراهم می‌کند.', 'Analyzer خطاها را قبل از اجرا نشان می‌دهد.', 'ابزارهایی مانند Neovim هم پشتیبانی LSP دارند.'],
        String.raw`void main() {
  print('Editor is ready');
}`,
        String.raw`Editor is ready`,
        'یک ویرایشگر را انتخاب کنید و تنظیمات فرمت خودکار را فعال کنید.');

    add(13, 'Visual Studio Code Setup', 'برای راه‌اندازی VS Code افزونهٔ Dart را نصب کنید و مسیر Dart SDK را در صورت نیاز تنظیم نمایید.',
        ['افزونهٔ Dart تحلیل کد، اجرا و debug را ارائه می‌دهد.', 'با F5 برنامه با debugger اجرا می‌شود.', 'افزونهٔ Flutter نیز برای پروژه‌های موبایل لازم است.'],
        String.raw`void main() {
  print('VS Code is configured');
}`,
        String.raw`VS Code is configured`,
        'در VS Code می‌توانید با Ctrl+Shift+P دستور Dart: Run را اجرا کنید.');

    add(14, 'IntelliJ IDEA Setup', 'برای IntelliJ IDEA افزونهٔ رسمی Dart را نصب کنید و SDK و نسخهٔ زبان را پیکربندی نمایید.',
        ['پشتیبانی از Dart در نسخه‌های Community و Ultimate موجود است.', 'Run Configuration برای اجرای main ساخته می‌شود.', 'تحلیل کد و refactor سریع در دسترس قرار می‌گیرد.'],
        String.raw`void main() {
  print('IntelliJ is ready');
}`,
        String.raw`IntelliJ is ready`,
        'مسیر Dart SDK را در تنظیمات Languages and Frameworks مشخص کنید.');

    add(15, 'Android Studio Setup', 'Android Studio که برای Flutter استفاده می‌شود، از Dart نیز پشتیبانی کرده و ابزارهای Android و Dart را کنار هم دارد.',
        ['افزونه‌های Dart و Flutter را نصب کنید.', 'می‌توانید پروژه‌های Dart خالص یا Flutter بسازید.', 'شبیه‌ساز اندروید برای اجرای Flutter به کار می‌آید.'],
        String.raw`void main() {
  print('Android Studio ready');
}`,
        String.raw`Android Studio ready`,
        'اگر فقط قصد یادگیری دارت را دارید، VS Code نیز سبک‌تر است.');

    add(16, 'Create Your First Dart Project', 'برای ساخت پروژهٔ دارت از دستور dart create استفاده می‌شود و قالب‌های console، server و web موجود هستند.',
        ['دستور dart create با نام پروژه اجرا می‌شود.', 'قالب console مناسب خط فرمان است.', 'ساختار پوشه‌ها و pubspec.yaml خودکار ساخته می‌شود.'],
        String.raw`void main() {
  print('My first Dart project');
}`,
        String.raw`My first Dart project`,
        'نمونهٔ دستور: dart create -t console hello_dart');

    add(17, 'Dart Project Structure', 'یک پروژهٔ استاندارد دارت شامل pubspec.yaml، پوشهٔ bin یا lib، پوشهٔ test و فایل analysis_options.yaml است.',
        ['bin برای نقطهٔ ورود برنامه‌های اجرایی است.', 'lib کد کتابخانه‌ای و قابل استفادٔه مجدد را نگه می‌دارد.', 'test تست‌ها را و pubspec.yaml وابستگی‌ها را مشخص می‌کند.'],
        String.raw`// bin/main.dart -> void main() { print('Hi'); }
// lib/app.dart  -> String greet() => 'Hello';
void main() {
  print('Project structure understood');
}`,
        String.raw`Project structure understood`,
        'ساختار استاندارد را حفظ کنید تا ابزارهای دارت درست کار کنند.');

    add(18, 'Dart Command-Line Applications', 'برنامه‌های خط فرمان در دارت از کتابخانهٔ dart:io برای خواندن stdin و نوشتن stdout استفاده می‌کنند.',
        ['دستور dart run bin/main.dart برنامه را اجرا می‌کند.', 'آرگومان‌های خط فرمان در List<String> args می‌آیند.', 'برای خروجی خطا می‌توان از stderr استفاده کرد.'],
        String.raw`import 'dart:io';

void main(List<String> args) {
  stdout.writeln('Arguments: ' + args.join(', '));
}`,
        String.raw`Arguments:`,
        'در این مثال چون آرگومانی داده نشده خروجی بدون مقدار است.');

    add(19, 'Dart Compilation', 'دستور dart compile کد دارت را به exe، aot، js یا wasm تبدیل می‌کند.',
        ['dart compile exe فایل اجرایی مستقل می‌سازد.', 'dart compile js خروجی جاوااسکریپت برای مرورگر است.', 'dart compile wasm خروجی WebAssembly تولید می‌کند.'],
        String.raw`void main() {
  print('Compiled successfully');
}`,
        String.raw`Compiled successfully`,
        'چرخهٔ توسعه معمولاً JIT است و برای انتشار AOT یا JS کامپایل می‌کنید.');

    add(20, 'Dart Virtual Machine', 'Dart VM محیط اجرای کد دارت روی سرور و توسعه است که از JIT و hot reload پشتیبانی می‌کند.',
        ['VM کد را از روی snapshot اجرا می‌کند.', 'در حالت debugger و hot reload کارآمد است.', 'Dart VM برای اجرای برنامه‌های خط فرمان و سرور استفاده می‌شود.'],
        String.raw`void main() {
  var x = 2 + 3;
  print('VM result: $x');
}`,
        String.raw`VM result: 5`,
        'dart run کد را روی Dart VM اجرا می‌کند.');

    add(21, 'Dart Runtime', 'Runtime مجموعه‌ای از کتابخانه‌ها و سرویس‌هایی است که کد دارت در زمان اجرا به آن تکیه می‌کند.',
        ['کتابخانه‌های core، async و collections بخشی از runtime هستند.', 'مدیریت حافظه به‌صورت خودکار با garbage collector انجام می‌شود.', 'رفتار runtime بین VM، native و web متفاوت است.'],
        String.raw`void main() {
  final now = DateTime.now();
  print(now.year);
}`,
        String.raw`2026`,
        'خروجی سال به زمان اجرای برنامه وابسته است.');

    add(22, 'Dart Native Compilation', 'کامپایل بومی کد را به یک فایل اجرایی مستقل برای سیستم‌عامل مقصد تبدیل می‌کند.',
        ['دستور dart compile exe خروجی .exe می‌دهد.', 'خروجی AOT سریع و بدون نیاز به SDK است.', 'کامپایل بومی برای سرور و ابزارهای دسکتاپ مناسب است.'],
        String.raw`void main() {
  print('Native binary running');
}`,
        String.raw`Native binary running`,
        'برای کامپایل: dart compile exe bin/main.dart -o app.exe');

    add(23, 'Dart Web Compilation', 'کد دارت را می‌توان با dart2js به جاوااسکریپت تبدیل کرد تا در مرورگر اجرا شود.',
        ['دستور dart compile js خروجی main.dart.js را می‌سازد.', 'کتابخانه‌های dart:html نسخهٔ قدیمی دسترسی به DOM هستند.', 'در کد وب نباید از dart:io استفاده کرد.'],
        String.raw`void main() {
  print('Hello from Dart web');
}`,
        String.raw`Hello from Dart web`,
        'برای مرورگر می‌توانید از تداخل‌های dart:js_interop نیز استفاده کنید.');

    add(24, 'Dart WebAssembly', 'دارت از کامپایل به WebAssembly پشتیبانی می‌کند که اجرای سریع‌تر و نزدیک به native در مرورگر می‌دهد.',
        ['دستور dart compile wasm خروجی wasm و js لازم را می‌سازد.', 'Wasm GC پشتیبانی بهتری از اشیاء دارت دارد.', 'برای وب مدرن یک گزینهٔ آینده‌دار است.'],
        String.raw`void main() {
  print('WebAssembly target ready');
}`,
        String.raw`WebAssembly target ready`,
        'مرورگرهای قدیمی ممکن است پشتیبانی کامل WebAssembly GC نداشته باشند.');
})();
