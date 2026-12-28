COURSE_LESSONS.push(
    {
        id: 'html-accessibility',
        num: '67',
        title: 'Web Accessibility',
        group: 'Web Accessibility',
        summary: 'دسترس‌پذیری وب یعنی همه کاربران، از جمله افراد دارای معلولیت، بتوانند از صفحه استفاده کنند. WCAG چهار اصل اصلی دارد: قابل ادراک (Perceivable)، قابل استفاده (Operable)، قابل فهم (Understandable) و مستحکم (Robust).',
        points: [
            'از HTML معنایی درست استفاده کنید؛ بیشترین بخش دسترس‌پذیری با تگ مناسب بدون کد اضافه به دست می‌آید.',
            'برای همه تصاویر alt معنادار، برای کنترل‌های فرم label و برای محتوای پویا نقش و وضعیت مناسب فراهم کنید.',
            'صفحه باید کاملاً با کیبورد قابل استفاده باشد و ترتیب فوکوس منطقی داشته باشد.',
            'کنتراست رنگ کافی، اندازه متن خوانا و امکان بزرگ‌نمایی تا ۲۰۰٪ را فراهم کنید.',
            'از رنگ به‌تنهایی برای انتقال پیام استفاده نکنید و پیام‌های خطا را متنی و قابل فهم نمایش دهید.'
        ],
        code: {
            caption: 'فرم و تصویر دسترس‌پذیر',
            lang: 'html',
            source: `<img src="chart.png" alt="نمودار فروش که در سال ۱۴۰۴ بیست درصد رشد داشته است">

<form>
    <label for="email">ایمیل (الزامی):</label>
    <input id="email" type="email" name="email" required
           aria-describedby="emailHelp">
    <small id="emailHelp">ما هرگز ایمیل شما را به اشتراک نمی‌گذاریم.</small>

    <button type="submit">ثبت‌نام</button>
</form>`
        }
    },
    {
        id: 'html-aria',
        num: '68',
        title: 'ARIA Attributes',
        group: 'Web Accessibility',
        summary: 'ARIA یا Accessible Rich Internet Applications مجموعه‌ای از صفت‌های ویژه است که اطلاعات نقش، وضعیت و ویژگی‌های عناصر را برای فناوری‌های کمکی فراهم می‌کند؛ مخصوصاً وقتی HTML معنایی کافی نیست.',
        points: [
            'قانون طلایی: اگر عنصر HTML بومی با معنای درست وجود دارد، از آن استفاده کنید و به ARIA نیاز ندارید.',
            'role نقش عنصر را مشخص می‌کند؛ مثل role="button"، "navigation"، "dialog" یا "alert".',
            'aria-label نام قابل دسترس، aria-labelledby ارجاع به عنصر نام‌دهنده و aria-describedby توضیح تکمیلی را تعیین می‌کنند.',
            'aria-hidden="true" عنصر تزئینی را از فناوری‌های کمکی پنهان می‌کند، اما نباید روی عناصر تعاملی استفاده شود.',
            'aria-expanded، aria-pressed، aria-checked و aria-live وضعیت‌های پویا را اعلام می‌کنند؛ role="status" خودش aria-live="polite" را القا می‌کند.',
            'برای تغییر وضعیت با JavaScript مقدار صفت‌های aria-* را به‌روزرسانی کنید تا صفحه‌خوان تغییر را اعلام کند.'
        ],
        code: {
            caption: 'استفاده درست از ARIA همراه با به‌روزرسانی وضعیت',
            lang: 'html',
            source: `<nav aria-label="ناوبری اصلی">
    <a href="/">خانه</a>
    <a href="/blog">وبلاگ</a>
</nav>

<button type="button" id="menuBtn" aria-expanded="false" aria-controls="menuPanel">
    باز کردن منو
</button>
<div id="menuPanel" hidden>
    <a href="/profile">پروفایل</a>
    <a href="/settings">تنظیمات</a>
</div>

<span class="icon" aria-hidden="true">★</span>
<span>امتیاز ۵ از ۵</span>

<button type="button" id="saveBtn" aria-describedby="saveHint">ذخیره</button>
<p id="saveHint">تغییرات فقط روی دستگاه شما ذخیره می‌شود.</p>
<div role="status" id="status"></div>

<script>
    const menuBtn = document.getElementById('menuBtn');
    const menuPanel = document.getElementById('menuPanel');
    const statusEl = document.getElementById('status');

    menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!isOpen));
        menuPanel.hidden = isOpen;
        menuBtn.textContent = isOpen ? 'باز کردن منو' : 'بستن منو';
    });

    document.getElementById('saveBtn').addEventListener('click', () => {
        statusEl.textContent = 'تغییرات ذخیره شد.';
    });
</script>`
        },
        tip: 'ARIA نادرست می‌تواند از نبود ARIA بدتر باشد؛ فقط وقتی استفاده کنید که عنصر معنایی مناسب وجود ندارد. نقش‌های status و alert به‌طور خودکار live region هستند و نیازی به aria-live تکراری ندارند.'
    },
    {
        id: 'html-keyboard-focus',
        num: '69',
        title: 'Keyboard Focus and tabindex',
        group: 'Web Accessibility',
        summary: 'بسیاری از کاربران فقط با کیبورد کار می‌کنند. باید همه قابلیت‌های تعاملی با Tab قابل دسترسی، با Enter یا Space قابل فعال‌سازی و با Escape در صورت لزوم قابل بستن باشند.',
        points: [
            'عناصر تعاملی بومی مثل button، a با href و input به‌طور خودکار در ترتیب Tab قرار می‌گیرند.',
            'tabindex="0" عنصر غیرتعاملی را به ترتیب طبیعی Tab اضافه می‌کند و tabindex="-1" آن را از Tab خارج ولی برای فوکوس برنامه‌ای در دسترس نگه می‌دارد.',
            'از tabindex مثبت (بزرگتر از صفر) پرهیز کنید، چون ترتیب غیرطبیعی و گیج‌کننده‌ای می‌سازد.',
            'با CSS :focus-visible یک حلقه فوکوس واضح و قابل مشاهده برای کاربران کیبورد تنظیم کنید و تکنیک outline: none بدون جایگزین را به کار نبرید.'
        ],
        code: {
            caption: 'مدیریت فوکوس و ظاهر آن',
            lang: 'html',
            source: `<style>
    :focus-visible {
        outline: 3px solid #10b981;
        outline-offset: 2px;
    }
    [role="button"] {
        display: inline-block;
        padding: 8px 14px;
        border: 1px solid #0f172a;
        border-radius: 8px;
        cursor: pointer;
    }
</style>

<button type="button">دکمه معمولی</button>

<!-- برای اقدام تعاملی از button بومی استفاده کنید؛ Enter و Space خودکار پشتیبانی می‌شوند -->
<button type="button" id="detailsBtn">نمایش جزئیات</button>

<!-- tabindex="0" عنصر غیربومی را به ترتیب Tab اضافه می‌کند؛ نقش و رفتار کیبورد را خودتان پیاده کنید -->
<div id="customAction" role="button" tabindex="0">اقدام سفارشی</div>

<!-- قابل فوکوس‌شدن با JS ولی در ترتیب Tab نیست -->
<div id="dialogBox" tabindex="-1">
    <h3>جزئیات</h3>
    <p>این بخش با JavaScript فوکوس می‌گیرد.</p>
</div>

<script>
    const dialogBox = document.getElementById('dialogBox');
    const customAction = document.getElementById('customAction');

    document.getElementById('detailsBtn').addEventListener('click', () => {
        dialogBox.focus();
    });

    customAction.addEventListener('click', () => {
        dialogBox.focus();
    });

    customAction.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            dialogBox.focus();
        }
    });
</script>`
        }
    },
    {
        id: 'html-landmarks',
        num: '70',
        title: 'Landmarks',
        group: 'Web Accessibility',
        summary: 'Landmarkها نواحی اصلی صفحه را مشخص می‌کنند تا کاربران صفحه‌خوان بتوانند سریع بین بخش‌های صفحه حرکت کنند. عناصر معنایی HTML به‌طور خودکار نقش Landmark می‌گیرند.',
        points: [
            'در سطح صفحه، header نقش banner، nav نقش navigation، main نقش main، aside نقش complementary و footer نقش contentinfo دارند.',
            'section برای Landmark نیاز به نام دارد (aria-label یا aria-labelledby) تا region قابل تشخیص شود؛ در غیر این صورت نقش region نمی‌گیرد.',
            'در هر صفحه فقط یک main اصلی وجود دارد و اگر چند nav دارید با aria-label آن‌ها را متمایز کنید.',
            'می‌توان از صفت‌های role به‌صورت صریح استفاده کرد، اما ترجیحاً عناصر معنایی به کار روند.'
        ],
        code: {
            caption: 'Landmarkهای صفحه',
            lang: 'html',
            source: `<header>
    <h1>فروشگاه نمونه</h1>
</header>

<nav aria-label="ناوبری اصلی">
    <a href="/">خانه</a>
    <a href="/products">محصولات</a>
</nav>

<main>
    <h2>آخرین محصولات</h2>
    <p>محتوای اصلی صفحه</p>

    <section aria-labelledby="offersTitle">
        <h3 id="offersTitle">پیشنهادهای ویژه</h3>
        <p>تخفیف‌های این هفته</p>
    </section>
</main>

<nav aria-label="ناوبری پابرگ">
    <a href="/privacy">حریم خصوصی</a>
</nav>

<footer>
    <p>© 1404 فروشگاه نمونه</p>
</footer>`
        }
    },
    {
        id: 'html-skip-links',
        num: '71',
        title: 'Skip Links',
        group: 'Web Accessibility',
        summary: 'لینک پرش به محتوا یک لینک ناوبری است که در ابتدای صفحه قرار می‌گیرد و به کاربران کیبورد اجازه می‌دهد منوی طولانی را رد کنند و مستقیم به محتوای اصلی بروند.',
        points: [
            'لینک معمولاً به id بخش main یا محتوای اصلی اشاره می‌کند: href="#main-content".',
            'این لینک با CSS تا زمانی که فوکوس نگیرد پنهان است و با :focus یا :focus-within قابل مشاهده می‌شود.',
            'برای اینکه عنصر مقصد واقعاً فوکوس شود، بهتر است main یا مقصد tabindex="-1" داشته باشد.',
            'لینک پرش باید اولین عنصر قابل فوکوس صفحه باشد.'
        ],
        code: {
            caption: 'لینک پرش به محتوا',
            lang: 'html',
            source: `<a class="skip-link" href="#main-content">رفتن به محتوای اصلی</a>

<header>
    <nav>
        <a href="#">خانه</a>
        <a href="#">محصولات</a>
        <a href="#">درباره</a>
    </nav>
</header>

<main id="main-content" tabindex="-1">
    <h1>محتوای اصلی</h1>
    <p>این بخش محتوای اصلی صفحه است.</p>
</main>

<style>
    .skip-link {
        position: absolute;
        top: -48px;
        right: 12px;
        padding: 10px 16px;
        background: #0f172a;
        color: #ffffff;
        border-radius: 10px;
        transition: top 0.15s;
        z-index: 100;
    }
    .skip-link:focus {
        top: 12px;
    }
</style>`
        }
    },
    {
        id: 'html-color-contrast',
        num: '72',
        title: 'Color Contrast',
        group: 'Web Accessibility',
        summary: 'کنتراست کافی بین متن و پس‌زمینه برای خوانایی ضروری است. استاندارد WCAG حداقل نسبت کنتراست ۴.۵ به ۱ برای متن معمولی و ۳ به ۱ برای متن بزرگ را توصیه می‌کند.',
        points: [
            'متن معمولی باید حداقل نسبت 4.5:1 (سطح AA) و متن بزرگ (حداقل 18pt یا 14pt پررنگ) حداقل 3:1 داشته باشد.',
            'برای رابط‌های کاربری و آیکون‌های مهم نیز حداقل 3:1 در برابر پس‌زمینه لازم است.',
            'از ابزارهایی مثل WebAIM Contrast Checker یا DevTools مرورگر برای بررسی نسبت کنتراست استفاده کنید.',
            'هرگز اطلاعات را فقط با رنگ منتقل نکنید؛ برای خطای فرم علاوه بر رنگ قرمز، متن یا آیکون هم اضافه کنید.',
            'حالت تیره و شفافیت‌های نیمه‌پرده را هم از نظر کنتراست بررسی کنید.'
        ],
        table: {
            headers: ['نوع محتوا', 'حداقل کنتراست AA', 'AAA'],
            rows: [
                ['متن معمولی', '4.5:1', '7:1'],
                ['متن بزرگ', '3:1', '4.5:1'],
                ['آیکون و اجزای رابط', '3:1', '—']
            ]
        },
        code: {
            caption: 'رنگ‌های با کنتراست مناسب',
            lang: 'html',
            source: `<style>
    /* کنتراست بالا: متن تیره روی پس‌زمینه روشن */
    body {
        background: #ffffff;
        color: #1e293b;
    }

    /* دکمه با متن سفید روی سبز تیره */
    .btn-primary {
        background: #047857;
        color: #ffffff;
    }

    /* پیام خطا همراه با متن و آیکون، نه فقط رنگ */
    .field-error {
        color: #b91c1c;
        font-weight: 600;
    }
</style>

<p class="field-error">⚠ این فیلد الزامی است.</p>`
        }
    },
    {
        id: 'html-web-apis',
        num: '73',
        title: 'Web APIs',
        group: 'Web APIs',
        summary: 'Web APIها رابط‌های برنامه‌نویسی هستند که مرورگر در اختیار JavaScript قرار می‌دهد تا با قابلیت‌های دستگاه و مرورگر کار کنید؛ از دسترسی به DOM تا موقعیت مکانی، حافظه و ارتباط با سرور.',
        points: [
            'DOM API برای دسترسی و تغییر عناصر صفحه استفاده می‌شود.',
            'Fetch API برای درخواست‌های شبکه، Geolocation برای موقعیت، Storage برای ذخیره محلی و Workers برای پردازش پس‌زمینه کاربرد دارند.',
            'بسیاری از APIها نیاز به اجازه کاربر دارند یا فقط در محیط امن HTTPS کار می‌کنند.',
            'همیشه خطاها و رد شدن اجازه کاربر را مدیریت کنید تا صفحه از کار نیفتد.'
        ],
        code: {
            caption: 'بررسی پشتیبانی و استفاده از API',
            lang: 'html',
            source: `<button id="locateBtn" type="button">موقعیت من</button>
<p id="status"></p>

<script>
    const statusEl = document.getElementById('status');

    document.getElementById('locateBtn').addEventListener('click', () => {
        if (!('geolocation' in navigator)) {
            statusEl.textContent = 'مرورگر شما از Geolocation پشتیبانی نمی‌کند.';
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude.toFixed(4);
                const lng = position.coords.longitude.toFixed(4);
                statusEl.textContent = 'موقعیت: ' + lat + ', ' + lng;
            },
            (error) => {
                statusEl.textContent = 'دسترسی به موقعیت امکان‌پذیر نشد: ' + error.message;
            }
        );
    });
</script>`
        }
    },
    {
        id: 'html-geolocation',
        num: '74',
        title: 'Geolocation API',
        group: 'Web APIs',
        summary: 'Geolocation API موقعیت جغرافیایی کاربر را از طریق navigator.geolocation در اختیار می‌گذارد. این API فقط در محیط امن HTTPS و با اجازه صریح کاربر کار می‌کند.',
        points: [
            'getCurrentPosition موفقیت و خطا را با callback مدیریت می‌کند و گزینه‌های enableHighAccuracy، timeout و maximumAge را می‌پذیرد.',
            'watchPosition تغییرات موقعیت را به‌صورت پیوسته گزارش می‌دهد و clearWatch آن را متوقف می‌کند.',
            'کدهای خطا شامل PERMISSION_DENIED، POSITION_UNAVAILABLE و TIMEOUT هستند.',
            'موقعیت مکانی داده شخصی حساس است؛ فقط در صورت نیاز واقعی درخواست کنید و نحوه استفاده را شفاف توضیح دهید.'
        ],
        code: {
            caption: 'دریافت موقعیت با مدیریت خطا',
            lang: 'html',
            source: `<p id="geoResult">در حال دریافت موقعیت...</p>

<script>
    const result = document.getElementById('geoResult');

    function showPosition(position) {
        const { latitude, longitude, accuracy } = position.coords;
        result.textContent =
            'عرض: ' + latitude.toFixed(5) +
            ' — طول: ' + longitude.toFixed(5) +
            ' — دقت: ' + Math.round(accuracy) + ' متر';
    }

    function showError(error) {
        const messages = {
            1: 'دسترسی به موقعیت رد شد.',
            2: 'موقعیت در دسترس نیست.',
            3: 'زمان درخواست به پایان رسید.'
        };
        result.textContent = messages[error.code] || 'خطای ناشناخته';
    }

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 60000
        });
    } else {
        result.textContent = 'Geolocation پشتیبانی نمی‌شود.';
    }
</script>`
        }
    },
    {
        id: 'html-drag-drop',
        num: '75',
        title: 'Drag and Drop API',
        group: 'Web APIs',
        summary: 'API کشیدن و رها کردن HTML به عناصر اجازه می‌دهد با ماوس (در مرورگرهای دسکتاپ) جابه‌جا شوند؛ پشتیبانی لمسی این API محدود است. این کار با صفت draggable و رویدادهای drag و drop انجام می‌شود.',
        points: [
            'عنصر قابل کشیدن باید draggable="true" داشته باشد و رویداد dragstart را مدیریت کند.',
            'برای رها کردن، عنصر مقصد باید در dragover از پیش‌فرض جلوگیری کند (event.preventDefault()) تا رویداد drop فعال شود.',
            'با event.dataTransfer.setData و getData داده موردنظر را بین مبدأ و مقصد منتقل کنید؛ در dragstart از type مشخص و امن مثل text/plain استفاده کنید.',
            'برای دسترس‌پذیری همیشه جایگزین کیبوردی یا دکمه‌ای برای همان عملکرد فراهم کنید.',
            'پشتیبانی این API در نمایشگرهای لمسی محدود است؛ برای موبایل جایگزین لمسی یا کتابخانه سازگار در نظر بگیرید.'
        ],
        code: {
            caption: 'جابه‌جایی کارت بین دو ستون',
            lang: 'html',
            source: `<div class="board">
    <div class="column" id="todo">
        <h3>انجام‌نشده</h3>
        <div class="item" draggable="true" id="task1">نوشتن گزارش</div>
        <div class="item" draggable="true" id="task2">بازبینی کد</div>
    </div>
    <div class="column" id="done">
        <h3>انجام‌شده</h3>
    </div>
</div>

<script>
    const items = document.querySelectorAll('.item');
    const columns = document.querySelectorAll('.column');

    items.forEach(item => {
        item.addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('text/plain', event.target.id);
            event.dataTransfer.effectAllowed = 'move';
        });
    });

    columns.forEach(column => {
        column.addEventListener('dragover', (event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
        });

        column.addEventListener('drop', (event) => {
            event.preventDefault();
            const id = event.dataTransfer.getData('text/plain');
            const dragged = document.getElementById(id);
            if (dragged) column.appendChild(dragged);
        });
    });
</script>`
        }
    },
    {
        id: 'html-popover',
        num: '76',
        title: 'Popover API',
        group: 'Web APIs',
        summary: 'Popover API یک روش بومی و بدون JavaScript اضافه برای ساخت پنجره‌های شناور، منوها و راهنمای ابزار فراهم می‌کند و مدیریت فوکوس و بستن با Escape را خود مرورگر انجام می‌دهد.',
        points: [
            'صفت popover روی عنصر شناور قرار می‌گیرد و صفت popovertarget روی دکمه به id آن اشاره می‌کند.',
            'حالت پیش‌فرض popover="auto" است که با کلیک بیرون و Escape بسته می‌شود و باز شدن یک پاپ‌اور دیگر را می‌بندد.',
            'حالت popover="manual" فقط با دستور برنامه بسته می‌شود.',
            'با صفت popovertargetaction می‌توان رفتار دکمه را به show، hide یا toggle تغییر داد.',
            'در JavaScript از متدهای showPopover()، hidePopover() و togglePopover() استفاده می‌شود.'
        ],
        code: {
            caption: 'پاپ‌اور و منوی کشویی بومی',
            lang: 'html',
            source: `<button type="button" popovertarget="infoPopover">اطلاعات بیشتر</button>

<div id="infoPopover" popover>
    <h3>راهنمای سریع</h3>
    <p>این یک پاپ‌اور بومی مرورگر است.</p>
    <button type="button" popovertarget="infoPopover" popovertargetaction="hide">
        بستن
    </button>
</div>

<style>
    [popover] {
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 18px;
        max-width: 320px;
        box-shadow: 0 16px 40px rgba(15, 23, 42, 0.18);
    }
</style>`
        }
    },
    {
        id: 'html-web-storage',
        num: '77',
        title: 'Web Storage API',
        group: 'Web APIs',
        summary: 'Web Storage API دو مکانیزم localStorage و sessionStorage برای ذخیره داده‌های کلید-مقدار در مرورگر فراهم می‌کند. localStorage ماندگار است و sessionStorage تا بسته‌شدن تب باقی می‌ماند.',
        points: [
            'متدهای اصلی: setItem(key, value)، getItem(key)، removeItem(key) و clear().',
            'مقادیر فقط به‌صورت رشته ذخیره می‌شوند؛ برای اشیاء از JSON.stringify و JSON.parse استفاده کنید.',
            'localStorage بین تب‌ها و جلسات مشترک است و sessionStorage مخصوص همان تب است.',
            'این داده‌ها در سمت کلاینت قابل مشاهده و تغییرند؛ هرگز اطلاعات حساس مثل رمز یا توکن حساس را ذخیره نکنید.',
            'برای مدیریت بهتر حجم، داده‌های بزرگ را ذخیره نکنید و به محدودیت چند مگابایتی مرورگر توجه داشته باشید.'
        ],
        code: {
            caption: 'ذخیره تنظیمات کاربر با localStorage',
            lang: 'html',
            source: `<label>
    <input type="checkbox" id="darkMode"> حالت تیره
</label>

<script>
    const checkbox = document.getElementById('darkMode');

    function saveSettings() {
        const settings = { darkMode: checkbox.checked, fontSize: 16 };
        localStorage.setItem('userSettings', JSON.stringify(settings));
    }

    function loadSettings() {
        const raw = localStorage.getItem('userSettings');
        if (!raw) return;
        try {
            const settings = JSON.parse(raw);
            checkbox.checked = Boolean(settings.darkMode);
        } catch (error) {
            console.error('داده ذخیره‌شده نامعتبر است.');
        }
    }

    checkbox.addEventListener('change', saveSettings);
    loadSettings();
</script>`
        }
    },
    {
        id: 'html-web-workers',
        num: '78',
        title: 'Web Workers API',
        group: 'Web APIs',
        summary: 'وب ورکرها اسکریپت‌ها را در نخ پس‌زمینه اجرا می‌کنند تا محاسبات سنگین رابط کاربری را قفل نکند. Workerها به DOM دسترسی ندارند و با پیام‌ها با صفحه اصلی ارتباط می‌گیرند.',
        points: [
            'برای ساخت ورکر: new Worker("worker.js") و ارتباط دوطرفه با postMessage و رویداد onmessage برقرار می‌شود.',
            'داخل فایل ورکر از self.onmessage استفاده می‌کنید و با self.postMessage نتیجه را برمی‌گردانید.',
            'ورکرها به window و document دسترسی ندارند، اما به APIهایی مثل fetch و IndexedDB دسترسی دارند.',
            'با worker.terminate() می‌توان ورکر را متوقف کرد و از URL.createObjectURL برای ورکر درون‌خطی استفاده کرد.'
        ],
        code: {
            caption: 'فایل worker.js',
            lang: 'javascript',
            source: `self.onmessage = function (event) {
    const limit = event.data;
    let sum = 0;
    for (let i = 1; i <= limit; i++) {
        sum += i;
    }
    self.postMessage(sum);
};`
        },
        extra: {
            caption: 'ارسال کار به ورکر در صفحه اصلی',
            lang: 'html',
            source: `<button id="calcBtn" type="button">محاسبه جمع</button>
<p id="result">نتیجه: -</p>

<script>
    const worker = new Worker('worker.js');
    const resultEl = document.getElementById('result');

    document.getElementById('calcBtn').addEventListener('click', () => {
        resultEl.textContent = 'در حال محاسبه...';
        worker.postMessage(10000000);
    });

    worker.onmessage = (event) => {
        resultEl.textContent = 'نتیجه: ' + event.data;
    };
</script>`
        },
        tip: 'فایل ورکر باید از طریق HTTP/HTTPS سرو شود؛ باز کردن مستقیم صفحه با file:// معمولاً بارگذاری Worker را مسدود می‌کند.'
    },
    {
        id: 'html-sse',
        num: '79',
        title: 'Server-Sent Events API',
        group: 'Web APIs',
        summary: 'Server-Sent Events یا SSE یک اتصال یک‌طرفه از سرور به مرورگر است که سرور می‌تواند به‌صورت پیوسته و خودکار داده‌های متنی مثل اعلان، قیمت لحظه‌ای و لاگ را ارسال کند.',
        points: [
            'در مرورگر با new EventSource("/api/events") اتصال باز می‌شود و مرورگر در صورت قطع اتصال به‌طور خودکار دوباره وصل می‌شود.',
            'سرور باید پاسخ را با Content-Type: text/event-stream برگرداند؛ هر رویداد با خط data: (و در صورت نیاز event:، id: و retry:) ساخته می‌شود و یک خط خالی آن را به مرورگر تحویل می‌دهد. خطی که با : شروع شود کامنت است.',
            'رویدادهای نام‌دار با addEventListener("price", ...) شنیده می‌شوند و رویداد پیش‌فرض onmessage است.',
            'SSE یک‌طرفه و متنی است؛ برای ارتباط دوطرفه و باینری WebSocket مناسب‌تر است.',
            'با eventSource.close() اتصال بسته می‌شود و با onerror می‌توان وضعیت اتصال را مدیریت کرد.'
        ],
        code: {
            caption: 'نمونه قالب پیام سرور SSE',
            lang: 'text',
            source: `retry: 5000

data: {"message":"سلام از سرور"}

event: price
data: {"symbol":"USD","value":62000}

data: پیام چندخطی
data: خط دوم پیام

: این خط کامنت است و به مرورگر تحویل داده نمی‌شود`
        },
        extra: {
            caption: 'دریافت رویدادها در مرورگر',
            lang: 'html',
            source: `<ul id="updates"></ul>

<script>
    const list = document.getElementById('updates');
    const source = new EventSource('/api/events');

    source.onmessage = (event) => {
        const item = document.createElement('li');
        item.textContent = event.data;
        list.appendChild(item);
    };

    source.addEventListener('price', (event) => {
        const data = JSON.parse(event.data);
        console.log(data.symbol, data.value);
    });

    source.onerror = () => {
        console.warn('اتصال SSE قطع شد؛ مرورگر تلاش دوباره می‌کند.');
    };
</script>`
        }
    }
);
