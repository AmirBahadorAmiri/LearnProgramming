(function () {
    const add = dartGroup('Dart Collections');

    add(238, 'Dart Collections', 'مجموعه‌ها ساختارهایی برای نگهداری چند مقدار هستند و دارت خوشه‌ای از مجموعه‌های استاندارد و پرقدرت دارد.',
        ['List، Set و Map پرکاربردترین مجموعه‌ها هستند.', 'کتابخانهٔ dart:collection کلاس‌های بیشتری دارد.', 'بیشتر عملیات مجموعه‌ها با متدهای زنجیره‌ای انجام می‌شود.'],
        String.raw`void main() {
  var items = [1, 2, 3];
  print(items.length);
}`,
        String.raw`3`,
        'نوع مجموعه را بر اساس نیاز به ترتیب، یگانگی و نقشه انتخاب کنید.');

    add(239, 'Collection Types', 'دارت مجموعه‌های اصلی List، Set و Map و همچنین Iterable، Queue و LinkedList دارد.',
        ['List دنبالهٔ مرتب و اندیس‌دار است.', 'Set عناصر یکتا نگه می‌دارد.', 'Map جفت‌های کلید/مقدار را ذخیره می‌کند.'],
        String.raw`void main() {
  List<int> list = [1, 2];
  Set<int> set = {1, 2, 2};
  Map<String, int> map = {'a': 1};
  print('$list $set $map');
}`,
        String.raw`[1, 2] {1, 2} {a: 1}`,
        'برای صف از Queue در dart:collection استفاده کنید.');

    add(240, 'Iterable', 'Iterable رابط مشترک همهٔ مجموعه‌های قابل پیمایش است و متدهای lazy مانند map، where و expand دارد.',
        ['List و Set هر دو Iterable هستند.', 'بسیاری از عملیات Iterable تنبل هستند.', 'برای مصرف نتیجه به toList یا for-in نیاز است.'],
        String.raw`void main() {
  Iterable<int> numbers = [1, 2, 3, 4];
  var evens = numbers.where((n) => n.isEven);
  print(evens.toList());
}`,
        String.raw`[2, 4]`,
        'عملیات زنجیره‌ای Iterable بدون ساخت لیست میانی کار می‌کنند.');

    add(241, 'Collection Literals', 'مجموعه‌ها را می‌توان با نوشتار خالص []، {} و : ساخت که کوتاه‌ترین راه ساخت آن‌هاست.',
        ['[] لیست می‌سازد.', '{} بدون : مجموعهٔ خالی یا Set است.', '{key: value} نقشه می‌سازد.'],
        String.raw`void main() {
  var list = <int>[1, 2];
  var map = <String, int>{'x': 1};
  print('$list $map');
}`,
        String.raw`[1, 2] {x: 1}`,
        'برای مجموعهٔ خالی نوع را مشخص کنید تا نوع‌دهی درست باشد.');

    add(242, 'Collection Constructors', 'سازنده‌های صریح مانند List.generate، Set.from و Map.from کنترل بیشتری روی ساخت مجموعه می‌دهند.',
        ['List.generate(length, generator) لیست تولید می‌کند.', 'Set.from یک Iterable را به مجموعه تبدیل می‌کند.', 'Map.from نقشه را کپی می‌سازد.'],
        String.raw`void main() {
  var squares = List.generate(3, (i) => i * i);
  var set = Set.from([1, 1, 2]);
  print(squares);
  print(set);
}`,
        String.raw`[0, 1, 4]
{1, 2}`,
        'برای داده‌های پویا از generate استفاده کنید.');

    add(243, 'Collection Properties', 'ویژگی‌های رایج مجموعه‌ها شامل length، isEmpty، isNotEmpty، first و last است.',
        ['length تعداد عناصر را می‌دهد.', 'isEmpty و isNotEmpty بولین هستند.', 'first و last اولین و آخرین عنصر را برمی‌گردانند.'],
        String.raw`void main() {
  var list = [10, 20, 30];
  print(list.length);
  print(list.isEmpty);
  print(list.first);
  print(list.last);
}`,
        String.raw`3
false
10
30`,
        'روی مجموعهٔ خالی، first و last خطا می‌دهند.');

    add(244, 'Collection Methods', 'متدهای مجموعه‌ها شامل add، remove، contains، map، where و reduce هستند و بیشتر آن‌ها برای Iterable مشترک‌اند.',
        ['add و remove برای مجموعه‌های تغییرپذیر است.', 'map و where روی Iterable کار می‌کنند.', 'reduce و fold برای تجمیع به کار می‌روند.'],
        String.raw`void main() {
  var nums = [1, 2, 3];
  nums.add(4);
  print(nums.contains(3));
  print(nums.map((n) => n * 2).toList());
}`,
        String.raw`true
[2, 4, 6, 8]`,
        'متدهای تغییرناپذیر نسخهٔ جدید برمی‌گردانند و اصل را تغییر نمی‌دهند.');

    add(245, 'Collection Iteration', 'پیمایش مجموعه با for-in، برای اندیس‌دار و متد forEach انجام می‌شود.',
        ['for-in برای خواندن ساده مناسب است.', 'forEach یک تابع روی هر عنصر اجرا می‌کند.', 'نمی‌توانید هنگام پیمایش عنصر را حذف کنید.'],
        String.raw`void main() {
  var names = ['Ali', 'Sara'];
  for (var name in names) {
    print(name);
  }
  names.forEach((n) => print(n.length));
}`,
        String.raw`Ali
Sara
3
4`,
        'برای تغییر مجموعه در حین پیمایش روی کپی آن کار کنید.');

    add(246, 'Collection Transformations', 'تبدیل مجموعه‌ها با map، where، expand و toList انجام می‌شود و زنجیره‌پذیر است.',
        ['map هر عنصر را تبدیل می‌کند.', 'where عناصر ناخواسته را حذف می‌کند.', 'expand هر عنصر را به چند عنصر باز می‌کند.'],
        String.raw`void main() {
  var words = ['a', 'bb', 'ccc'];
  var lengths = words.map((w) => w.length).toList();
  print(lengths);
}`,
        String.raw`[1, 2, 3]`,
        'با toList یا toSet نتیجهٔ نهایی را مصرف کنید تا عملیات تنبل اجرا شود.');

    add(247, 'Collection Filtering', 'فیلتر کردن مجموعه با where و whereType انجام می‌شود و عناصری را نگه می‌دارد که شرط را برآورده کنند.',
        ['where یک Iterable تنبل برمی‌گرداند.', 'whereType عناصر nullable را بر اساس نوع فیلتر می‌کند.', 'با firstWhere می‌توان اولین نتیجه را گرفت.'],
        String.raw`void main() {
  var nums = [1, 2, 3, 4, 5];
  print(nums.where((n) => n > 3).toList());
  print(nums.whereType<int>().length);
}`,
        String.raw`[4, 5]
5`,
        'شرط where باید بولین برگرداند.');

    add(248, 'Collection Searching', 'جستجو در مجموعه‌ها با contains، indexWhere، firstWhere و any/all انجام می‌شود.',
        ['contains بررسی می‌کند عنصر وجود دارد یا نه.', 'indexWhere اندیس اولین تطبیق را می‌دهد.', 'firstWhere یا مقدار یا استثنا می‌دهد.'],
        String.raw`void main() {
  var nums = [10, 20, 30];
  print(nums.contains(20));
  print(nums.indexWhere((n) => n > 15));
  print(nums.any((n) => n > 25));
}`,
        String.raw`true
1
true`,
        'برای مقدار پیش‌فرض در firstWhere از orElse استفاده کنید.');

    add(249, 'Collection Sorting', 'مرتب‌سازی لیست‌ها با sort یا List.of(...)..sort انجام می‌شود و برای ترتیب سفارشی compare می‌دهید.',
        ['sort درجا و تغییرپذیر است.', 'compareTo ترتیب پیش‌فرض را می‌دهد.', 'برای مرتب‌سازی نزولی ترتیب را معکوس کنید.'],
        String.raw`void main() {
  var nums = [3, 1, 2];
  nums.sort();
  print(nums);
  nums.sort((a, b) => b.compareTo(a));
  print(nums);
}`,
        String.raw`[1, 2, 3]
[3, 2, 1]`,
        'sort لیست اصلی را تغییر می‌دهد؛ برای حفظ آن روی کپی کار کنید.');

    add(250, 'Collection Mapping', 'map روی Iterable تابعی را به هر عنصر اعمال می‌کند و Iterable جدیدی از نتایج تنبل تولید می‌کند.',
        ['نوع خروجی می‌تواند متفاوت باشد.', 'map تنبل است و فقط هنگام مصرف اجرا می‌شود.', 'برای جمع کردن به لیست از toList استفاده کنید.'],
        String.raw`void main() {
  var nums = [1, 2, 3];
  var labels = nums.map((n) => 'عدد $n');
  print(labels.toList());
}`,
        String.raw`[عدد 1, عدد 2, عدد 3]`,
        'اگر نتیجه را چند بار مصرف می‌کنید، به لیست تبدیل کنید تا دوباره محاسبه نشود.');

    add(251, 'Collection Aggregation', 'تجمیع مجموعه با reduce، fold و مجموع‌های عددی انجام می‌شود.',
        ['reduce از عناصر خود مجموعه به‌عنوان مقدار اولیه استفاده می‌کند.', 'fold مقدار اولیهٔ مشخص می‌گیرد.', 'sum روی Iterable<num> است.'],
        String.raw`void main() {
  var nums = [1, 2, 3, 4];
  print(nums.reduce((a, b) => a + b));
  print(nums.fold(10, (a, b) => a + b));
}`,
        String.raw`10
20`,
        'روی مجموعهٔ خالی reduce خطا می‌دهد؛ fold امن‌تر است.');

    add(252, 'Collection Predicates', 'پیش‌سنج‌ها توابعی هستند که برای هر عنصر بولین برمی‌گردانند و با any، every و where استفاده می‌شوند.',
        ['any اگر حداقل یک عنصر شرط را برآورده کند true است.', 'every اگر همه عناصر شرط را برآورده کنند true است.', 'where عناصر منطبق را انتخاب می‌کند.'],
        String.raw`void main() {
  var nums = [2, 4, 6];
  print(nums.every((n) => n.isEven));
  print(nums.any((n) => n > 5));
}`,
        String.raw`true
true`,
        'نام تابع پیش‌سنج را معنادار انتخاب کنید تا کد خوانا شود.');

    add(253, 'Collection Spread Operator', 'عملگر اسپرد ... عناصر یک مجموعه را درون مجموعهٔ جدید پخش می‌کند.',
        ['در لیست، ست و نقشه کار می‌کند.', 'می‌توان چند مجموعه را ترکیب کرد.', 'برای ساخت کپی سریع مناسب است.'],
        String.raw`void main() {
  var a = [1, 2];
  var b = [0, ...a, 3];
  print(b);
}`,
        String.raw`[0, 1, 2, 3]`,
        'اسپرد کپی سطحی می‌سازد و اشیای تودرتو را کپی نمی‌کند.');

    add(254, 'Null-Aware Spread Operator', 'اسپرد آگاه از null با ...? فقط در صورت غیرnull بودن مجموعه، عناصر آن را اضافه می‌کند.',
        ['در صورت null بودن مجموعه هیچ عنصری اضافه نمی‌شود.', 'در لیست، ست و نقشه کاربرد دارد.', 'جایگزین if اضافه است.'],
        String.raw`void main() {
  List<int>? optional;
  var result = [1, ...?optional, 2];
  print(result);
}`,
        String.raw`[1, 2]`,
        'برای ترکیب مجموعه‌های اختیاری از ...? استفاده کنید.');

    add(255, 'Collection If', 'collection-if اجازه می‌دهد عنصری را بر اساس شرط داخل literal مجموعه بگذارید.',
        ['نحو: if (condition) element', 'else نیز پشتیبانی می‌شود.', 'در نقشه برای درج شرطی entry کاربرد دارد.'],
        String.raw`void main() {
  bool includeAdmin = true;
  var roles = ['user', if (includeAdmin) 'admin'];
  print(roles);
}`,
        String.raw`[user, admin]`,
        'collection-if کد شرطی اضافه را حذف می‌کند.');

    add(256, 'Collection For', 'collection-for حلقه‌ای را درون literal مجموعه قرار می‌دهد تا عناصر را پویا تولید کند.',
        ['نحو: for (var item in items) value', 'می‌توان با if و spread ترکیب کرد.', 'در نقشه‌ها هم کاربرد دارد.'],
        String.raw`void main() {
  var doubled = [for (var n in [1, 2, 3]) n * 2];
  print(doubled);
}`,
        String.raw`[2, 4, 6]`,
        'برای داده‌های بزرگ، خوانایی را با محدود کردن تودرتویی حفظ کنید.');

    add(257, 'Collection Expansion', 'expand یک مجموعه را که هر عنصرش خود مجموعه است به یک دنبالهٔ تخت تبدیل می‌کند.',
        ['map یک به یک است اما expand یک به چند.', 'نتیجهٔ expand تنبل است.', 'با toList به لیست تبدیل کنید.'],
        String.raw`void main() {
  var lists = [[1, 2], [3]];
  var flat = lists.expand((x) => x).toList();
  print(flat);
}`,
        String.raw`[1, 2, 3]`,
        'expand برای پهن کردن مجموعه‌های تودرتو مناسب است.');

    add(258, 'Dart Lists', 'لیست در دارت دنباله‌ای مرتب و اندیس‌دار از عناصر است که دسترسی سریع به عناصر و تغییر آن‌ها را ممکن می‌کند.',
        ['عناصر با اندیس از صفر دسترسی دارند.', 'می‌تواند رشدپذیر یا با طول ثابت باشد.', 'لیست‌ها نوع ژنریک دارند مانند List<int>.'],
        String.raw`void main() {
  List<String> cities = ['Tehran', 'Shiraz'];
  print(cities[0]);
  print(cities.length);
}`,
        String.raw`Tehran
2`,
        'نوع عناصر لیست را مشخص کنید تا ایمنی نوع حفظ شود.');

    add(259, 'List Declaration', 'اعلان لیست می‌تواند با var، نوع صریح List<T> یا final انجام شود.',
        ['List<int> numbers = [1, 2]; نوع را مشخص می‌کند.', 'var lists = <int>[] نوع را از context می‌گیرد.', 'final فقط متغیر را تغییرناپذیر می‌کند نه محتوای لیست را.'],
        String.raw`void main() {
  List<int> scores = [18, 19];
  final names = <String>['Ali'];
  names.add('Sara');
  print('$scores $names');
}`,
        String.raw`[18, 19] [Ali, Sara]`,
        'final بودن متغیر به معنی غیرقابل‌تغییر بودن لیست نیست.');

    add(260, 'List Creation', 'لیست‌ها با literal، سازنده‌ها، List.filled، List.generate و List.from ساخته می‌شوند.',
        ['[] لیست خالی می‌سازد.', 'List.filled(length, value) مقدار تکرارشده می‌سازد.', 'List.generate مقدارها را محاسبه می‌کند.'],
        String.raw`void main() {
  var empty = [];
  var filled = List.filled(3, 0);
  var generated = List.generate(3, (i) => i + 1);
  print('$empty $filled $generated');
}`,
        String.raw`[] [0, 0, 0] [1, 2, 3]`,
        'List.filled با مقدار قابل‌تغییر مانند لیست، همان شیء را تکرار می‌کند؛ از generate استفاده کنید.');

    add(261, 'List Constructors', 'سازنده‌های List شامل List.empty، List.filled، List.generate، List.from و List.of هستند.',
        ['List.empty() لیست خالی می‌سازد.', 'List.from یک Iterable را کپی می‌کند.', 'List.of کپی رشدپذیر می‌سازد.'],
        String.raw`void main() {
  var source = [1, 2];
  var copy = List.of(source);
  copy.add(3);
  print(source);
  print(copy);
}`,
        String.raw`[1, 2]
[1, 2, 3]`,
        'برای کپی سطحی لیست از List.of یا List.from استفاده کنید.');

    add(262, 'List Length', 'طول لیست با ویژگی length خوانده می‌شود و در لیست رشدپذیر با افزودن یا حذف تغییر می‌کند.',
        ['length تعداد عناصر است.', 'برای لیست خالی صفر است.', 'در لیست با طول ثابت قابل تغییر نیست.'],
        String.raw`void main() {
  var items = ['a', 'b'];
  print(items.length);
  items.add('c');
  print(items.length);
}`,
        String.raw`2
3`,
        'برای بررسی خالی بودن از isEmpty استفاده کنید.');
})();
