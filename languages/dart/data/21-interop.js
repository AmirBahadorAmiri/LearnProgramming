(function () {
    const add = dartGroup('Dart Interoperability');

    add(720, 'Dart Interoperability', 'قابلیت هم‌کاری دارت اجازه می‌دهد کد دارت با کتابخانه‌های بومی C، APIهای JavaScript، WebAssembly و سرویس‌های پلتفرم تعامل کند.',
        ['FFI برای کد بومی است.', 'js_interop برای تعامل با JavaScript است.', 'مرز هم‌کاری نیازمند مدیریت دقیق نوع، حافظه و خطاست.'],
        String.raw`// در دارت می‌توان از کد بومی و JavaScript استفاده کرد.
// هر مسیر هم‌کاری قرارداد نوع و طول عمر مشخصی دارد.
void main() {
  print('هم‌کاری، پل میان دارت و پلتفرم‌های دیگر است');
}`,
        String.raw`هم‌کاری، پل میان دارت و پلتفرم‌های دیگر است`,
        'از هم‌کاری فقط در مرزهای لازم استفاده کنید و منطق اصلی را در دارت نگه دارید.');

    add(721, 'Foreign Function Interface', 'واسط تابع خارجی یا FFI مکانیزم فراخوانی توابع و دسترسی به دادهٔ کد بومی مانند کتابخانه‌های C از زبان میزبان است.',
        ['FFI قرارداد نوع و فراخوانی را تعریف می‌کند.', 'ایمنی حافظه بر عهدهٔ برنامه‌نویس است.', 'خطای مرز بومی می‌تواند کل فرآیند را متوقف کند.'],
        String.raw`// FFI یعنی فراخوانی تابع خارجی از داخل دارت.
// در دارت با dart:ffi پیاده‌سازی می‌شود.
void main() {
  print('FFI برای کتابخانه‌های بومی موجود است');
}`,
        String.raw`FFI برای کتابخانه‌های بومی موجود است`,
        'قرارداد ABI و طول عمر حافظه را دقیق مستند و بررسی کنید.');

    add(722, 'Dart FFI', 'کتابخانهٔ dart:ffi امکان بارگذاری کتابخانه‌های پویا، تعریف امضای توابع بومی و تعامل با حافظهٔ بومی را فراهم می‌کند.',
        ['DynamicLibrary کتابخانه را باز می‌کند.', 'lookupFunction تابع بومی را می‌گیرد.', 'Pointer، Struct و NativeType نوع‌های مرزی هستند.'],
        String.raw`import 'dart:ffi';

void main() {
  // نمونهٔ مفهومی: بارگذاری کتابخانهٔ C
  // final lib = DynamicLibrary.open('libexample.so');
  // final add = lib.lookupFunction<Int32 Function(Int32, Int32), int Function(int, int)>('add');
  print('FFI نیازمند کتابخانهٔ بومی متناسب با پلتفرم است');
}`,
        String.raw`FFI نیازمند کتابخانهٔ بومی متناسب با پلتفرم است`,
        'کتابخانه‌های بومی را با مسیر و امضای دقیق بارگذاری و خطاهای آن‌ها را مدیریت کنید.');

    add(723, 'Native Interoperability', 'هم‌کاری بومی تعامل دارت با کدهای سیستمی و کتابخانه‌های نوشته‌شده به C، C++، Rust یا زبان‌های دارای ABI سازگار است.',
        ['پلتفرم و معماری پردازنده مهم است.', 'کتابخانه باید برای سیستم‌عامل مقصد ساخته شود.', 'C ABI رایج‌ترین مرز مشترک است.'],
        String.raw`// معمولاً کد بومی به صورت کتابخانهٔ پویا توزیع می‌شود:
// Windows: example.dll
// Linux: libexample.so
// macOS: libexample.dylib
void main() {
  print('نام و مسیر کتابخانه به سیستم‌عامل وابسته است');
}`,
        String.raw`نام و مسیر کتابخانه به سیستم‌عامل وابسته است`,
        'برای پلتفرم‌های مختلف بسته‌بندی و تست جداگانه داشته باشید.');

    add(724, 'C Interoperability', 'هم‌کاری با C شامل بارگذاری توابع C، تعریف نوع‌های معادل و مدیریت اشاره‌گرها و ساختارها در مرز FFI است.',
        ['انواع C به NativeType نگاشت می‌شوند.', 'رشته‌های C باید با Pointer<Utf8> مدیریت شوند.', 'حافظهٔ تخصیص‌یافته باید آزاد شود.'],
        String.raw`import 'dart:ffi';

void main() {
  // type mapping نمونه:
  // int -> Int32
  // double -> Double
  // char* -> Pointer<Utf8>
  print('مدیریت حافظه در مرز C حیاتی است');
}`,
        String.raw`مدیریت حافظه در مرز C حیاتی است`,
        'از پکیج ffi برای کمک به تبدیل رشته و تخصیص حافظه استفاده کنید.');

    add(725, 'Calling C from Dart', 'فراخوانی تابع C از دارت با lookupFunction و تعریف امضای خارجی و نوع برگشتی انجام می‌شود.',
        ['lookupFunction امضای بومی و دارت را می‌گیرد.', 'آرگومان‌ها باید با نوع C هماهنگ باشند.', 'نتیجهٔ برگشتی باید به نوع دارت تبدیل شود.'],
        String.raw`import 'dart:ffi';

void main() {
  // final lib = DynamicLibrary.open('libmath.so');
  // final add = lib.lookupFunction<
  //   Int32 Function(Int32, Int32),
  //   int Function(int, int)
  // >('add');
  // print(add(2, 3));
  print('امضای بومی و دارت باید دقیقاً هماهنگ باشند');
}`,
        String.raw`امضای بومی و دارت باید دقیقاً هماهنگ باشند`,
        'امضای نادرست باعث رفتار تعریف‌نشده و کرش می‌شود.');

    add(726, 'Native Functions', 'تابع بومی با قرارداد Pointers و NativeType اعلان می‌شود و می‌تواند به‌صورت اشاره‌گر تابع یا تابع بومی قابل فراخوانی باشد.',
        ['تابع C باید با extern یا lookupFunction صدا زده شود.', 'آرگومان‌ها باید معادل بایت درست باشند.', 'نوع void و struct نیز قابل نگاشت‌اند.'],
        String.raw`import 'dart:ffi';

typedef NativeAdd = Int32 Function(Int32 a, Int32 b);
typedef DartAdd = int Function(int a, int b);

void main() {
  print('typedefهای FFI نام‌های بومی و دارت را از هم جدا می‌کنند');
}`,
        String.raw`typedefهای FFI نام‌های بومی و دارت را از هم جدا می‌کنند`,
        'برای هر تابع بومی typedef بومی و دارت را جدا و روشن تعریف کنید.');

    add(727, 'Native Types', 'انواع بومی نگاشت نوع‌های دارت به نوع‌های C مانند Int8، Uint32، Float، Double و Pointer هستند.',
        ['Int8..Int64 و Uint8..Uint64 اندازهٔ ثابت دارند.', 'Bool و Char در نسخه‌های اخیر وجود دارند.', 'struct و union به‌صورت کلاس پایه تعریف می‌شوند.'],
        String.raw`import 'dart:ffi';

void main() {
  // Int32 معادل int32_t و Double معادل double است.
  // Voids و Pointerها نیز NativeType هستند.
  print('اندازهٔ نوع بومی باید با ABI کتابخانه یکی باشد');
}`,
        String.raw`اندازهٔ نوع بومی باید با ABI کتابخانه یکی باشد`,
        'اندازه و تراز ساختارها را برای معماری ۳۲ یا ۶۴ بیتی بررسی کنید.');

    add(728, 'Native Memory', 'حافظهٔ بومی خارج از heap دارت با malloc، calloc و free یا allocator پکیج ffi مدیریت می‌شود.',
        ['تخصیص باید آزاد شود تا نشتی رخ ندهد.', 'دسترسی خارج از محدوده امن تعریف‌شده نیست.', 'از arena یا allocator برای مدیریت چرخهٔ عمر استفاده کنید.'],
        String.raw`// با پکیج ffi:
// final arena = Arena();
// final ptr = arena<Int32>(2)..value = 10;
// (ptr + 1).value = 20;
// arena.releaseAll();
void main() {
  print('زندگی حافظهٔ بومی باید مالکیت روشنی داشته باشد');
}`,
        String.raw`زندگی حافظهٔ بومی باید مالکیت روشنی داشته باشد`,
        'حافظه‌ای را که تخصیص داده‌اید آزاد کنید و اشاره‌گر آزادشده را دوباره استفاده نکنید.');

    add(729, 'Pointer Management', 'اشاره‌گرها در FFI آدرس حافظهٔ بومی را نگه می‌دارند و برای خواندن، نوشتن، محاسبهٔ آفست و تبدیل نوع استفاده می‌شوند.',
        ['Pointer<T> با .value یا عناصر دسترسی می‌دهد.', 'Pointer<Pointer<T>> برای آرایه‌ای از اشاره‌گرهاست.', 'nullability و محدوده را بررسی کنید.'],
        String.raw`import 'dart:ffi';

void main() {
  // final ptr = calloc<Int32>(3);
  // ptr.value = 7;
  // (ptr + 1).value = 8;
  // print(ptr[0] + ptr[1]);
  // free(ptr);
  print('اشاره‌گر باید در محدودهٔ حافظهٔ معتبر خوانده شود');
}`,
        String.raw`اشاره‌گر باید در محدودهٔ حافظهٔ معتبر خوانده شود`,
        'پس از free دیگر به اشاره‌گر دسترسی نداشته باشید.');

    add(730, 'Structs', 'ساختار یا Struct نوعی دادهٔ بومی با چند فیلد است که در دارت با کلاس مشتق از Struct و فیلدهای external تعریف می‌شود.',
        ['فیلدها باید external و از نوع بومی باشند.', 'ترتیب و هم‌ترازی با C باید یکی باشد.', 'برای دسترسی به حافظهٔ ساختار از StructPointer استفاده کنید.'],
        String.raw`import 'dart:ffi';

final class Point extends Struct {
  @Int32()
  external int x;
  @Int32()
  external int y;
}

void main() {
  print('هر Struct باید با ABI کد C دقیقاً هماهنگ باشد');
}`,
        String.raw`هر Struct باید با ABI کد C دقیقاً هماهنگ باشد`,
        'ویژگی @Array و @Packed را در صورت نیاز با تعریف C تطبیق دهید.');

    add(731, 'Unions', 'Union نوعی دادهٔ بومی است که فیلدهایش در یک ناحیهٔ حافظهٔ مشترک قرار می‌گیرند و در دارت با Union تعریف می‌شود.',
        ['فقط یک فیلد در هر لحظه معتبر است.', 'اندازهٔ union برابر بزرگ‌ترین عضو است.', 'خواندن عضو نامرتبط تفسیر نادرست می‌دهد.'],
        String.raw`import 'dart:ffi';

final class Value extends Union {
  @Int32()
  external int i;
  @Float()
  external double f;
}

void main() {
  print('کاربرد Union با نوع عضو فعال باید مستند باشد');
}`,
        String.raw`کاربرد Union با نوع عضو فعال باید مستند باشد`,
        'در C و Dart باید اندازه و اعضای union یکسان باشند.');

    add(732, 'Native Assets', 'Native Assets مکانیزمی است برای اعلام، ساخت و بسته‌بندی کد و کتابخانه‌های بومی همراه با پکیج دارت.',
        ['وابستگی بومی در pubspec با hook یا configuration معرفی می‌شود.', 'کد بومی همراه برنامه ساخته و بارگذاری می‌شود.', 'تجربهٔ توزیع چندسکویی را ساده‌تر می‌کند.'],
        String.raw`// نمونهٔ مفهومی پیکربندی:
// native_assets:
//   my_library: ^1.0.0
// دارت ابزار ساخت و بارگذاری را مدیریت می‌کند.
void main() {
  print('Native Assets وابستگی بومی را همراه پکیج مدیریت می‌کند');
}`,
        String.raw`Native Assets وابستگی بومی را همراه پکیج مدیریت می‌کند`,
        'نسخهٔ SDK و پشتیبانی پلتفرم را برای Native Assets بررسی کنید.');

    add(733, 'JavaScript Interoperability', 'هم‌کاری JavaScript به دارت اجازه می‌دهد در مرورگر با APIهای وب، کتابخانه‌های JS و DOM تعامل کند.',
        ['با dart:js_interop و package:web انجام می‌شود.', 'نوع‌های JS با extension به نوع دارت تبدیل می‌شوند.', 'فقط در محیط وب کاربرد دارد.'],
        String.raw`import 'dart:js_interop';

@JS('console.log')
external void log(JSString message);

void main() {
  log('سلام از دارت'.toJS);
}`,
        String.raw`سلام از دارت`,
        'APIهای وب را با package:web تایپ‌شده استفاده کنید.');

    add(734, 'Dart and JavaScript', 'دارت و JavaScript می‌توانند با کامپایل به JS یا از طریق interop هم‌کاری کنند؛ JS قدیمی‌تر و js_interop مدرن‌تر است.',
        ['dart:js_interop روی JS و Wasm قابل استفاده است.', 'dart:js قدیمی و منسوخ است.', 'نوع‌ها در مرز باید به‌درستی تبدیل شوند.'],
        String.raw`import 'dart:js_interop';

void main() {
  var text = 'متن دارت';
  var jsString = text.toJS;
  print(jsString.toDart);
}`,
        String.raw`متن دارت`,
        'برای کد جدید از dart:js_interop استفاده کنید نه dart:js.');

    add(735, 'JavaScript Interop', 'Interop جاوااسکریپت شامل اعلان توابع خارجی، دسترسی به اشیای جهانی و تبدیل نوع‌ها با annotationهای JS است.',
        ['@JS نام خارجی را مشخص می‌کند.', 'external اعضای JS را اعلان می‌کند.', 'JS() برای باز کردن فضای نام استفاده می‌شود.'],
        String.raw`import 'dart:js_interop';

@JS('Math.max')
external JSNumber max(JSNumber a, JSNumber b);

void main() {
  print(max(3.toJS, 8.toJS).toDart);
}`,
        String.raw`8`,
        'نام و امضای خارجی باید دقیقاً با JS واقعی مطابقت داشته باشد.');

    add(736, 'dart:js_interop', 'کتابخانهٔ dart:js_interop نوع‌های واسط، extensionهای تبدیل و ابزارهای تعامل نوع‌امن با JavaScript را فراهم می‌کند.',
        ['شامل JSAny، JSString، JSNumber، JSArray و JSPromise است.', 'toJS و toDart برای تبدیل استفاده می‌شوند.', 'روی وب و Wasm کار می‌کند.'],
        String.raw`import 'dart:js_interop';

void main() {
  JSString s = 'hello'.toJS;
  JSNumber n = 3.5.toJS;
  JSArray<JSNumber> arr = <JSNumber>[1.toJS, 2.toJS].toJS;
  print(s.toDart);
  print(n.toDart);
  print(arr.length);
}`,
        String.raw`hello
3.5
2`,
        'تبدیل‌های toJS و toDart را در مرزهای ورودی و خروجی اعمال کنید.');

    add(737, 'JavaScript Types', 'نوع‌های JavaScript در دارت با JSAny و زیرنوع‌های JSString، JSNumber، JSBoolean، JSArray و JSObject نمایش داده می‌شوند.',
        ['null جاوااسکریپت با JSNull یا nullability مدیریت می‌شود.', 'JSObject پایهٔ اشیای عمومی است.', 'نوع‌های عدد صحیح و اعشاری با extension به int/double تبدیل می‌شوند.'],
        String.raw`import 'dart:js_interop';

void main() {
  var flag = true.toJS;
  var count = 10.toJS;
  var list = [1, 2, 3].map((e) => e.toJS).toList().toJS;
  print(flag.toDart);
  print(count.toDart);
  print(list.length);
}`,
        String.raw`true
10
3`,
        'نوع دقیق JS را نگه دارید و در صورت نیاز صریح تبدیل کنید.');

    add(738, 'JavaScript Functions', 'توابع JavaScript با external یا نوع تابع JS در دارت اعلان و فراخوانی می‌شوند و می‌توانند callback دارت بگیرند.',
        ['JSFunction نوع تابع JS است.', 'تابع دارت با toJS به callback تبدیل می‌شود.', 'اینترفیس باید دقیقاً با امضای JS هماهنگ باشد.'],
        String.raw`import 'dart:js_interop';

@JS('setTimeout')
external void setTimeout(JSFunction callback, int delay);

void main() {
  setTimeout((() {
    print('بعداً اجرا شد');
  }).toJS, 10);
}`,
        String.raw`بعداً اجرا شد`,
        'callbackهای دارت را تا زمانی که JS به آن‌ها نیاز دارد زنده نگه دارید.');

    add(739, 'JavaScript Objects', 'اشیای JavaScript با JSObject و رابط‌های extension type قابل دسترسی‌اند و می‌توان اعضا و متدها را تعریف کرد.',
        ['JSObject نوع پایه است.', 'برای هر API می‌توان extension type ساخت.', 'دسترسی به اعضا با external getter/setter انجام می‌شود.'],
        String.raw`import 'dart:js_interop';

extension type Console._(JSObject _) implements JSObject {
  external void log(JSAny? value);
}

@JS('console')
external Console get console;

void main() {
  console.log('پیام از console'.toJS);
}`,
        String.raw`پیام از console`,
        'برای DOM و APIهای استاندارد از package:web استفاده کنید.');

    add(740, 'JavaScript Promises', 'Promiseهای JavaScript با JSPromise در دارت نمایش داده می‌شوند و با toDart به Future تبدیل می‌شوند.',
        ['JSPromise<T> نوع Promise است.', 'await promise.toDart نتیجه را می‌دهد.', 'خطای reject به Future error تبدیل می‌شود.'],
        String.raw`import 'dart:js_interop';

@JS('fetch')
external JSPromise<JSObject> fetch(String url);

Future<void> main() async {
  // در مرورگر:
  // var response = await fetch('/api').toDart;
  print('Promise را با toDart به Future تبدیل کنید');
}`,
        String.raw`Promise را با toDart به Future تبدیل کنید`,
        'برای Promiseهای بدون مقدار از JSPromise<JSAny?> استفاده کنید.');

    add(741, 'JavaScript Callbacks', 'Callback دارت با toJS به JSFunction تبدیل می‌شود و می‌تواند از رویدادها یا APIهای JS فراخوانی شود.',
        ['امضای callback باید enum نوع‌ها را رعایت کند.', 'خطاهای داخل callback را مدیریت کنید.', 'callback را از حافظه پاک نکنید اگر JS هنوز نگه داشته است.'],
        String.raw`import 'dart:js_interop';

void handleClick(JSAny event) {
  print('کلیک دریافت شد');
}

void main() {
  var callback = handleClick.toJS;
  print(callback.isA<JSFunction>());
}`,
        String.raw`true`,
        'در callbackهای async، Future را مدیریت کنید تا خطا گم نشود.');

    add(742, 'Web Interoperability', 'هم‌کاری وب شامل دسترسی به DOM، رویدادها، Storage، Fetch و APIهای مرورگر با package:web و dart:js_interop است.',
        ['package:web تایپ‌های DOM را فراهم می‌کند.', 'window، document و event قابل استفاده‌اند.', 'کد وب در سرور مستقیم اجرا نمی‌شود.'],
        String.raw`// در پروژهٔ وب با package:web:
// import 'package:web/web.dart' as web;
// void main() {
//   web.document.querySelector('#title')?.textContent = 'سلام';
// }
void main() {
  print('DOM را با package:web مدیریت کنید');
}`,
        String.raw`DOM را با package:web مدیریت کنید`,
        'عبور از DOM به منطق دارت را در توابع کوچک و قابل تست نگه دارید.');

    add(743, 'WebAssembly Interoperability', 'هم‌کاری WebAssembly اجازه می‌دهد دارت با ماژول‌های Wasm یا APIهای wasm در محیط‌های پشتیبانی‌شده تعامل کند.',
        ['Wasm برای اجرای سریع و قابل حمل است.', 'در مرورگر با js_interop و APIهای وب ترکیب می‌شود.', 'پشتیبانی به نسخهٔ SDK و پلتفرم وابسته است.'],
        String.raw`void main() {
  print('Wasm و Dart می‌توانند از طریق مرز نوع‌دار تعامل کنند');
}`,
        String.raw`Wasm و Dart می‌توانند از طریق مرز نوع‌دار تعامل کنند`,
        'برای جزئیات API به مستندات نسخهٔ Dart خود مراجعه کنید.');

    add(744, 'Platform Interoperability', 'هم‌کاری پلتفرم تعامل با APIهای بومی سیستم‌عامل و پلتفرم‌ها از طریق FFI، channel در Flutter یا سرویس‌های پلتفرم است.',
        ['مرز پلتفرم را پشت رابط دارت پنهان کنید.', 'خطا و نسخهٔ پلتفرم را مدیریت کنید.', 'کد دارت قابل تست را از کد پلتفرم جدا کنید.'],
        String.raw`abstract interface class PlatformInfo {
  String get osName;
}

class FakePlatformInfo implements PlatformInfo {
  @override
  String get osName => 'TestOS';
}

void main() {
  PlatformInfo info = FakePlatformInfo();
  print(info.osName);
}`,
        String.raw`TestOS`,
        'برای هر پلتفرم تست یکپارچگی جداگانه داشته باشید.');
})();
