(function () {
    const add = dartGroup('Dart Collections');

    add(287, 'Set Operations', 'عملیات مجموعه‌ها شامل اجتماع، اشتراک، تفاضل و بررسی زیرمجموعه بودن است.',
        ['union عناصر هر دو را بدون تکرار ترکیب می‌کند.', 'intersection عناصر مشترک را می‌دهد.', 'difference عناصر مجموعهٔ اول را که در دوم نیستند برمی‌گرداند.'],
        String.raw`void main() {
  var a = {1, 2, 3};
  var b = {2, 4};
  print(a.union(b));
  print(a.difference(b));
}`,
        String.raw`{1, 2, 3, 4}
{1, 3}`,
        'این عملیات مجموعه‌های جدید برمی‌گردانند و اصل را تغییر نمی‌دهند.');

    add(288, 'Set Union', 'اجتماع دو مجموعه با union همهٔ عناصر یکتای هر دو را در مجموعه‌ای جدید جمع می‌کند.',
        ['نتیجه یک Set جدید است.', 'تکراری‌ها حذف می‌شوند.', 'ترتیب عناصر ابتدا از مجموعهٔ اول سپس عناصر جدید مجموعهٔ دوم است.'],
        String.raw`void main() {
  var front = {'html', 'css'};
  var back = {'dart', 'css'};
  print(front.union(back));
}`,
        String.raw`{html, css, dart}`,
        'union را برای ادغام مجموعه‌های برچسب یا دسترسی‌ها به کار ببرید.');

    add(289, 'Set Intersection', 'اشتراک دو مجموعه با intersection فقط عناصری را برمی‌گرداند که در هر دو وجود دارند.',
        ['برای یافتن ویژگی‌های مشترک مناسب است.', 'نتیجه Set جدید است.', 'اگر اشتراک خالی باشد مجموعهٔ خالی برمی‌گردد.'],
        String.raw`void main() {
  var a = {1, 2, 3, 4};
  var b = {3, 4, 5};
  print(a.intersection(b));
}`,
        String.raw`{3, 4}`,
        'intersection ترتیب عناصر مجموعهٔ اول را تا حد امکان حفظ می‌کند.');

    add(290, 'Set Difference', 'تفاضل دو مجموعه با difference عناصری از مجموعهٔ اول را می‌دهد که در مجموعهٔ دوم نیستند.',
        ['عملگر تفاضل غیرمتقارن است.', 'a.difference(b) با b.difference(a) فرق دارد.', 'نتیجه Set جدید است.'],
        String.raw`void main() {
  var all = {1, 2, 3, 4};
  var blocked = {2, 4};
  print(all.difference(blocked));
}`,
        String.raw`{1, 3}`,
        'برای حذف چند مقدار از مجموعه، difference مناسب‌تر از removeAll است.');

    add(291, 'Dart Maps', 'نقشه یا Map مجموعه‌ای از جفت‌های کلید و مقدار است و به هر کلید یکتا یک مقدار نسبت می‌دهد.',
        ['کلیدها یکتا هستند.', 'دسترسی به مقدار با کلید انجام می‌شود.', 'Map<K, V> نوع کلید و مقدار را مشخص می‌کند.'],
        String.raw`void main() {
  var capitals = {'Iran': 'Tehran', 'Japan': 'Tokyo'};
  print(capitals['Iran']);
  print(capitals.length);
}`,
        String.raw`Tehran
2`,
        'برای داده‌های ساختارمند شبیه شیء از Map استفاده کنید.');

    add(292, 'Map Declaration', 'اعلان Map با Map<K, V>، literal آکولاد یا var انجام می‌شود.',
        ['نوع کلید و مقدار را مشخص کنید.', 'نقشهٔ خالی با <String, int>{} ساخته می‌شود.', 'کلیدها باید hashCode و == سازگار داشته باشند.'],
        String.raw`void main() {
  Map<String, int> ages = {'Ali': 20};
  var empty = <String, int>{};
  print(ages);
  print(empty.isEmpty);
}`,
        String.raw`{Ali: 20}
true`,
        'نوع ژنریک را در اعلان Map مشخص کنید.');

    add(293, 'Map Creation', 'نقشه‌ها با literal، Map.from، Map.of و Map.fromEntries ساخته می‌شوند.',
        ['literal کوتاه‌ترین راه است.', 'Map.fromEntries از لیست Entry می‌سازد.', 'Map.from کپی سطحی می‌دهد.'],
        String.raw`void main() {
  var entries = [MapEntry('a', 1), MapEntry('b', 2)];
  var map = Map<String, int>.fromEntries(entries);
  print(map);
}`,
        String.raw`{a: 1, b: 2}`,
        'از MapEntry برای ساخت نقشه از عناصر پویا استفاده کنید.');

    add(294, 'Map Constructors', 'سازنده‌های Map شامل Map()، Map.from، Map.of، Map.unmodifiable و Map.identity هستند.',
        ['Map() نقشهٔ خالی می‌سازد.', 'Map.fromEntries از Entryها می‌سازد.', 'Map.unmodifiable تغییر را ممنوع می‌کند.'],
        String.raw`void main() {
  var map = Map<String, int>();
  map['x'] = 10;
  print(map);
  print(Map.of(map));
}`,
        String.raw`{x: 10}
{x: 10}`,
        'Map.of برای کپی نقشه‌ای که می‌خواهید جداگانه تغییر دهید مناسب است.');

    add(295, 'Map Keys', 'کلیدها با ویژگی keys به‌صورت Iterable قابل پیمایش در دسترس‌اند.',
        ['keys مجموعه‌ای از کلیدهای یکتا است.', 'می‌توان آن را به لیست یا مجموعه تبدیل کرد.', 'پیمایش کلیدها برای پردازش داده‌ها کاربرد دارد.'],
        String.raw`void main() {
  var scores = {'Ali': 18, 'Sara': 20};
  print(scores.keys.toList());
  print(scores.keys.contains('Ali'));
}`,
        String.raw`[Ali, Sara]
true`,
        'کلیدها قابل تغییر نیستند مگر با حذف و افزودن مجدد.');

    add(296, 'Map Values', 'مقادیر یک نقشه با ویژگی values به‌صورت Iterable در دسترس‌اند.',
        ['values ترتیب کلیدها را دنبال می‌کند.', 'می‌توان روی آن map و reduce اجرا کرد.', 'مقادیر می‌توانند تکراری باشند.'],
        String.raw`void main() {
  var scores = {'Ali': 18, 'Sara': 20};
  print(scores.values.toList());
  print(scores.values.reduce((a, b) => a + b));
}`,
        String.raw`[18, 20]
38`,
        'برای دسترسی به جفت‌های کامل از entries استفاده کنید.');

    add(297, 'Map Entries', 'هر جفت کلید و مقدار در Map به‌صورت MapEntry با کلید و مقدار در دسترس است.',
        ['entries یک Iterable از MapEntry است.', 'هر Entry دارای key و value است.', 'با Map.fromEntries می‌توان نقشه ساخت.'],
        String.raw`void main() {
  var map = {'a': 1, 'b': 2};
  for (var entry in map.entries) {
    print('$entry.key=$entry.value');
  }
}`,
        String.raw`a=1
b=2`,
        'برای فیلتر یا تبدیل نقشه‌ها از entries بهره ببرید.');

    add(298, 'Access Map Items', 'دسترسی به مقدار نقشه با [] یا متدهای containsKey و putIfAbsent انجام می‌شود.',
        ['[] برای کلید ناموجود null برمی‌گرداند.', 'containsKey بررسی وجود کلید است.', 'putIfAbsent در صورت نبود کلید مقدار می‌دهد.'],
        String.raw`void main() {
  var map = {'a': 1};
  print(map['a']);
  print(map['b']);
  print(map.containsKey('a'));
  map.putIfAbsent('b', () => 2);
  print(map);
}`,
        String.raw`1
null
true
{a: 1, b: 2}`,
        'برای نقشه‌های با مقدار nullable، null می‌تواند مقدار واقعی هم باشد.');

    add(299, 'Change Map Items', 'تغییر مقدار نقشه با انتساب به کلید یا update انجام می‌شود.',
        ['انتساب به کلید موجود مقدار را عوض می‌کند.', 'update مقدار را با تابع تغییر می‌دهد.', 'updateAll همهٔ مقادیر را تغییر می‌دهد.'],
        String.raw`void main() {
  var prices = {'apple': 100, 'banana': 50};
  prices['apple'] = 120;
  prices.update('banana', (v) => v + 20);
  print(prices);
}`,
        String.raw`{apple: 120, banana: 70}`,
        'update در صورت نبود کلید خطا می‌دهد مگر ifAbsent بدهید.');

    add(300, 'Add Map Items', 'افزودن به نقشه با انتساب کلید جدید، addAll و putIfAbsent انجام می‌شود.',
        ['کلید جدید مستقیماً اضافه می‌شود.', 'addAll ورودی‌های نقشهٔ دیگر را اضافه می‌کند.', 'putIfAbsent فقط در صورت نبود کلید اضافه می‌کند.'],
        String.raw`void main() {
  var map = <String, int>{'a': 1};
  map['b'] = 2;
  map.addAll({'c': 3, 'a': 10});
  map.putIfAbsent('a', () => 99);
  print(map);
}`,
        String.raw`{a: 10, b: 2, c: 3}`,
        'addAll روی کلید تکراری مقدار قبلی را بازنویسی می‌کند.');

    add(301, 'Remove Map Items', 'حذف از نقشه با remove، removeWhere و clear انجام می‌شود.',
        ['remove مقدار حذف‌شده را برمی‌گرداند.', 'removeWhere شرط را روی جفت‌ها بررسی می‌کند.', 'clear همهٔ ورودی‌ها را پاک می‌کند.'],
        String.raw`void main() {
  var map = {'a': 1, 'b': 2, 'c': 3};
  print(map.remove('b'));
  map.removeWhere((k, v) => v > 2);
  print(map);
}`,
        String.raw`2
{a: 1}`,
        'when حذف در حین پیمایش، از removeWhere استفاده کنید.');

    add(302, 'Loop Maps', 'پیمایش نقشه با for-in روی entries یا روی keys و دسترسی به مقدار انجام می‌شود.',
        ['entries برای دسترسی هم‌زمان کلید و مقدار بهترین است.', 'keys فقط کلیدها را می‌دهد.', 'forEach تابعی با کلید و مقدار اجرا می‌کند.'],
        String.raw`void main() {
  var scores = {'Ali': 18, 'Sara': 20};
  scores.forEach((name, score) {
    print('$name: $score');
  });
}`,
        String.raw`Ali: 18
Sara: 20`,
        'ترتیب پیمایش نقشه در Dart جدول‌های LinkedHashMap ترتیب درج را حفظ می‌کند.');

    add(303, 'Map Methods', 'نقشه متدهایی مانند containsValue، updateAll، map و removeWhere دارد.',
        ['containsValue مقدار را جستجو می‌کند.', 'updateAll همهٔ مقادیر را با تابع تغییر می‌دهد.', 'map نقشه را به نوع دیگری تبدیل می‌کند.'],
        String.raw`void main() {
  var map = {'a': 1, 'b': 2};
  print(map.containsValue(2));
  var doubled = map.map((k, v) => MapEntry(k, v * 2));
  print(doubled);
}`,
        String.raw`true
{a: 2, b: 4}`,
        'map روی Map نقشهٔ جدید برمی‌گرداند و اصل را تغییر نمی‌دهد.');

    add(304, 'Map Operations', 'عملیات نقشه شامل ادغام، فیلتر، تبدیل و افزودن گروهی است.',
        ['addAll نقشه‌های دیگر را ادغام می‌کند.', 'removeWhere فیلتر حذفی انجام می‌دهد.', 'entries برای پردازش‌های پیچیده مفید است.'],
        String.raw`void main() {
  var map = {'a': 1, 'b': 2};
  map.addAll({'b': 20, 'c': 3});
  map.removeWhere((k, v) => v.isEven);
  print(map);
}`,
        String.raw`{c: 3}`,
        'عملیات نقشه را طوری بنویسید که اثر بازنویسی کلیدها مشخص باشد.');

    add(305, 'Map Transformations', 'تبدیل نقشه شامل map، entries.map و fromEntries است.',
        ['map جفت‌های جدید می‌سازد.', 'entries.map برای تغییر شکل جفت‌ها است.', 'fromEntries از Iterable<MapEntry> نقشه می‌سازد.'],
        String.raw`void main() {
  var map = {'a': 1, 'b': 2};
  var swapped = Map.fromEntries(
    map.entries.map((e) => MapEntry(e.value, e.key)),
  );
  print(swapped);
}`,
        String.raw`{1: a, 2: b}`,
        'برای تبدیل نقشه به لیست از entries.toList استفاده کنید.');

    add(306, 'Map Iteration', 'تکرار نقشه با for-in، forEach و پیمایش keys/values انجام می‌شود.',
        ['for-in روی entries رایج‌ترین روش است.', 'forEach هر جفت را به تابع می‌دهد.', 'پیمایش keys برای دسترسی به مقدار با [] است.'],
        String.raw`void main() {
  var ages = {'Ali': 20, 'Sara': 22};
  for (var key in ages.keys) {
    print('$key -> $ages[key]');
  }
}`,
        String.raw`Ali -> 20
Sara -> 22`,
        'هنگام پیمایش، نقشه را تغییر ندهید.');

    add(307, 'Map Filtering', 'فیلتر نقشه با removeWhere یا ساخت نقشهٔ جدید از entries.where انجام می‌شود.',
        ['removeWhere درجا حذف می‌کند.', 'entries.where نقشهٔ جدید می‌سازد.', 'شرط روی کلید و مقدار اعمال می‌شود.'],
        String.raw`void main() {
  var scores = {'Ali': 12, 'Sara': 19, 'Reza': 8};
  var passed = Map.fromEntries(
    scores.entries.where((e) => e.value >= 10),
  );
  print(passed);
}`,
        String.raw`{Ali: 12, Sara: 19}`,
        'برای حفظ نقشهٔ اصلی از روش غیرتخریبی استفاده کنید.');

    add(308, 'Map Mapping', 'map روی نقشه هر جفت را به MapEntry جدید تبدیل می‌کند.',
        ['تابع تبدیل باید MapEntry برگرداند.', 'نوع کلید و مقدار می‌تواند تغییر کند.', 'نتیجهٔ آن نقشهٔ جدید است.'],
        String.raw`void main() {
  var scores = {'Ali': 18, 'Sara': 20};
  var grades = scores.map((name, score) => MapEntry(name, score >= 18 ? 'A' : 'B'));
  print(grades);
}`,
        String.raw`{Ali: A, Sara: A}`,
        'برای تبدیل مقدار به نوع جدید، MapEntry با نوع مناسب برگردانید.');

    add(309, 'Unmodifiable Collections', 'مجموعه‌های unmodifiable قابل تغییر نیستند اما می‌توانند نمای زندهٔ مجموعهٔ اصلی باشند.',
        ['با List.unmodifiable، Set.unmodifiable و Map.unmodifiable ساخته می‌شوند.', 'برخی سازنده‌ها کپی می‌سازند و برخی نما می‌دهند.', 'تلاش برای تغییر خطای UnsupportedError می‌دهد.'],
        String.raw`void main() {
  var list = List<int>.unmodifiable([1, 2]);
  print(list);
  try {
    list.add(3);
  } catch (e) {
    print(e.runtimeType);
  }
}`,
        String.raw`[1, 2]
UnsupportedError`,
        'اگر نمای زنده نمی‌خواهید، از کپی unmodifiable استفاده کنید.');

    add(310, 'Immutable Collections', 'مجموعه‌های تغییرناپذیر در دارت با const یا unmodifiable ساخته می‌شوند و محتوایشان تغییر نمی‌کند.',
        ['const [...] ثابت زمان کامپایل است.', 'unmodifiable در زمان اجرا فقط خواندنی می‌شود.', 'برای داده‌های پیکربندی و API مناسب است.'],
        String.raw`const List<String> roles = ['user', 'admin'];

void main() {
  print(roles);
  print(roles.length);
}`,
        String.raw`[user, admin]
2`,
        'برای داده‌های ثابت زمان کامپایل const سبک‌تر از unmodifiable است.');
})();
