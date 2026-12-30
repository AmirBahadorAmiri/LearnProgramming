(function () {
    const add = dartGroup('Dart Collections');

    add(263, 'Access List Items', 'دسترسی به عناصر لیست با عملگر [] و اندیس از صفر انجام می‌شود.',
        ['first و last عناصر ابتدا و انتها را می‌دهند.', 'elementAt برای اندیس امن‌تر در Iterable است.', 'اندیس خارج از محدوده خطای RangeError می‌دهد.'],
        String.raw`void main() {
  var colors = ['red', 'green', 'blue'];
  print(colors[0]);
  print(colors.last);
  print(colors.elementAt(1));
}`,
        String.raw`red
blue
green`,
        'اندیس را قبل از دسترسی بررسی کنید یا از elementAt استفاده کنید.');

    add(264, 'Change List Items', 'تغییر عنصر لیست با انتساب به اندیس یا متدهایی مانند replaceRange انجام می‌شود.',
        ['فقط لیست‌های رشدپذیر یا تغییرپذیر قابل تغییرند.', 'مقدار جدید باید با نوع لیست سازگار باشد.', 'replaceRange بازه را جایگزین می‌کند.'],
        String.raw`void main() {
  var nums = [1, 2, 3];
  nums[1] = 20;
  print(nums);
  nums.replaceRange(0, 2, [9]);
  print(nums);
}`,
        String.raw`[1, 20, 3]
[9, 3]`,
        'در لیست ثابت انتساب به اندیس خطای UnsupportedError می‌دهد.');

    add(265, 'Add List Items', 'افزودن عنصر به لیست با add، addAll و insert انجام می‌شود.',
        ['add یک عنصر به انتها اضافه می‌کند.', 'addAll چند عنصر را اضافه می‌کند.', 'insert در اندیس مشخص درج می‌کند.'],
        String.raw`void main() {
  var items = ['a'];
  items.add('b');
  items.addAll(['c', 'd']);
  items.insert(0, 'z');
  print(items);
}`,
        String.raw`[z, a, b, c, d]`,
        'insert اندیس را جابه‌جا می‌کند و در لیست ثابت مجاز نیست.');

    add(266, 'Remove List Items', 'حذف از لیست با remove، removeAt، removeLast، removeWhere و clear انجام می‌شود.',
        ['remove اولین مقدار منطبق را حذف می‌کند.', 'removeAt بر اساس اندیس حذف می‌کند.', 'removeWhere همهٔ عناصر منطبق را پاک می‌کند.'],
        String.raw`void main() {
  var nums = [1, 2, 3, 2];
  nums.remove(2);
  print(nums);
  nums.removeWhere((n) => n == 2);
  print(nums);
}`,
        String.raw`[1, 3, 2]
[1, 3]`,
        'remove مقدار را برمی‌گرداند که نشان می‌دهد حذف انجام شد یا نه.');

    add(267, 'Loop Lists', 'پیمایش لیست با for کلاسیک، for-in و forEach انجام می‌شود.',
        ['for کلاسیک دسترسی به اندیس را ممکن می‌کند.', 'for-in ساده‌تر و خواناتر است.', 'forEach تابعی روی هر عنصر صدا می‌زند.'],
        String.raw`void main() {
  var names = ['Ali', 'Sara'];
  for (int i = 0; i < names.length; i++) {
    print('$i: $names[i]');
  }
}`,
        String.raw`0: Ali
1: Sara`,
        'اگر به اندیس نیاز ندارید for-in را ترجیح دهید.');

    add(268, 'List Methods', 'لیست متدهای متنوعی برای جستجو، مرتب‌سازی، تبدیل، افزودن و حذف دارد.',
        ['contains، indexOf و lastIndexOf برای جستجو هستند.', 'sort و shuffle ترتیب را تغییر می‌دهند.', 'sublist و getRange برش می‌سازند.'],
        String.raw`void main() {
  var nums = [3, 1, 2];
  nums.sort();
  print(nums);
  print(nums.sublist(1));
}`,
        String.raw`[1, 2, 3]
[2, 3]`,
        'متدهای تغییرناپذیر لیست جدید می‌سازند و اصل را تغییر نمی‌دهند.');

    add(269, 'List Sorting', 'مرتب‌سازی لیست با sort و ترتیب سفارشی با تابع compare انجام می‌شود.',
        ['sort بدون آرگومان ترتیب طبیعی را اعمال می‌کند.', 'compare عدد منفی، صفر یا مثبت برمی‌گرداند.', 'sorted در dart:collection یا List.of(...)..sort کپی مرتب می‌سازد.'],
        String.raw`void main() {
  var names = ['Sara', 'Ali', 'Mina'];
  names.sort((a, b) => a.compareTo(b));
  print(names);
}`,
        String.raw`[Ali, Mina, Sara]`,
        'برای حفظ ترتیب اصلی، ابتدا لیست را کپی کنید.');

    add(270, 'List Searching', 'جستجو در لیست با contains، indexOf، lastIndexOf و firstWhere انجام می‌شود.',
        ['indexOf اولین اندیس یا -1 برمی‌گرداند.', 'lastIndexOf آخرین اندیس را برمی‌گرداند.', 'firstWhere شرط را جستجو می‌کند.'],
        String.raw`void main() {
  var nums = [5, 2, 5, 8];
  print(nums.indexOf(5));
  print(nums.lastIndexOf(5));
  print(nums.firstWhere((n) => n > 6));
}`,
        String.raw`0
2
8`,
        'برای جستجوی ناموفق در firstWhere مقدار orElse تعیین کنید.');

    add(271, 'List Filtering', 'فیلتر لیست با where یا whereType انجام می‌شود و Iterable تنبل برمی‌گردد.',
        ['where شرط دلخواه می‌گیرد.', 'whereType عناصر یک نوع خاص را انتخاب می‌کند.', 'نتیجه را با toList مصرف کنید.'],
        String.raw`void main() {
  var mixed = [1, 'a', 2, 'b'];
  var strings = mixed.whereType<String>().toList();
  print(strings);
}`,
        String.raw`[a, b]`,
        'فیلتر تغییرناپذیر است و لیست اصلی را حذف نمی‌کند.');

    add(272, 'List Mapping', 'map هر عنصر لیست را با یک تابع تبدیل می‌کند و لیست جدیدی از نتایج می‌سازد.',
        ['نوع خروجی می‌تواند متفاوت از نوع ورودی باشد.', 'نتیجه تنبل است.', 'با toList یا toSet جمع‌آوری کنید.'],
        String.raw`void main() {
  var nums = [1, 2, 3];
  var labels = nums.map((n) => 'item-$n').toList();
  print(labels);
}`,
        String.raw`[item-1, item-2, item-3]`,
        'اگر تابع تبدیل سنگین است و نتیجه را چند بار لازم دارید، یک بار به لیست تبدیل کنید.');

    add(273, 'List Transformation', 'تبدیل لیست شامل map، where، expand، reversed و toList است.',
        ['reversed یک Iterable معکوس برمی‌گرداند.', 'expand لیست‌های تودرتو را پهن می‌کند.', 'toSet تکراری‌ها را حذف می‌کند.'],
        String.raw`void main() {
  var nums = [1, 2, 3];
  print(nums.reversed.toList());
  print(nums.expand((n) => [n, n]).toList());
}`,
        String.raw`[3, 2, 1]
[1, 1, 2, 2, 3, 3]`,
        'متدهای بازگشتی Iterable را می‌دهند؛ برای ذخیره toList لازم است.');

    add(274, 'List Properties', 'ویژگی‌های لیست شامل length، first، last، isEmpty، isNotEmpty و single است.',
        ['first و last مقدار عنصر را برمی‌گردانند.', 'single فقط وقتی یک عنصر وجود دارد کار می‌کند.', 'isEmpty و isNotEmpty بررسی سریع هستند.'],
        String.raw`void main() {
  var list = [5];
  print(list.first);
  print(list.single);
  print(list.isNotEmpty);
}`,
        String.raw`5
5
true`,
        'روی لیست خالی first خطا می‌دهد؛ isEmpty را بررسی کنید.');

    add(275, 'Fixed-Length Lists', 'لیست با طول ثابت اندازهٔ خود را تغییر نمی‌دهد اما عناصر آن قابل جایگزینی هستند.',
        ['با List.filled(length, value) یا List(length) ساخته می‌شود.', 'add و remove روی آن مجاز نیست.', 'انتساب به اندیس موجود مجاز است.'],
        String.raw`void main() {
  var fixed = List<int>.filled(3, 0);
  fixed[1] = 5;
  print(fixed);
}`,
        String.raw`[0, 5, 0]`,
        'برای لیست ثابت‌تر از List.unmodifiable استفاده کنید.');

    add(276, 'Growable Lists', 'لیست رشدپذیر می‌تواند طول خود را تغییر دهد و متدهای add و remove روی آن کار می‌کنند.',
        ['لیست‌های ساخته‌شده با [] رشدپذیر هستند.', 'List.of و List.from رشدپذیر می‌سازند.', 'ظرفیت به‌طور خودکار مدیریت می‌شود.'],
        String.raw`void main() {
  var list = <int>[];
  list.add(1);
  list.addAll([2, 3]);
  list.removeAt(0);
  print(list);
}`,
        String.raw`[2, 3]`,
        'رشدپذیر بودن عملکرد insert در ابتدای لیست را کند می‌کند.');

    add(277, 'Constant Lists', 'لیست const در زمان کامپایل ثابت است و نه قابل تغییر و نه قابل رشد است.',
        ['با const [...] ساخته می‌شود.', 'تغییر عناصر در زمان اجرا خطا می‌دهد.', 'برای ثابت‌های پیکربندی مناسب است.'],
        String.raw`void main() {
  const days = ['شنبه', 'یکشنبه'];
  print(days.length);
  print(days[0]);
}`,
        String.raw`2
شنبه`,
        'اعضای لیست const نیز باید ثابت زمان کامپایل باشند.');

    add(278, 'Dart Sets', 'مجموعه یا Set مجموعه‌ای از عناصر یکتاست و تکراری‌ها را نمی‌پذیرد.',
        ['ترتیب پیمایش معمولاً ترتیب درج است.', 'عملیات ریاضی مجموعه‌ها را پشتیبانی می‌کند.', 'برای بررسی عضویت سریع مناسب است.'],
        String.raw`void main() {
  var tags = {'dart', 'flutter', 'dart'};
  print(tags);
  print(tags.length);
}`,
        String.raw`{dart, flutter}
2`,
        'اگر ترتیب اهمیت ندارد و یکتایی مهم است Set را انتخاب کنید.');

    add(279, 'Set Declaration', 'اعلان مجموعه با Set<T>، literal {} یا Set.of انجام می‌شود.',
        ['{} خالی به‌طور پیش‌فرض Map است؛ برای Set خالی از <T>{} استفاده کنید.', 'نوع عناصر را مشخص کنید.', 'می‌توانید Set را final تعریف کنید.'],
        String.raw`void main() {
  Set<String> names = {'Ali', 'Sara'};
  var empty = <int>{};
  print(names);
  print(empty.isEmpty);
}`,
        String.raw`{Ali, Sara}
true`,
        'دقت کنید {} خالی یک Map خالی است نه Set خالی.');

    add(280, 'Set Creation', 'مجموعه‌ها با literal، Set.from، Set.of و Set.unmodifiable ساخته می‌شوند.',
        ['literal ساده‌ترین راه است.', 'Set.from از Iterable مجموعه می‌سازد.', 'Set.of کپی جدید می‌سازد.'],
        String.raw`void main() {
  var set = Set.from([1, 2, 2, 3]);
  print(set);
  print(set.contains(2));
}`,
        String.raw`{1, 2, 3}
true`,
        'برای ساخت مجموعهٔ ثابت از Set.unmodifiable استفاده کنید.');

    add(281, 'Set Constructors', 'سازنده‌های Set شامل Set()، Set.from، Set.of، Set.identity و Set.unmodifiable هستند.',
        ['Set() مجموعهٔ تهی می‌سازد.', 'Set.identity برابری هویت را مبنا می‌گیرد.', 'Set.unmodifiable تغییر را ممنوع می‌کند.'],
        String.raw`void main() {
  Set<int> empty = Set();
  var fromList = Set<int>.from([1, 2]);
  empty.add(5);
  print('$empty $fromList');
}`,
        String.raw`{5} {1, 2}`,
        'نوع ژنریک را در سازنده‌ها مشخص کنید.');

    add(282, 'Access Set Items', 'دسترسی به عناصر Set با اندیس ممکن نیست و باید از contains، first یا elementAt استفاده کرد.',
        ['contains عضویت را بررسی می‌کند.', 'first و last قابل استفاده‌اند.', 'elementAt روی Iterable کار می‌کند اما O(n) است.'],
        String.raw`void main() {
  var nums = {10, 20, 30};
  print(nums.contains(20));
  print(nums.first);
  print(nums.elementAt(1));
}`,
        String.raw`true
10
20`,
        'اگر به دسترسی اندیسی زیاد نیاز دارید List مناسب‌تر است.');

    add(283, 'Add Set Items', 'افزودن به مجموعه با add و addAll انجام می‌شود و مقادیر تکراری نادیده گرفته می‌شوند.',
        ['add یک عنصر اضافه می‌کند.', 'addAll چند عنصر اضافه می‌کند.', 'افزودن تکراری تأثیری ندارد.'],
        String.raw`void main() {
  var set = <int>{1, 2};
  set.add(3);
  set.add(2);
  set.addAll([4, 1]);
  print(set);
}`,
        String.raw`{1, 2, 3, 4}`,
        'برای بازخورد افزودن، addAll نتیجهٔ تغییر را برنمی‌گرداند.');

    add(284, 'Remove Set Items', 'حذف از مجموعه با remove، removeAll و clear انجام می‌شود.',
        ['remove یک مقدار را حذف می‌کند و bool برمی‌گرداند.', 'removeAll چند مقدار را حذف می‌کند.', 'clear همه را پاک می‌کند.'],
        String.raw`void main() {
  var set = {1, 2, 3, 4};
  print(set.remove(2));
  set.removeAll([3, 4]);
  print(set);
  set.clear();
  print(set.isEmpty);
}`,
        String.raw`true
{1}
true`,
        'removeAll فقط عناصر موجود را حذف می‌کند و خطا نمی‌دهد.');

    add(285, 'Loop Sets', 'پیمایش مجموعه با for-in یا forEach انجام می‌شود و ترتیب آن قابل اتکا در همهٔ پیاده‌سازی‌ها نیست.',
        ['for-in ساده‌ترین راه است.', 'در LinkedHashSet ترتیب درج حفظ می‌شود.', 'هنگام پیمایش عنصر را تغییر ندهید.'],
        String.raw`void main() {
  var fruits = {'سیب', 'موز'};
  for (var fruit in fruits) {
    print(fruit);
  }
}`,
        String.raw`سیب
موز`,
        'اگر ترتیب مهم است از List استفاده کنید یا LinkedHashSet را صریح بسازید.');

    add(286, 'Set Methods', 'متدهای مجموعه شامل union، intersection، difference، containsAll و lookup هستند.',
        ['union اجتماع دو مجموعه را می‌دهد.', 'intersection اشتراک را برمی‌گرداند.', 'difference تفاضل را محاسبه می‌کند.'],
        String.raw`void main() {
  var a = {1, 2, 3};
  var b = {2, 3, 4};
  print(a.intersection(b));
  print(a.containsAll([1, 2]));
}`,
        String.raw`{2, 3}
true`,
        'متدهای مجموعه‌ای نتیجهٔ جدید برمی‌گردانند و مجموعه‌ها را تغییر نمی‌دهند.');
})();
