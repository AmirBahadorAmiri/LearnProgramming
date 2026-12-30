(function () {
    const add = dartGroup('Dart Functions');

    add(311, 'Dart Functions', 'تابع بلوکی از کد با نام است که کار مشخصی را انجام می‌دهد و می‌تواند ورودی بگیرد و خروجی بدهد.',
        ['توابع کد را ماژولار و قابل استفادهٔ مجدد می‌کنند.', 'دارت از پارامترهای نام‌دار و اختیاری پشتیبانی می‌کند.', 'تابع‌ها اشیای درجه‌یک هستند.'],
        String.raw`int add(int a, int b) {
  return a + b;
}

void main() {
  print(add(3, 4));
}`,
        String.raw`7`,
        'هر تابع را روی یک مسئلهٔ واحد متمرکز کنید.');

    add(312, 'Function Declaration', 'اعلان تابع شامل نوع بازگشتی، نام، فهرست پارامترها و بدنه است.',
        ['نوع بازگشتی قبل از نام می‌آید.', 'پارامترها داخل پرانتز تعریف می‌شوند.', 'بدنه با آکولاد مشخص می‌شود.'],
        String.raw`String greet(String name) {
  return 'Hello $name';
}

void main() {
  print(greet('Ali'));
}`,
        String.raw`Hello Ali`,
        'نام تابع را با فعل شروع کنید تا نقش آن روشن باشد.');

    add(313, 'Function Calls', 'فراخوانی تابع با نوشتن نام و آرگومان‌ها در پرانتز انجام می‌شود و مقدار بازگشتی را می‌دهد.',
        ['آرگومان‌ها باید با پارامترها سازگار باشند.', 'تابع می‌تواند چند بار فراخوانی شود.', 'نتیجه را می‌توان ذخیره یا مستقیم استفاده کرد.'],
        String.raw`int square(int x) => x * x;

void main() {
  var result = square(5);
  print(result);
  print(square(3));
}`,
        String.raw`25
9`,
        'آرگومان‌ها در فراخوانی باید از نظر نوع و تعداد درست باشند.');

    add(314, 'Function Parameters', 'پارامترها متغیرهای محلی تابع هستند که مقدارشان هنگام فراخوانی از آرگومان‌ها تعیین می‌شود.',
        ['پارامترها در امضای تابع تعریف می‌شوند.', 'هر پارامتر نوع مشخص دارد.', 'پارامترها می‌توانند اجباری یا اختیاری باشند.'],
        String.raw`void printUser(String name, int age) {
  print('$name ($age)');
}

void main() {
  printUser('Sara', 21);
}`,
        String.raw`Sara (21)`,
        'تعداد پارامترها را کم نگه دارید و در صورت نیاز از شیء پیکربندی استفاده کنید.');

    add(315, 'Function Arguments', 'آرگومان‌ها مقادیر واقعی هستند که هنگام فراخوانی به پارامترهای تابع پاس داده می‌شوند.',
        ['آرگومان موقعیتی بر اساس ترتیب تطبیق می‌یابد.', 'آرگومان نام‌دار با نام پارامتر داده می‌شود.', 'می‌توان آرگومان‌ها را با متغیر یا عبارت داد.'],
        String.raw`int multiply(int a, int b) => a * b;

void main() {
  int x = 4;
  print(multiply(x, 3));
}`,
        String.raw`12`,
        'در کار با توابع نام‌دار، آرگومان‌ها را با نام مشخص کنید تا خوانایی بیشتر شود.');

    add(316, 'Required Parameters', 'پارامترهای اجباری باید در هر فراخوانی مقدار داشته باشند و به‌طور پیش‌فرض positional هستند.',
        ['نبود آرگومان اجباری خطای کامپایل است.', 'می‌توان آن‌ها را با required نام‌دار کرد.', 'ترتیب پارامترهای positional مهم است.'],
        String.raw`void send(String to, String message) {
  print('To $to: $message');
}

void main() {
  send('Ali', 'سلام');
}`,
        String.raw`To Ali: سلام`,
        'پارامترهای ضروری را قبل از پارامترهای اختیاری قرار دهید.');

    add(317, 'Optional Parameters', 'پارامترهای اختیاری می‌توانند حذف شوند و به دو شکل positional با [] یا named با {} تعریف می‌شوند.',
        ['پارامترهای اختیاری می‌توانند مقدار پیش‌فرض داشته باشند.', 'در پارامترهای named می‌توان required گذاشت.', 'نوع nullable برای پارامتر بدون پیش‌فرض لازم است.'],
        String.raw`String greet(String name, [String title = 'دوست']) {
  return '$title $name';
}

void main() {
  print(greet('Ali'));
  print(greet('Sara', 'دکتر'));
}`,
        String.raw`دوست Ali
دکتر Sara`,
        'برای توابع با گزینه‌های زیاد از پارامترهای نام‌دار استفاده کنید.');

    add(318, 'Positional Parameters', 'پارامترهای موقعیتی بر اساس ترتیب تعریف تطبیق می‌یابند و بدون نام نوشته می‌شوند.',
        ['همهٔ پارامترهای اجباری positional هستند.', 'پارامترهای اختیاری positional در [] قرار می‌گیرند.', 'ترتیب را در فراخوانی‌ها دقیقاً رعایت کنید.'],
        String.raw`String fullName(String first, String last) {
  return '$first $last';
}

void main() {
  print(fullName('Ali', 'Rezaei'));
}`,
        String.raw`Ali Rezaei`,
        'اگر دو پارامتر هم‌نوع دارید، parameter named می‌تواند از اشتباه جلوگیری کند.');

    add(319, 'Optional Positional Parameters', 'پارامترهای موقعیتی اختیاری داخل [] تعریف می‌شوند و باید بعد از پارامترهای اجباری بیایند.',
        ['می‌توان برای آن‌ها مقدار پیش‌فرض تعیین کرد.', 'در فراخوانی می‌توان حذفشان کرد.', 'اگر پیش‌فرض نداشته باشند nullable هستند.'],
        String.raw`String joinParts(String a, String b, [String sep = '-']) {
  return a + sep + b;
}

void main() {
  print(joinParts('x', 'y'));
  print(joinParts('x', 'y', '/'));
}`,
        String.raw`x-y
x/y`,
        'پارامترهای positional اختیاری زیاد خوانایی را کم می‌کنند؛ named بهتر است.');

    add(320, 'Named Parameters', 'پارامترهای نام‌دار داخل {} تعریف می‌شوند و در فراخوانی بر اساس نام داده می‌شوند و ترتیبشان مهم نیست.',
        ['نحو: {String name, int? age}', 'به‌طور پیش‌فرض اختیاری‌اند.', 'برای اجباری کردن از required استفاده کنید.'],
        String.raw`void show({String name = 'ناشناس', int age = 0}) {
  print('$name $age');
}

void main() {
  show(name: 'Ali', age: 20);
  show();
}`,
        String.raw`Ali 20
ناشناس 0`,
        'برای توابع دارای چند پارامتر هم‌نوع، پارامتر نام‌دار خواناتر است.');

    add(321, 'Optional Named Parameters', 'پارامترهای نام‌دار به‌طور پیش‌فرض اختیاری‌اند و اگر مقدار نگیرند از پیش‌فرض یا null استفاده می‌شود.',
        ['می‌توان در فراخوانی بعضی را حذف کرد.', 'نحوهٔ تعریف: {String? title}', 'نوع nullable یا مقدار پیش‌فرض را مشخص کنید.'],
        String.raw`String format(String text, {String prefix = '> '}) {
  return prefix + text;
}

void main() {
  print(format('سلام'));
  print(format('سلام', prefix: '* '));
}`,
        String.raw`> سلام
* سلام`,
        'مقدار پیش‌فرض باید const باشد یا در زمان کامپایل معلوم.');

    add(322, 'Required Named Parameters', 'پارامتر نام‌دار با required باید در فراخوانی حتماً مقدار بگیرد.',
        ['نحو: {required String name}', 'ترتیب آرگومان‌ها مهم نیست.', 'برای APIهای با گزینه‌های زیاد مناسب است.'],
        String.raw`void createUser({required String name, required int age}) {
  print('$name ($age)');
}

void main() {
  createUser(name: 'Sara', age: 22);
}`,
        String.raw`Sara (22)`,
        'required خوانایی فراخوانی را بالا می‌برد و خطای فراموشی را جلوی آن می‌گیرد.');

    add(323, 'Default Parameter Values', 'پارامترهای اختیاری می‌توانند مقدار پیش‌فرض ثابت داشته باشند که هنگام حذف آرگومان به کار می‌رود.',
        ['مقدار پیش‌فرض باید const یا عبارت ثابت باشد.', 'برای positional داخل [] و برای named داخل {} می‌آید.', 'پیش‌فرض فقط روی پارامترهای اختیاری مجاز است.'],
        String.raw`int countDown({int from = 3, int step = 1}) {
  return from - step;
}

void main() {
  print(countDown());
  print(countDown(from: 10, step: 2));
}`,
        String.raw`2
8`,
        'پیش‌فرض‌های معنادار انتخاب کنید تا رفتار تابع واضح باشد.');

    add(324, 'Return Types', 'نوع بازگشتی نوع مقداری را مشخص می‌کند که تابع پس از اجرا برمی‌گرداند.',
        ['typeof قبل از نام تابع می‌آید.', 'نوع باید با return سازگار باشد.', 'void نشان می‌دهد خروجی وجود ندارد.'],
        String.raw`double average(int a, int b) {
  return (a + b) / 2;
}

void main() {
  print(average(10, 20));
}`,
        String.raw`15.0`,
        'نوع بازگشتی را تا حد امکان دقیق بنویسید.');

    add(325, 'Return Values', 'دستور return مقدار نتیجه را به فراخوانی‌کننده برمی‌گرداند و اجرای تابع را پایان می‌دهد.',
        ['هر تابع فقط یک بار return می‌کند.', 'کد بعد از return اجرا نمی‌شود.', 'در توابع void می‌توان return خالی داشت.'],
        String.raw`String check(int n) {
  if (n < 0) return 'منفی';
  return 'نامنفی';
}

void main() {
  print(check(-2));
  print(check(3));
}`,
        String.raw`منفی
نامنفی`,
        'return زودهنگام تودرتویی را کم می‌کند.');

    add(326, 'Void Functions', 'تابع void مقداری برنمی‌گرداند و برای انجام عمل‌هایی مانند چاپ یا تغییر وضعیت استفاده می‌شود.',
        ['نوع بازگشتی آن void است.', 'return با مقدار در آن مجاز نیست.', 'در callbackها رایج است.'],
        String.raw`void sayHello() {
  print('سلام');
}

void main() {
  sayHello();
}`,
        String.raw`سلام`,
        'برای تابعی که همیشه خطا می‌دهد Never دقیق‌تر است.');

    add(327, 'Arrow Functions', 'تابع پیکانی یا arrow function برای بدنه‌های تک‌عبارتی نحو کوتاه => دارد.',
        ['معادل return یک عبارت است.', 'برای توابع کوتاه و callbackها مناسب است.', 'برای بدنه‌های چندخطی از آکولاد استفاده کنید.'],
        String.raw`int add(int a, int b) => a + b;

void main() {
  print(add(2, 5));
}`,
        String.raw`7`,
        'arrow function نوع بازگشتی را از عبارت استنتاج می‌کند.');

    add(328, 'Anonymous Functions', 'تابع بی‌نام تابعی است که نام ندارد و می‌تواند به متغیر، پارامتر یا مجموعه داده شود.',
        ['نحو: (int x) { return x * 2; }', 'نوع آن از context استنتاج می‌شود.', 'در callbackها بسیار رایج است.'],
        String.raw`void main() {
  var doubleValue = (int x) {
    return x * 2;
  };
  print(doubleValue(6));
}`,
        String.raw`12`,
        'برای عملیات کوتاه می‌توان از lambda یا arrow درون anonymous استفاده کرد.');

    add(329, 'Lambda Expressions', 'عبارت لامبدا تابع بی‌نام کوتاه به شکل (x) => عبارت است.',
        ['در Dart لامبدا همان arrow function بی‌نام است.', 'معمولاً در map، where و forEach به کار می‌رود.', 'نوع پارامترها اغلب استنتاج می‌شود.'],
        String.raw`void main() {
  var nums = [1, 2, 3];
  var doubled = nums.map((n) => n * 2).toList();
  print(doubled);
}`,
        String.raw`[2, 4, 6]`,
        'پرانتز خالی برای لامبدای بدون پارامتر لازم است: () => ...');

    add(330, 'Higher-Order Functions', 'تابع مرتبه‌بالا تابعی است که تابع دیگری را به‌عنوان پارامتر می‌گیرد یا تابع برمی‌گرداند.',
        ['map، where و forEach نمونه‌های آماده هستند.', 'این الگو کد را انعطاف‌پذیر می‌کند.', 'نوع تابع را می‌توان با typedef یا Function نوشت.'],
        String.raw`int apply(int value, int Function(int) operation) {
  return operation(value);
}

void main() {
  print(apply(5, (x) => x * x));
}`,
        String.raw`25`,
        'برای توابع مرتبه‌بالا نام‌های واضح و نوع صریح به کار ببرید.');
})();
