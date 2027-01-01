(function () {
    const add = phpGroup("53. PHP Architecture and Design Patterns");

    add(1316,
        "Software Architecture Fundamentals",
        "این درس به موضوع «Software Architecture Fundamentals» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Software Architecture Fundamentals: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Software Architecture Fundamentals: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1316: Software Architecture Fundamentals\n$layers = ['Presentation', 'Application', 'Domain', 'Infrastructure'];\necho implode(' -> ', $layers);",
        "خروجی نمونه:\nPresentation -> Application -> Domain -> Infrastructure\nنکته: نمونهٔ درس «Software Architecture Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1317,
        "Procedural Architecture",
        "این درس به موضوع «Procedural Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Procedural Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Procedural Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1317: Procedural Architecture\nfunction total(array $prices): float { return array_sum($prices); }\necho total([10, 20]);",
        "خروجی نمونه:\n30\nنکته: نمونهٔ درس «Procedural Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1318,
        "Object-Oriented Architecture",
        "این درس به موضوع «Object-Oriented Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Object-Oriented Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Object-Oriented Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1318: Object-Oriented Architecture\nclass Order {\n    public function __construct(private array $items) {}\n    public function total(): float { return array_sum($this->items); }\n}\necho (new Order([10, 20]))->total();",
        "خروجی نمونه:\n30\nنکته: نمونهٔ درس «Object-Oriented Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1319,
        "Layered Architecture",
        "این درس به موضوع «Layered Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Layered Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Layered Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1319: Layered Architecture\nclass Controller { public function __construct(private Service $service) {} public function show(): string { return $this->service->data(); } }\nclass Service { public function data(): string { return 'data from service'; } }\necho (new Controller(new Service()))->show();",
        "خروجی نمونه:\ndata from service\nنکته: نمونهٔ درس «Layered Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1320,
        "MVC Architecture",
        "این درس به موضوع «MVC Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["MVC Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "MVC Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1320: MVC Architecture\n$model = ['title' => 'PHP MVC'];\n$view = fn($data) => '<h1>' . $data['title'] . '</h1>';\n$controller = fn($model, $view) => $view($model);\necho $controller($model, $view);",
        "خروجی نمونه:\n<h1>PHP MVC</h1>\nنکته: نمونهٔ درس «MVC Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1321,
        "Model-View-Controller",
        "این درس به موضوع «Model-View-Controller» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Model-View-Controller: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Model-View-Controller: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1321: Model-View-Controller\n$model = ['title' => 'PHP MVC'];\n$view = fn($data) => '<h1>' . $data['title'] . '</h1>';\n$controller = fn($model, $view) => $view($model);\necho $controller($model, $view);",
        "خروجی نمونه:\n<h1>PHP MVC</h1>\nنکته: نمونهٔ درس «Model-View-Controller» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1322,
        "Model Layer",
        "این درس به موضوع «Model Layer» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Model Layer: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Model Layer: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1322: Model Layer\nclass UserModel {\n    public function find(int $id): array { return ['id' => $id, 'name' => 'Sara']; }\n}\necho (new UserModel())->find(1)['name'];",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Model Layer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1323,
        "View Layer",
        "این درس به موضوع «View Layer» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["View Layer: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "View Layer: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1323: View Layer\n$name = 'Sara';\necho '<p>Hello ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . '</p>';",
        "خروجی نمونه:\n<p>Hello Sara</p>\nنکته: نمونهٔ درس «View Layer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1324,
        "Controller Layer",
        "این درس به موضوع «Controller Layer» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Controller Layer: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Controller Layer: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1324: Controller Layer\nclass HomeController { public function index(): string { return 'Home page response'; } }\necho (new HomeController())->index();",
        "خروجی نمونه:\nHome page response\nنکته: نمونهٔ درس «Controller Layer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1325,
        "Service Layer",
        "این درس به موضوع «Service Layer» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Service Layer: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Service Layer: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1325: Service Layer\nclass PriceService { public function withTax(float $price): float { return $price * 1.1; } }\necho (new PriceService())->withTax(100);",
        "خروجی نمونه:\n110\nنکته: نمونهٔ درس «Service Layer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1326,
        "Repository Pattern",
        "این درس به موضوع «Repository Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Repository Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Repository Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1326: Repository Pattern\ninterface UserRepository { public function find(int $id): array; }\nclass MemoryUserRepository implements UserRepository {\n    public function find(int $id): array { return ['id' => $id, 'name' => 'Sara']; }\n}\n$repo = new MemoryUserRepository();\necho $repo->find(1)['name'];",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Repository Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1327,
        "Unit of Work Pattern",
        "این درس به موضوع «Unit of Work Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Unit of Work Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Unit of Work Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1327: Unit of Work Pattern\nclass UnitOfWork {\n    private array $pending = [];\n    public function register(string $entity): void { $this->pending[] = $entity; }\n    public function commit(): string { return 'committed: ' . implode(', ', $this->pending); }\n}\n$uow = new UnitOfWork();\n$uow->register('user');\n$uow->register('profile');\necho $uow->commit();",
        "خروجی نمونه:\ncommitted: user, profile\nنکته: نمونهٔ درس «Unit of Work Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1328,
        "Data Transfer Objects",
        "این درس به موضوع «Data Transfer Objects» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Data Transfer Objects: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Data Transfer Objects: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1328: Data Transfer Objects\nreadonly class UserDto {\n    public function __construct(public string $name, public int $age) {}\n}\n$dto = new UserDto('Sara', 25);\necho $dto->name . ' / ' . $dto->age;",
        "خروجی نمونه:\nSara / 25\nنکته: نمونهٔ درس «Data Transfer Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1329,
        "Dependency Injection",
        "این درس به موضوع «Dependency Injection» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Dependency Injection: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Dependency Injection: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1329: Dependency Injection\ninterface Mailer { public function send(): string; }\nclass SmtpMailer implements Mailer { public function send(): string { return 'sent via SMTP'; } }\nclass UserService {\n    public function __construct(private Mailer $mailer) {}\n    public function notify(): string { return $this->mailer->send(); }\n}\necho (new UserService(new SmtpMailer()))->notify();",
        "خروجی نمونه:\nsent via SMTP\nنکته: نمونهٔ درس «Dependency Injection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1330,
        "Service Containers",
        "این درس به موضوع «Service Containers» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Service Containers: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Service Containers: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1330: Service Containers\n$container = [];\n$container['mailer'] = fn() => 'Mailer service';\necho ($container['mailer'])();",
        "خروجی نمونه:\nMailer service\nنکته: نمونهٔ درس «Service Containers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1331,
        "Factory Pattern",
        "این درس به موضوع «Factory Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Factory Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Factory Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1331: Factory Pattern\nclass Logger { public static function create(string $type): string { return 'logger:' . $type; } }\necho Logger::create('file');",
        "خروجی نمونه:\nlogger:file\nنکته: نمونهٔ درس «Factory Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1332,
        "Singleton Pattern",
        "این درس به موضوع «Singleton Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Singleton Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Singleton Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1332: Singleton Pattern\nclass Config {\n    private static ?Config $instance = null;\n    public static function getInstance(): Config { return self::$instance ??= new self(); }\n}\nvar_dump(Config::getInstance() === Config::getInstance());",
        "خروجی نمونه:\nbool(true)\nنکته: نمونهٔ درس «Singleton Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1333,
        "Adapter Pattern",
        "این درس به موضوع «Adapter Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Adapter Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Adapter Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1333: Adapter Pattern\ninterface PaymentGateway { public function pay(int $amount): string; }\nclass OldPayment { public function makePayment(int $amount): string { return 'paid ' . $amount; } }\nclass PaymentAdapter implements PaymentGateway {\n    public function __construct(private OldPayment $old) {}\n    public function pay(int $amount): string { return $this->old->makePayment($amount); }\n}\necho (new PaymentAdapter(new OldPayment()))->pay(500);",
        "خروجی نمونه:\npaid 500\nنکته: نمونهٔ درس «Adapter Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1334,
        "Strategy Pattern",
        "این درس به موضوع «Strategy Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Strategy Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Strategy Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1334: Strategy Pattern\ninterface Shipping { public function cost(): int; }\nclass Express implements Shipping { public function cost(): int { return 20; } }\nclass Standard implements Shipping { public function cost(): int { return 5; } }\n$shipping = new Express();\necho $shipping->cost();",
        "خروجی نمونه:\n20\nنکته: نمونهٔ درس «Strategy Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1335,
        "Observer Pattern",
        "این درس به موضوع «Observer Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Observer Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Observer Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1335: Observer Pattern\nclass Subject {\n    private array $observers = [];\n    public function attach(callable $observer): void { $this->observers[] = $observer; }\n    public function notify(string $event): void { foreach ($this->observers as $o) { $o($event); } }\n}\n$s = new Subject();\n$s->attach(fn($e) => print(\"Observer got: $e\"));\n$s->notify('order.created');",
        "خروجی نمونه:\nObserver got: order.created\nنکته: نمونهٔ درس «Observer Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1336,
        "Decorator Pattern",
        "این درس به موضوع «Decorator Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Decorator Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Decorator Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1336: Decorator Pattern\ninterface Coffee { public function cost(): int; }\nclass BasicCoffee implements Coffee { public function cost(): int { return 5; } }\nclass MilkDecorator implements Coffee {\n    public function __construct(private Coffee $coffee) {}\n    public function cost(): int { return $this->coffee->cost() + 2; }\n}\necho (new MilkDecorator(new BasicCoffee()))->cost();",
        "خروجی نمونه:\n7\nنکته: نمونهٔ درس «Decorator Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1337,
        "Command Pattern",
        "این درس به موضوع «Command Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Command Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Command Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1337: Command Pattern\n$commands = ['create-user' => fn() => 'User created', 'send-mail' => fn() => 'Mail sent'];\necho ($commands['send-mail'])();",
        "خروجی نمونه:\nMail sent\nنکته: نمونهٔ درس «Command Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1338,
        "Builder Pattern",
        "این درس به موضوع «Builder Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Builder Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Builder Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1338: Builder Pattern\nclass QueryBuilder {\n    private array $parts = [];\n    public function table(string $t): static { $this->parts['table'] = $t; return $this; }\n    public function limit(int $n): static { $this->parts['limit'] = $n; return $this; }\n    public function build(): string { return 'SELECT * FROM ' . $this->parts['table'] . ' LIMIT ' . $this->parts['limit']; }\n}\necho (new QueryBuilder())->table('users')->limit(10)->build();",
        "خروجی نمونه:\nSELECT * FROM users LIMIT 10\nنکته: نمونهٔ درس «Builder Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1339,
        "Middleware Pattern",
        "این درس به موضوع «Middleware Pattern» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Middleware Pattern: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Middleware Pattern: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1339: Middleware Pattern\n$middleware = [\n    fn($next) => fn() => '[auth] ' . $next(),\n    fn($next) => fn() => '[csrf] ' . $next(),\n];\n$handler = fn() => 'response';\nforeach (array_reverse($middleware) as $m) { $handler = $m($handler); }\necho $handler();",
        "خروجی نمونه:\n[auth] [csrf] response\nنکته: نمونهٔ درس «Middleware Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1340,
        "Event-Driven Architecture",
        "این درس به موضوع «Event-Driven Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Event-Driven Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Event-Driven Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1340: Event-Driven Architecture\n$listeners = ['user.created' => [fn($u) => 'welcome ' . $u]];\n$user = 'Sara';\nforeach ($listeners['user.created'] as $listener) { echo $listener($user); }",
        "خروجی نمونه:\nwelcome Sara\nنکته: نمونهٔ درس «Event-Driven Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1341,
        "Domain-Driven Design",
        "این درس به موضوع «Domain-Driven Design» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Domain-Driven Design: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Domain-Driven Design: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1341: Domain-Driven Design\nclass Money {\n    public function __construct(private int $amount, private string $currency) {}\n    public function format(): string { return $this->amount . ' ' . $this->currency; }\n}\necho (new Money(500, 'IRR'))->format();",
        "خروجی نمونه:\n500 IRR\nنکته: نمونهٔ درس «Domain-Driven Design» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1342,
        "Hexagonal Architecture",
        "این درس به موضوع «Hexagonal Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Hexagonal Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Hexagonal Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1342: Hexagonal Architecture\ninterface OutputPort { public function write(string $data): void; }\nclass Core { public function __construct(private OutputPort $out) {} public function run(): void { $this->out->write('core result'); } }\nclass ConsoleAdapter implements OutputPort { public function write(string $data): void { echo $data; } }\n(new Core(new ConsoleAdapter()))->run();",
        "خروجی نمونه:\ncore result\nنکته: نمونهٔ درس «Hexagonal Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1343,
        "Clean Architecture",
        "این درس به موضوع «Clean Architecture» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Clean Architecture: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Clean Architecture: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1343: Clean Architecture\n$useCases = ['register' => 'RegisterUser', 'login' => 'LoginUser'];\necho $useCases['login'];",
        "خروجی نمونه:\nLoginUser\nنکته: نمونهٔ درس «Clean Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1344,
        "Modular Monolith",
        "این درس به موضوع «Modular Monolith» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Modular Monolith: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Modular Monolith: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1344: Modular Monolith\n$modules = ['User', 'Order', 'Payment', 'Report'];\necho implode(', ', $modules);",
        "خروجی نمونه:\nUser, Order, Payment, Report\nنکته: نمونهٔ درس «Modular Monolith» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

    add(1345,
        "Microservices Concepts",
        "این درس به موضوع «Microservices Concepts» در بخش معماری و الگوهای طراحی می‌پردازد. مبانی معماری و معماری رویه‌ای و شیءگرا و لایه‌ای، MVC و لایه‌های Model و View و Controller و Service، Repository و Unit of Work و DTO، DI و service container، الگوهای Factory و Singleton و Adapter و Strategy و Observer و Decorator و Command و Builder و Middleware، رویدادمحوری، DDD، Hexagonal، Clean Architecture، Modular Monolith و Microservices را یاد می‌گیرید.",
        ["Microservices Concepts: مرز مسئولیت‌ها و جهت وابستگی‌ها را قبل از انتخاب الگو مشخص کنید.", "Microservices Concepts: الگو را فقط وقتی به کار ببرید که مسئله را ساده‌تر یا قابل تست‌تر کند و از over-engineering پرهیز نمایید.", "تمرین کاربردی: یک قابلیت کوچک را با لایه‌های Controller و Service و Repository و تزریق وابستگی پیاده‌سازی کنید."],
        "<?php\n// PHP lesson 1345: Microservices Concepts\n$services = ['users' => 'http://users:8080', 'orders' => 'http://orders:8080'];\necho 'Services registered: ' . implode(', ', array_keys($services));",
        "خروجی نمونه:\nServices registered: users, orders\nنکته: نمونهٔ درس «Microservices Concepts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "معماری را با اندازهٔ پروژه متناسب کنید؛ مرزهای روشن و تست‌پذیری از نام‌های پیچیده مهم‌ترند.",
        "php");

})();
