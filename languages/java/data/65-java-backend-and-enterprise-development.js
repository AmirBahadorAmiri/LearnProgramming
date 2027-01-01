(function () {
    const add = javaGroup("65. Java Backend and Enterprise Development");

    add(2131,
        "Enterprise Java",
        "در این درس «Enterprise Java» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Enterprise Java: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Enterprise Java: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2131: Enterprise Java",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2132,
        "Jakarta EE",
        "در این درس «Jakarta EE» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jakarta EE: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jakarta EE: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2132: Jakarta EE",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2133,
        "Enterprise Application Architecture",
        "در این درس «Enterprise Application Architecture» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Enterprise Application Architecture: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Enterprise Application Architecture: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2133: Enterprise Application Architecture",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2134,
        "Dependency Injection",
        "در این درس «Dependency Injection» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Dependency Injection: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Dependency Injection: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@ApplicationScoped\npublic class OrderService {\n    @Inject\n    PaymentService payment;\n\n    public void pay() { payment.charge(); }\n}\n# Java lesson 2134: Dependency Injection",
        "خروجی نمونه:\nوابستگی PaymentService تزریق شد.\nتوضیح: تزریق وابستگی با CDI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2135,
        "Inversion of Control",
        "در این درس «Inversion of Control» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Inversion of Control: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Inversion of Control: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@ApplicationScoped\npublic class OrderService {\n    @Inject\n    PaymentService payment;\n\n    public void pay() { payment.charge(); }\n}\n# Java lesson 2135: Inversion of Control",
        "خروجی نمونه:\nوابستگی PaymentService تزریق شد.\nتوضیح: تزریق وابستگی با CDI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2136,
        "CDI",
        "در این درس «CDI» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CDI: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CDI: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@ApplicationScoped\npublic class OrderService {\n    @Inject\n    PaymentService payment;\n\n    public void pay() { payment.charge(); }\n}\n# Java lesson 2136: CDI",
        "خروجی نمونه:\nوابستگی PaymentService تزریق شد.\nتوضیح: تزریق وابستگی با CDI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2137,
        "Contexts and Dependency Injection",
        "در این درس «Contexts and Dependency Injection» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Contexts and Dependency Injection: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Contexts and Dependency Injection: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@ApplicationScoped\npublic class OrderService {\n    @Inject\n    PaymentService payment;\n\n    public void pay() { payment.charge(); }\n}\n# Java lesson 2137: Contexts and Dependency Injection",
        "خروجی نمونه:\nوابستگی PaymentService تزریق شد.\nتوضیح: تزریق وابستگی با CDI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2138,
        "Jakarta Persistence",
        "در این درس «Jakarta Persistence» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jakarta Persistence: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jakarta Persistence: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2138: Jakarta Persistence",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2139,
        "JPA",
        "در این درس «JPA» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JPA: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JPA: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2139: JPA",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2140,
        "Entity Classes",
        "در این درس «Entity Classes» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Entity Classes: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Entity Classes: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2140: Entity Classes",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2141,
        "Entity Mapping",
        "در این درس «Entity Mapping» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Entity Mapping: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Entity Mapping: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2141: Entity Mapping",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2142,
        "Entity Relationships",
        "در این درس «Entity Relationships» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Entity Relationships: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Entity Relationships: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2142: Entity Relationships",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2143,
        "One-to-One Relationships",
        "در این درس «One-to-One Relationships» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["One-to-One Relationships: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "One-to-One Relationships: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2143: One-to-One Relationships",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2144,
        "One-to-Many Relationships",
        "در این درس «One-to-Many Relationships» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["One-to-Many Relationships: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "One-to-Many Relationships: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2144: One-to-Many Relationships",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2145,
        "Many-to-One Relationships",
        "در این درس «Many-to-One Relationships» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Many-to-One Relationships: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Many-to-One Relationships: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2145: Many-to-One Relationships",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2146,
        "Many-to-Many Relationships",
        "در این درس «Many-to-Many Relationships» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Many-to-Many Relationships: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Many-to-Many Relationships: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2146: Many-to-Many Relationships",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2147,
        "EntityManager",
        "در این درس «EntityManager» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["EntityManager: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "EntityManager: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2147: EntityManager",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2148,
        "Persistence Context",
        "در این درس «Persistence Context» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Persistence Context: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Persistence Context: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String name;\n\n    @OneToMany(mappedBy = \"user\")\n    private List<Order> orders;\n}\n# Java lesson 2148: Persistence Context",
        "خروجی نمونه:\nکلاس Entity و رابطه One-to-Many تعریف شد.\nتوضیح: نگاشت Entity و روابط JPA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2149,
        "JPQL",
        "در این درس «JPQL» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JPQL: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JPQL: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Stateless\npublic class UserService {\n    @PersistenceContext\n    EntityManager em;\n\n    public User find(Long id) {\n        return em.find(User.class, id);\n    }\n}\n# Java lesson 2149: JPQL",
        "خروجی نمونه:\nسرویس با EntityManager و تراکنش تعریف شد.\nتوضیح: دسترسی به داده با EntityManager.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2150,
        "Criteria API",
        "در این درس «Criteria API» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Criteria API: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Criteria API: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Stateless\npublic class UserService {\n    @PersistenceContext\n    EntityManager em;\n\n    public User find(Long id) {\n        return em.find(User.class, id);\n    }\n}\n# Java lesson 2150: Criteria API",
        "خروجی نمونه:\nسرویس با EntityManager و تراکنش تعریف شد.\nتوضیح: دسترسی به داده با EntityManager.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2151,
        "Transactions",
        "در این درس «Transactions» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Transactions: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Transactions: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Stateless\npublic class UserService {\n    @PersistenceContext\n    EntityManager em;\n\n    public User find(Long id) {\n        return em.find(User.class, id);\n    }\n}\n# Java lesson 2151: Transactions",
        "خروجی نمونه:\nسرویس با EntityManager و تراکنش تعریف شد.\nتوضیح: دسترسی به داده با EntityManager.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2152,
        "Jakarta Transactions",
        "در این درس «Jakarta Transactions» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jakarta Transactions: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jakarta Transactions: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Stateless\npublic class UserService {\n    @PersistenceContext\n    EntityManager em;\n\n    public User find(Long id) {\n        return em.find(User.class, id);\n    }\n}\n# Java lesson 2152: Jakarta Transactions",
        "خروجی نمونه:\nسرویس با EntityManager و تراکنش تعریف شد.\nتوضیح: دسترسی به داده با EntityManager.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2153,
        "RESTful Web Services",
        "در این درس «RESTful Web Services» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["RESTful Web Services: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "RESTful Web Services: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Path(\"/users\")\npublic class UserResource {\n    @GET\n    @Produces(MediaType.APPLICATION_JSON)\n    public List<User> list() {\n        return List.of(new User(\"Ali\"));\n    }\n\n    @POST\n    @Consumes(MediaType.APPLICATION_JSON)\n    public Response create(User user) {\n        return Response.status(201).entity(user).build();\n    }\n}\n# Java lesson 2153: RESTful Web Services",
        "خروجی نمونه:\nGET /users → 200\nPOST /users → 201\nتوضیح: منبع REST با Jakarta REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2154,
        "Jakarta REST",
        "در این درس «Jakarta REST» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jakarta REST: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jakarta REST: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Path(\"/users\")\npublic class UserResource {\n    @GET\n    @Produces(MediaType.APPLICATION_JSON)\n    public List<User> list() {\n        return List.of(new User(\"Ali\"));\n    }\n\n    @POST\n    @Consumes(MediaType.APPLICATION_JSON)\n    public Response create(User user) {\n        return Response.status(201).entity(user).build();\n    }\n}\n# Java lesson 2154: Jakarta REST",
        "خروجی نمونه:\nGET /users → 200\nPOST /users → 201\nتوضیح: منبع REST با Jakarta REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2155,
        "JAX-RS",
        "در این درس «JAX-RS» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JAX-RS: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JAX-RS: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Path(\"/users\")\npublic class UserResource {\n    @GET\n    @Produces(MediaType.APPLICATION_JSON)\n    public List<User> list() {\n        return List.of(new User(\"Ali\"));\n    }\n\n    @POST\n    @Consumes(MediaType.APPLICATION_JSON)\n    public Response create(User user) {\n        return Response.status(201).entity(user).build();\n    }\n}\n# Java lesson 2155: JAX-RS",
        "خروجی نمونه:\nGET /users → 200\nPOST /users → 201\nتوضیح: منبع REST با Jakarta REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2156,
        "REST Resources",
        "در این درس «REST Resources» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["REST Resources: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "REST Resources: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Path(\"/users\")\npublic class UserResource {\n    @GET\n    @Produces(MediaType.APPLICATION_JSON)\n    public List<User> list() {\n        return List.of(new User(\"Ali\"));\n    }\n\n    @POST\n    @Consumes(MediaType.APPLICATION_JSON)\n    public Response create(User user) {\n        return Response.status(201).entity(user).build();\n    }\n}\n# Java lesson 2156: REST Resources",
        "خروجی نمونه:\nGET /users → 200\nPOST /users → 201\nتوضیح: منبع REST با Jakarta REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2157,
        "HTTP Resource Methods",
        "در این درس «HTTP Resource Methods» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HTTP Resource Methods: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "HTTP Resource Methods: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Path(\"/users\")\npublic class UserResource {\n    @GET\n    @Produces(MediaType.APPLICATION_JSON)\n    public List<User> list() {\n        return List.of(new User(\"Ali\"));\n    }\n\n    @POST\n    @Consumes(MediaType.APPLICATION_JSON)\n    public Response create(User user) {\n        return Response.status(201).entity(user).build();\n    }\n}\n# Java lesson 2157: HTTP Resource Methods",
        "خروجی نمونه:\nGET /users → 200\nPOST /users → 201\nتوضیح: منبع REST با Jakarta REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2158,
        "JSON Processing",
        "در این درس «JSON Processing» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JSON Processing: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JSON Processing: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "{\n  \"id\": 1,\n  \"name\": \"Ali\",\n  \"roles\": [\"admin\", \"user\"]\n}\n# Java lesson 2158: JSON Processing",
        "خروجی نمونه:\nJSON معتبر برای تبادل داده\nتوضیح: پردازش و تولید JSON.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2159,
        "JSON Binding",
        "در این درس «JSON Binding» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JSON Binding: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JSON Binding: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "{\n  \"id\": 1,\n  \"name\": \"Ali\",\n  \"roles\": [\"admin\", \"user\"]\n}\n# Java lesson 2159: JSON Binding",
        "خروجی نمونه:\nJSON معتبر برای تبادل داده\nتوضیح: پردازش و تولید JSON.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2160,
        "JSON-P",
        "در این درس «JSON-P» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JSON-P: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JSON-P: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "{\n  \"id\": 1,\n  \"name\": \"Ali\",\n  \"roles\": [\"admin\", \"user\"]\n}\n# Java lesson 2160: JSON-P",
        "خروجی نمونه:\nJSON معتبر برای تبادل داده\nتوضیح: پردازش و تولید JSON.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2161,
        "JSON-B",
        "در این درس «JSON-B» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JSON-B: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JSON-B: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "{\n  \"id\": 1,\n  \"name\": \"Ali\",\n  \"roles\": [\"admin\", \"user\"]\n}\n# Java lesson 2161: JSON-B",
        "خروجی نمونه:\nJSON معتبر برای تبادل داده\nتوضیح: پردازش و تولید JSON.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2162,
        "Jakarta Validation",
        "در این درس «Jakarta Validation» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jakarta Validation: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jakarta Validation: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class UserDto {\n    @NotBlank(message = \"نام الزامی است\")\n    private String name;\n\n    @Email(message = \"ایمیل نامعتبر\")\n    private String email;\n}\n# Java lesson 2162: Jakarta Validation",
        "خروجی نمونه:\nاعتبارسنجی DTO با Jakarta Validation تعریف شد.\nتوضیح: اعتبارسنجی Beanها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2163,
        "Bean Validation",
        "در این درس «Bean Validation» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bean Validation: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bean Validation: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class UserDto {\n    @NotBlank(message = \"نام الزامی است\")\n    private String name;\n\n    @Email(message = \"ایمیل نامعتبر\")\n    private String email;\n}\n# Java lesson 2163: Bean Validation",
        "خروجی نمونه:\nاعتبارسنجی DTO با Jakarta Validation تعریف شد.\nتوضیح: اعتبارسنجی Beanها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2164,
        "Jakarta Messaging",
        "در این درس «Jakarta Messaging» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jakarta Messaging: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jakarta Messaging: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2164: Jakarta Messaging",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2165,
        "Message-Driven Architecture",
        "در این درس «Message-Driven Architecture» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Message-Driven Architecture: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Message-Driven Architecture: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2165: Message-Driven Architecture",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2166,
        "Enterprise Security",
        "در این درس «Enterprise Security» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Enterprise Security: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Enterprise Security: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2166: Enterprise Security",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2167,
        "Microservices Architecture",
        "در این درس «Microservices Architecture» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Microservices Architecture: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Microservices Architecture: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2167: Microservices Architecture",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2168,
        "Backend Best Practices",
        "در این درس «Backend Best Practices» را بررسی می‌کنیم. این بخش به Backend و Enterprise اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Backend Best Practices: Backend و Enterprise: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Backend Best Practices: کاربرد Backend و Enterprise در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Backend و Enterprise با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@MessageDriven(activationConfig = {\n    @ActivationConfigProperty(propertyName = \"destinationLookup\", propertyValue = \"java:/jms/queue/orders\")\n})\npublic class OrderListener implements MessageListener {\n    public void onMessage(Message message) { /* پردازش پیام */ }\n}\n# Java lesson 2168: Backend Best Practices",
        "خروجی نمونه:\nپیام‌ها به‌صورت رویدادمحور پردازش می‌شوند.\nتوضیح: معماری برنامه سازمانی و پیام‌رسانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Backend و Enterprise را با ورودی‌های مختلف بسنجید.",
        "text");

})();
