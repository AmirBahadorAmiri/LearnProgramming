(function () {
    const add = dartGroup('Dart Packages and Dependency Management');

    add(629, 'Dart Packages', 'پکیج در دارت واحد توزیع کد شامل کتابخانه‌ها، دارایی‌ها، تست‌ها و فایل pubspec است.',
        ['هر پکیج یک pubspec.yaml دارد.', 'پکیج می‌تواند اجرایی یا کتابخانه‌ای باشد.', 'کد قابل استفادهٔ مجدد را در پکیج قرار می‌دهند.'],
        String.raw`// ساختار معمول یک پکیج:
// my_pkg/
//   lib/my_pkg.dart
//   test/my_pkg_test.dart
//   pubspec.yaml
//   README.md
void main() {
  print('پکیج واحد توزیع کد در دارت است');
}`,
        String.raw`پکیج واحد توزیع کد در دارت است`,
        'برای شروع پکیج جدید از dart create -t package استفاده کنید.');

    add(630, 'Package Ecosystem', 'اکوسیستم پکیج‌های دارت شامل pub.dev، مدیر بستهٔ pub و کتابخانه‌های اجتماع برای وب، سرور، موبایل و ابزار است.',
        ['pub.dev مخزن اصلی پکیج‌هاست.', 'پکیج‌های Flutter نیز در همین اکوسیستم هستند.', 'کیفیت، لایسنس و به‌روزبودن را بررسی کنید.'],
        String.raw`// نمونه‌هایی از دسته‌های رایج:
// http: ارتباط شبکه
// path: مدیریت مسیر
// test: تست‌نویسی
// intl: بین‌المللی‌سازی
void main() {
  print('قبل از افزودن پکیج، نیاز و جایگزین استاندارد را بسنجید');
}`,
        String.raw`قبل از افزودن پکیج، نیاز و جایگزین استاندارد را بسنجید`,
        'تعداد و کیفیت وابستگی‌ها را کوچک نگه دارید.');

    add(631, 'pub.dev', 'pub.dev وب‌سایت رسمی مخزن پکیج‌های دارت و Flutter است که جستجو، نسخه‌ها، امتیاز و مستندات را نمایش می‌دهد.',
        ['صفحهٔ هر پکیج نسخه‌ها و changelog را دارد.', 'امتیازها شامل کیفیت، محبوبیت و نگهداری است.', 'لایسنس و سازگاری پلتفرم را ببینید.'],
        String.raw`// جستجوی پکیج در مرورگر:
// https://pub.dev/packages/http
// https://pub.dev/packages/path
void main() {
  print('نام پکیج را قبل از افزودن در pub.dev بررسی کنید');
}`,
        String.raw`نام پکیج را قبل از افزودن در pub.dev بررسی کنید`,
        'به پکیج‌های بدون نگهداری فعال یا امتیاز پایین با احتیاط وابسته شوید.');

    add(632, 'Pub Package Manager', 'Pub مدیر بستهٔ رسمی دارت است که وابستگی‌ها را دریافت، حل و قفل می‌کند.',
        ['دستور آن با dart pub اجرا می‌شود.', 'وابستگی‌ها را از pub.dev یا منابع دیگر می‌آورد.', 'نتیجهٔ حل وابستگی را در pubspec.lock ذخیره می‌کند.'],
        String.raw`// دریافت وابستگی‌ها:
// dart pub get
// به‌روزرسانی:
// dart pub upgrade
void main() {
  print('pub وابستگی‌ها را بر اساس pubspec.yaml حل می‌کند');
}`,
        String.raw`pub وابستگی‌ها را بر اساس pubspec.yaml حل می‌کند`,
        'pubspec.lock را برای برنامه‌ها در مخزن نگه دارید.');

    add(633, 'Package Structure', 'ساختار استاندارد پکیج شامل پوشهٔ lib برای کد عمومی، bin برای اجرایی، test برای تست، example و pubspec.yaml است.',
        ['lib نقطهٔ ورود کتابخانهٔ پکیج است.', 'bin فایل‌های اجرایی را نگه می‌دارد.', 'test تست‌ها را شامل می‌شود.'],
        String.raw`// lib/
//   my_package.dart
//   src/
//     helper.dart
// bin/
//   my_package.dart
// test/
//   helper_test.dart
// pubspec.yaml
void main() {
  print('ساختار استاندارد، Import و انتشار را ساده می‌کند');
}`,
        String.raw`ساختار استاندارد، Import و انتشار را ساده می‌کند`,
        'کد داخلی را در lib/src بگذارید و از داخل پکیج import کنید.');

    add(634, 'pubspec.yaml', 'فایل pubspec.yaml اطلاعات پکیج شامل نام، نسخه، محیط SDK، وابستگی‌ها و دارایی‌ها را تعریف می‌کند.',
        ['YAML به فاصله و تورفتگی حساس است.', 'name و version اجباری‌اند.', 'environment محدودهٔ SDK را مشخص می‌کند.'],
        String.raw`// pubspec.yaml
// name: my_app
// description: نمونه برنامه دارت
// version: 1.0.0
// environment:
//   sdk: ^3.5.0
// dependencies:
//   path: ^1.9.0
void main() {
  print('pubspec.yaml قرارداد پکیج و وابستگی‌هاست');
}`,
        String.raw`pubspec.yaml قرارداد پکیج و وابستگی‌هاست`,
        'YAML را با فاصلهٔ درست ویرایش کنید و بعد dart pub get اجرا کنید.');

    add(635, 'Package Metadata', 'فرادادهٔ پکیج شامل نام، توضیح، نسخه، مخزن، نویسنده، صفحهٔ اصلی و لایسنس است.',
        ['description کوتاه و روشن باشد.', 'homepage و repository برای کاربران مفید است.', 'publish_to: none از انتشار ناخواسته جلوگیری می‌کند.'],
        String.raw`// name: dart_utils
// description: ابزارهای کوچک برای تمرین دارت
// version: 0.1.0
// homepage: https://example.com
// repository: https://github.com/example/dart_utils
// publish_to: none
void main() {
  print('فرادادهٔ خوب به یافتن و اعتماد به پکیج کمک می‌کند');
}`,
        String.raw`فرادادهٔ خوب به یافتن و اعتماد به پکیج کمک می‌کند`,
        'برای پکیج داخلی publish_to: none بگذارید.');

    add(636, 'Package Dependencies', 'وابستگی‌ها در بخش dependencies فایل pubspec.yaml با نام پکیج و محدودهٔ نسخه اعلام می‌شوند.',
        ['dependencies برای اجرای برنامه لازم است.', 'هر وابستگی می‌تواند منبع hosted، git یا path داشته باشد.', 'پس از تغییر، dart pub get اجرا کنید.'],
        String.raw`// dependencies:
//   http: ^1.2.0
//   path: ^1.9.0
// dev_dependencies:
//   lints: ^4.0.0
void main() {
  print('وابستگی‌ها را صریح و با محدودهٔ نسخه اعلام کنید');
}`,
        String.raw`وابستگی‌ها را صریح و با محدودهٔ نسخه اعلام کنید`,
        'از وابستگی‌های استفاده‌نشده پرهیز کنید.');

    add(637, 'Direct Dependencies', 'وابستگی مستقیم پکیجی است که کد شما مستقیماً از آن import می‌کند و باید در pubspec.yaml باشد.',
        ['فقط پکیج‌های مستقیم را اعلام کنید.', 'وابستگی‌های غیرمستقیم توسط pub حل می‌شوند.', 'حذف import بی‌استفاده، وابستگی را قابل حذف می‌کند.'],
        String.raw`// اگر کد شما import 'package:path/path.dart' دارد،
// path وابستگی مستقیم است.
void main() {
  print('وابستگی مستقیم را از importهای واقعی پروژه استخراج کنید');
}`,
        String.raw`وابستگی مستقیم را از importهای واقعی پروژه استخراج کنید`,
        'وابستگی غیرمستقیم را مستقیم اعلام نکنید مگر واقعاً استفاده شود.');

    add(638, 'Development Dependencies', 'وابستگی‌های توسعه فقط در زمان توسعه و تست لازم‌اند و در بخش dev_dependencies قرار می‌گیرند.',
        ['مانند test، lints، build_runner و mockito.', 'در وابستگی‌های زمان اجرای پروژه نیستند.', 'در پکیج‌های کتابخانه‌ای به مصرف‌کننده منتقل نمی‌شوند.'],
        String.raw`// dev_dependencies:
//   test: ^1.25.0
//   lints: ^4.0.0
void main() {
  print('ابزارهای تست و lint را در dev_dependencies بگذارید');
}`,
        String.raw`ابزارهای تست و lint را در dev_dependencies بگذارید`,
        'ابزارهای فقط توسعه را در dependencies قرار ندهید.');

    add(639, 'Dependency Constraints', 'محدودیت نسخه در pubspec.yaml تعیین می‌کند چه نسخه‌هایی از وابستگی قابل قبول‌اند.',
        ['^1.2.3 معادل >=1.2.3 <2.0.0 است.', 'محدودهٔ باز با any یا بدون قید خطرناک است.', 'قیدها را با سازگاری واقعی هماهنگ کنید.'],
        String.raw`// dependencies:
//   http: ^1.2.0
//   path: '>=1.8.0 <2.0.0'
void main() {
  print('قید نسخه باید ارتقای سازگار را ممکن و شکست ناگهانی را کم کند');
}`,
        String.raw`قید نسخه باید ارتقای سازگار را ممکن و شکست ناگهانی را کم کند`,
        'برای رعایت Semantic Versioning از ^ استفاده کنید.');

    add(640, 'Dependency Versions', 'نسخهٔ وابستگی در pubspec.yaml محدوده و در pubspec.lock نسخهٔ دقیق حل‌شده را نشان می‌دهد.',
        ['نسخهٔ اعلامی با نسخهٔ نصب‌شده یکی نیست لزوماً.', 'pubspec.lock برای تکرارپذیری است.', 'نسخهٔ دقیق را دستی در pubspec قفل نکنید مگر دلیل خاصی باشد.'],
        String.raw`// pubspec.yaml: http: ^1.2.0
// pubspec.lock: version: 1.2.2 (نمایشی)
void main() {
  print('محدوده در pubspec و نسخهٔ دقیق در lock ذخیره می‌شود');
}`,
        String.raw`محدوده در pubspec و نسخهٔ دقیق در lock ذخیره می‌شود`,
        'فایل lock را دستی ویرایش نکنید.');

    add(641, 'Dependency Resolution', 'حل وابستگی فرآیند انتخاب نسخه‌ای سازگار برای همهٔ پکیج‌ها بر اساس قیدها و سازگاری SDK است.',
        ['pub گراف وابستگی‌ها را حل می‌کند.', 'اگر دو قید ناسازگار باشند خطا می‌دهد.', 'خطاها معمولاً نام پکیج و محدودهٔ متناقض را نشان می‌دهند.'],
        String.raw`// مثال خطای مفهومی:
// Because app depends on pkg_a ^2.0.0 and pkg_b depends on pkg_a ^1.0.0, version solving failed.
void main() {
  print('حل وابستگی باید همهٔ قیدها را هم‌زمان برآورده کند');
}`,
        String.raw`حل وابستگی باید همهٔ قیدها را هم‌زمان برآورده کند`,
        'در تعارض نسخه، قیدهای پکیج‌های واسط را بررسی و در صورت نیاز نسخه‌ها را هماهنگ کنید.');

    add(642, 'Package Installation', 'نصب پکیج در پروژهٔ دارت با افزودن به pubspec.yaml و اجرای dart pub get یا dart pub add انجام می‌شود.',
        ['pub get پکیج‌ها را دریافت و lock را به‌روز می‌کند.', 'کد در پوشهٔ .dart_tool کش می‌شود.', 'برای CI از dart pub get --enforce-lockfile یا get استفاده کنید.'],
        String.raw`// نصب پکیج http:
// dart pub add http
// یا ویرایش pubspec.yaml و سپس:
// dart pub get
void main() {
  print('پکیج‌های نصب‌شده با import package: استفاده می‌شوند');
}`,
        String.raw`پکیج‌های نصب‌شده با import package: استفاده می‌شوند`,
        'پوشهٔ .dart_tool را در مخزن کامیت نکنید.');

    add(643, 'dart pub get', 'دستور dart pub get وابستگی‌های تعریف‌شده را دریافت و فایل pubspec.lock را با نسخه‌های حل‌شده همگام می‌کند.',
        ['در پروژهٔ جدید یا CI اجرا می‌شود.', 'اگر lock سازگار باشد همان نسخه‌ها را نصب می‌کند.', 'با تغییر pubspec معمولاً لازم است.'],
        String.raw`//در ریشهٔ پروژه:
// dart pub get
// خروجی نمونه:
// Resolving dependencies...
// Got dependencies!
void main() {
  print('بعد از pub get می‌توانید پکیج‌ها را import کنید');
}`,
        String.raw`بعد از pub get می‌توانید پکیج‌ها را import کنید`,
        'پس از pull یا تغییر pubspec، pub get را دوباره اجرا کنید.');

    add(644, 'dart pub upgrade', 'دستور dart pub upgrade وابستگی‌ها را به جدیدترین نسخه‌های سازگار با قیدها ارتقا می‌دهد و lock را به‌روز می‌کند.',
        ['برخلاف get، قیدها را دوباره حل می‌کند.', 'برای ارتقای یک پکیج خاص از dart pub upgrade نام استفاده کنید.', 'تغییرات را با تست بررسی کنید.'],
        String.raw`// همهٔ وابستگی‌ها:
// dart pub upgrade
// فقط یک پکیج:
// dart pub upgrade http
void main() {
  print('ارتقا را با تست و بررسی changelog انجام دهید');
}`,
        String.raw`ارتقا را با تست و بررسی changelog انجام دهید`,
        'در پروژهٔ تولیدی، ارتقای دسته‌جمعی بدون تست را انجام ندهید.');

    add(645, 'dart pub outdated', 'دستور dart pub outdated نشان می‌دهد کدام وابستگی‌ها نسخهٔ جدیدتر دارند و چه محدودیتی مانع ارتقا است.',
        ['نسخهٔ فعلی، قابل ارتقا و آخرین نسخه را نشان می‌دهد.', 'وابستگی‌های غیرمستقیم را هم بررسی می‌کند.', 'گزینهٔ --show-all-versions جزئیات بیشتری می‌دهد.'],
        String.raw`// dart pub outdated
// نام پکیج | Current | Upgradable | Resolvable | Latest
// http      | 1.1.0   | 1.2.2      | 1.2.2      | 1.2.2
void main() {
  print('قبل از ارتقای نسخهٔ اصلی، outdated و changelog را بررسی کنید');
}`,
        String.raw`قبل از ارتقای نسخهٔ اصلی، outdated و changelog را بررسی کنید`,
        'ارتقای نسخهٔ major ممکن است تغییر شکست‌دهنده داشته باشد.');

    add(646, 'dart pub add', 'دستور dart pub add پکیج را به pubspec.yaml اضافه و نصب می‌کند.',
        ['نام پکیج را به dependencies می‌افزاید.', 'با --dev به dev_dependencies اضافه می‌شود.', 'با نام:قید می‌توان نسخه را مشخص کرد.'],
        String.raw`// dart pub add path
// dart pub add --dev test
// dart pub add http:^1.2.0
void main() {
  print('pub add هم pubspec و هم lock را به‌روز می‌کند');
}`,
        String.raw`pub add هم pubspec و هم lock را به‌روز می‌کند`,
        'پس از افزودن، تغییرات pubspec و lock را در بازبینی بررسی کنید.');

    add(647, 'dart pub remove', 'دستور dart pub remove پکیج را از pubspec.yaml حذف و وابستگی‌های بی‌استفاده را پاک‌سازی می‌کند.',
        ['نام پکیج باید دقیق باشد.', 'وابستگی‌های غیرمستقیم بی‌استفاده نیز حذف می‌شوند.', 'پس از حذف، importهای باقی‌مانده را بررسی کنید.'],
        String.raw`// dart pub remove path
// سپس dart analyze برای یافتن importهای شکسته
void main() {
  print('حذف پکیج را همراه با پاک‌سازی importها انجام دهید');
}`,
        String.raw`حذف پکیج را همراه با پاک‌سازی importها انجام دهید`,
        'قبل از حذف مطمئن شوید کد و اسکریپت‌ها به آن نیاز ندارند.');

    add(648, 'dart pub deps', 'دستور dart pub deps گراف وابستگی‌ها را به‌صورت درختی نمایش می‌دهد و وابستگی‌های مستقیم و غیرمستقیم را مشخص می‌کند.',
        ['با --style=compact یا tree خروجی متفاوت می‌گیرید.', 'برای فهم منشأ یک پکیج غیرمستقیم مفید است.', 'گزینهٔ --no-dev وابستگی‌های توسعه را حذف می‌کند.'],
        String.raw`// dart pub deps --style=compact
// dart pub deps --no-dev
void main() {
  print('دیدن گراف وابستگی به کنترل اندازه و امنیت پروژه کمک می‌کند');
}`,
        String.raw`دیدن گراف وابستگی به کنترل اندازه و امنیت پروژه کمک می‌کند`,
        'وابستگی‌های غیرمستقیم ناشناخته را قبل از انتشار بررسی کنید.');

    add(649, 'Package Configuration', 'پیکربندی پکیج شامل انتخاب SDK، پلتفرم‌ها، دارایی‌ها، اسکریپت‌ها و گزینه‌های انتشار در pubspec.yaml است.',
        ['environment محدودهٔ SDK را تعیین می‌کند.', 'flutter بخش مخصوص Flutter دارد.', 'executables نام اجرایی‌های CLI را مشخص می‌کند.'],
        String.raw`// environment:
//   sdk: ^3.5.0
// executables:
//   mytool:
void main() {
  print('پیکربندی را حداقل و صریح نگه دارید');
}`,
        String.raw`پیکربندی را حداقل و صریح نگه دارید`,
        'محدودهٔ SDK را با نسخه‌های واقعی پشتیبانی‌شده هماهنگ کنید.');

    add(650, 'Package Imports', 'پکیج‌ها با import package:نام_پکیج/مسیر.dart وارد می‌شوند و کد داخلی با import نسبی یا package وارد می‌شود.',
        ['import package:http/http.dart as http; رایج است.', 'برای فایل‌های داخل lib خود پکیج از package: خودتان استفاده کنید.', 'پیشوند as از تداخل نام‌ها جلوگیری می‌کند.'],
        String.raw`import 'dart:math' as math;
// در پروژه با وابستگی path:
// import 'package:path/path.dart' as p;

void main() {
  print(math.max(2, 5));
}`,
        String.raw`5`,
        'برای کد داخل lib از import package: پروژهٔ خود استفاده کنید تا مسیرها پایدار بمانند.');

    add(651, 'Local Packages', 'پکیج محلی پکیجی است که در همان مخزن یا سیستم قرار دارد و با وابستگی path یا workspace استفاده می‌شود.',
        ['برای کد مشترک بین چند برنامه مناسب است.', 'نیازی به انتشار در pub.dev ندارد.', 'با path یا workspaces مونوریپو مدیریت می‌شود.'],
        String.raw`// pubspec.yaml برنامه:
// dependencies:
//   shared:
//     path: ../shared
void main() {
  print('پکیج محلی کد مشترک تیم را بدون انتشار به اشتراک می‌گذارد');
}`,
        String.raw`پکیج محلی کد مشترک تیم را بدون انتشار به اشتراک می‌گذارد`,
        'مسیر نسبی را نسبت به فایل pubspec در نظر بگیرید.');

    add(652, 'Git Dependencies', 'وابستگی Git به پکیجی اشاره می‌کند که از مخزن Git دریافت می‌شود و می‌تواند شاخه، تگ یا commit مشخصی داشته باشد.',
        ['در pubspec با git: url و ref تعریف می‌شود.', 'commit یا تگ پایدار بهتر از شاخهٔ متحرک است.', 'نیازمند دسترسی شبکه و Git است.'],
        String.raw`// dependencies:
//   my_pkg:
//     git:
//       url: https://github.com/example/my_pkg.git
//       ref: v1.2.0
void main() {
  print('برای تکرارپذیری، ref را به تگ یا commit ثابت کنید');
}`,
        String.raw`برای تکرارپذیری، ref را به تگ یا commit ثابت کنید`,
        'به شاخهٔ main بدون قفل commit وابسته نشوید.');

    add(653, 'Path Dependencies', 'وابستگی مسیر به پکیج محلی با مسیر فایل سیستم اشاره می‌کند و برای توسعهٔ هم‌زمان چند پکیج مناسب است.',
        ['با path: مسیر نسبی یا مطلق تعریف می‌شود.', 'تغییرات بدون انتشار دیده می‌شوند.', 'برای انتشار در pub.dev باید به hosted تبدیل شود.'],
        String.raw`// dependencies:
//   core_utils:
//     path: packages/core_utils
void main() {
  print('path برای توسعهٔ محلی است، نه انتشار عمومی');
}`,
        String.raw`path برای توسعهٔ محلی است، نه انتشار عمومی`,
        'پیش از انتشار پکیج، وابستگی‌های path را حذف یا جایگزین کنید.');

    add(654, 'Hosted Dependencies', 'وابستگی میزبان‌شده پکیجی است که از یک مخزن pub مانند pub.dev دریافت می‌شود و رایج‌ترین نوع وابستگی است.',
        ['به‌صورت name: ^version نوشته می‌شود.', 'می‌توان مخزن hosted سفارشی را مشخص کرد.', 'نسخه‌ها با قید سازگاری انتخاب می‌شوند.'],
        String.raw`// dependencies:
//   http: ^1.2.0
//   collection: ^1.18.0
void main() {
  print('وابستگی hosted با نام و قید نسخه اعلام می‌شود');
}`,
        String.raw`وابستگی hosted با نام و قید نسخه اعلام می‌شود`,
        'برای مخزن خصوصی، آدرس hosted و احراز هویت را در CI تنظیم کنید.');

    add(655, 'Package Publishing', 'انتشار پکیج در pub.dev با دستور dart pub publish انجام می‌شود و پیش‌نیاز آن پیکربندی درست، لایسنس و مستندات است.',
        ['ابتدا dart pub publish --dry-run اجرا کنید.', 'نام پکیج باید یکتا و معتبر باشد.', 'نسخه باید در pub.dev تکراری نباشد.'],
        String.raw`// بررسی نهایی:
// dart pub publish --dry-run
// انتشار واقعی:
// dart pub publish
void main() {
  print('قبل از انتشار، خروجی dry-run را کامل بررسی کنید');
}`,
        String.raw`قبل از انتشار، خروجی dry-run را کامل بررسی کنید`,
        'انتشار عمومی برگشت‌ناپذیر است؛ نسخه‌ها را با دقت انتخاب کنید.');

    add(656, 'Package Documentation', 'مستندات پکیج شامل README، CHANGELOG، LICENSE و مستندات dartdoc برای APIها است.',
        ['README شروع سریع و مثال دارد.', 'CHANGELOG تغییرات هر نسخه را ثبت می‌کند.', 'dart doc مستندات HTML از کامنت‌ها می‌سازد.'],
        String.raw`// README.md: معرفی و مثال
// CHANGELOG.md: تغییرات نسخه‌ها
// LICENSE: مجوز
// dart doc برای ساخت مستندات API
/// جمع دو عدد را برمی‌گرداند.
int addNumbers(int a, int b) => a + b;

void main() {
  print(addNumbers(2, 3));
}`,
        String.raw`5`,
        'مستندات عمومی را همراه با تغییر API به‌روز کنید.');

    add(657, 'Package Versioning', 'نسخه‌گذاری پکیج با قالب major.minor.patch در pubspec.yaml انجام می‌شود و انتظار سازگاری را منتقل می‌کند.',
        ['افزایش patch برای رفع باگ سازگار.', 'افزایش minor برای قابلیت جدید سازگار.', 'افزایش major برای تغییر شکست‌دهنده.'],
        String.raw`// version: 1.4.2
// 1.4.3 => رفع باگ
// 1.5.0 => قابلیت جدید
// 2.0.0 => تغییر ناسازگار
void main() {
  print('نسخه، قرارداد سازگاری بین نسخه‌های پکیج است');
}`,
        String.raw`نسخه، قرارداد سازگاری بین نسخه‌های پکیج است`,
        'برای نسخهٔ پیش‌انتشار می‌توان از 2.0.0-dev.1 استفاده کرد.');

    add(658, 'Semantic Versioning', 'نسخه‌گذاری معنایی قالب MAJOR.MINOR.PATCH و قواعد سازگاری آن را تعریف می‌کند که pub در حل وابستگی از آن استفاده می‌کند.',
        ['ناسازگاری major را می‌شکند.', 'پیش‌انتشار با خط تیره مشخص می‌شود.', 'قید ^major.minor.patch نسخهٔ major را ثابت نگه می‌دارد.'],
        String.raw`// مثال نسخه‌های سازگار با ^2.3.1:
// 2.3.1، 2.4.0، 2.9.9
// ناسازگار: 3.0.0
void main() {
  print('SemVer انتظار ارتقای امن را مشخص می‌کند');
}`,
        String.raw`SemVer انتظار ارتقای امن را مشخص می‌کند`,
        'تغییرات API را بدون افزایش نسخهٔ major منتشر نکنید.');

    add(659, 'Dependency Overrides', 'بازنویسی وابستگی با dependency_overrides نسخهٔ یک وابستگی را در کل گراف موقتاً تغییر می‌دهد.',
        ['در pubspec.yaml بخش dependency_overrides قرار دارد.', 'برای رفع تعارض موقت یا توسعهٔ محلی است.', 'در پکیج منتشرشده override نادیده گرفته می‌شود.'],
        String.raw`// dependency_overrides:
//   path: ^1.9.0
void main() {
  print('override آخرین راه است و باید مستند و موقت باشد');
}`,
        String.raw`override آخرین راه است و باید مستند و موقت باشد`,
        'از override برای دور زدن دائمی مشکل امنیتی استفاده نکنید.');

    add(660, 'Lock Files', 'فایل قفل نسخه‌های دقیق حل‌شدهٔ وابستگی‌ها را ثبت می‌کند تا نصب‌ها در محیط‌های مختلف تکرارپذیر بماند.',
        ['برای برنامه‌ها باید در مخزن نگه داشته شود.', 'برای پکیج‌های کتابخانه‌ای معمولاً نگه داشته نمی‌شود.', 'دستی ویرایش نشود.'],
        String.raw`// برنامه: pubspec.lock را commit کنید.
// پکیج کتابخانه‌ای: معمولاً lock را commit نکنید تا مصرف‌کننده آزاد باشد.
void main() {
  print('تکرارپذیری با lock و حل سازگار با pubspec تضمین می‌شود');
}`,
        String.raw`تکرارپذیری با lock و حل سازگار با pubspec تضمین می‌شود`,
        'قبل از انتشار برنامه، lock را با pub get همگام کنید.');

    add(661, 'pubspec.lock', 'فایل pubspec.lock نسخهٔ دقیق، منبع و چک‌سام هر وابستگی حل‌شده را در قالب YAML ثبت می‌کند.',
        ['توسط pub تولید و مدیریت می‌شود.', 'شامل وابستگی‌های مستقیم و غیرمستقیم است.', 'در gitignore برنامه‌ها قرار نمی‌گیرد.'],
        String.raw`// pubspec.lock (نمونه):
// packages:
//   http:
//     dependency: direct main
//     source: hosted
//     version: 1.2.2
void main() {
  print('lock را فقط با دستورهای pub تغییر دهید');
}`,
        String.raw`lock را فقط با دستورهای pub تغییر دهید`,
        'تغییر lock را در کد بازبینی بررسی کنید تا ارتقای ناخواسته مشخص شود.');

    add(662, 'Package Best Practices', 'بهترین شیوه‌ها در پکیج‌ها شامل حداقل وابستگی، API روشن، تست، مستندات، نسخه‌گذاری درست و بررسی امنیت است.',
        ['فقط وابستگی لازم را اضافه کنید.', 'کد داخلی را در lib/src پنهان نگه دارید.', 'تست، مستندات و changelog را همراه تغییر به‌روز کنید.'],
        String.raw`// چک‌لیست سریع پکیج:
// - pubspec.yaml روشن و نسخه‌دار
// - README با مثال قابل اجرا
// - تست برای رفتار عمومی
// - dart analyze بدون خطا
void main() {
  print('پکیج خوب کوچک، مستند، تست‌شده و قابل نگهداری است');
}`,
        String.raw`پکیج خوب کوچک، مستند، تست‌شده و قابل نگهداری است`,
        'وابستگی‌ها را دوره‌ای با dart pub outdated و بررسی امنیتی مرور کنید.');
})();
