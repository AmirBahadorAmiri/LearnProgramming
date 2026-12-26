COURSE_LESSONS.push(
    {
        id: 'css-navigation-bar',
        num: '34',
        title: 'CSS Navigation Bar',
        group: 'CSS Components',
        summary: 'نوار ناوبری یکی از مهم‌ترین کامپوننت‌های هر سایت است و کاربر را در صفحات مختلف راهنمایی می‌کند. با یک فهرست معنایی nav و ul، ریست استایل پیش‌فرض و Flexbox می‌توان نوار ناوبری زیبا، دسترس‌پذیر و واکنش‌گرا ساخت.',
        points: [
            'ساختار معنایی درست nav > ul > li > a است؛ با این کار صفحه‌خوان‌ها و موتورهای جستجو نقش ناوبری را می‌فهمند.',
            'برای حذف ظاهر پیش‌فرض فهرست، list-style: none و margin و padding صفر را روی ul اعمال کنید و آن را display: flex کنید.',
            'لینک‌ها باید padding کافی داشته باشند تا سطح لمسی بزرگ‌تر از 44 پیکسل شود و با display: block یا flex کل ناحیه قابل کلیک باشد.',
            'حالت فعال صفحه جاری را با کلاس .active یا aria-current="page" مشخص کنید تا کاربر بداند کجاست.',
            'در صفحه‌های کوچک، نوار ناوبری را می‌توان به منوی همبرگری تبدیل کرد یا آیتم‌ها را با flex-wrap و gap چندخطی کرد؛ بهترین انتخاب به تعداد لینک‌ها بستگی دارد.'
        ],
        table: {
            headers: ['بخش', 'استایل کلیدی', 'هدف'],
            rows: [
                ['nav', 'background-color، border-bottom', 'پس‌زمینه و جداکننده'],
                ['ul', 'display: flex; gap; list-style: none', 'چیدمان افقی'],
                ['a', 'display: block; padding; color', 'سطح کلیک و ظاهر لینک'],
                ['a:hover / a:focus-visible', 'background-color / outline', 'بازخورد تعامل'],
                ['a.active', 'font-weight; border-bottom', 'صفحه جاری']
            ]
        },
        code: {
            caption: 'نوار ناوبری افقی واکنش‌گرا با حالت فعال',
            lang: 'css',
            source: `.site-nav {
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}

.site-nav .nav-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    margin: 0;
    padding: 8px 16px;
    list-style: none;
}

.site-nav a {
    display: block;
    padding: 10px 16px;
    border-radius: 8px;
    color: #334155;
    text-decoration: none;
    font-weight: 500;
}

.site-nav a:hover {
    background-color: #f1f5f9;
    color: #0f172a;
}

.site-nav a:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.site-nav a.active,
.site-nav a[aria-current="page"] {
    background-color: #eff6ff;
    color: #1d4ed8;
    font-weight: 700;
}

.nav-brand {
    margin-inline-end: auto;
    font-weight: 800;
    font-size: 1.1rem;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<nav class="site-nav" aria-label="ناوبری اصلی">
    <ul class="nav-list">
        <li><a class="nav-brand" href="/">آموزش‌گاه من</a></li>
        <li><a class="active" aria-current="page" href="/">خانه</a></li>
        <li><a href="/courses">دوره‌ها</a></li>
        <li><a href="/about">درباره ما</a></li>
    </ul>
</nav>`
        },
        tip: 'برای اینکه لینک‌های ناوبری در موبایل از هم فشرده نشوند، padding کافی و flex-wrap را فراموش نکنید؛ یا در صورت نیاز یک دکمه همبرگری با جاوااسکریپت اضافه کنید.'
    },
    {
        id: 'css-vertical-navbar',
        num: '34.1',
        title: 'Vertical Navbar',
        group: 'CSS Components',
        parent: 'css-navigation-bar',
        summary: 'نوار ناوبری عمودی برای فهرست‌های کناری، پنل‌های مدیریت و منوهای موبایل استفاده می‌شود. با تغییر flex-direction به column و کنترل عرض و فاصله‌ها می‌توان آن را از همان ساختار معنایی ناوبری افقی ساخت.',
        points: [
            'روی ul والد navigation کافی است flex-direction: column بگذارید و عرض دلخواه مثل width: min(100%, 240px) تعیین کنید.',
            'در حالت عمودی لینک‌ها کل عرض نوار را پر می‌کنند؛ display: flex یا block همراه padding کافی سطح کلیک بزرگ و یکدست می‌سازد.',
            'برای جدا کردن گروه‌ها می‌توان از border-block-end، margin یا عنوان کوچک با نقش aria-label استفاده کرد.',
            'در طرح‌های واکنش‌گرا می‌توانید نوار افقی بالای صفحه را در موبایل به یک منوی عمودی با Media Query تبدیل کنید.',
            'اگر نوار کناری چسبان است، position: sticky و inset-block-start: 16px آن را هنگام اسکرول همراه کاربر نگه می‌دارد؛ در موبایل بهتر است به حالت عادی برگردد.'
        ],
        code: {
            caption: 'نوار ناوبری عمودی با حالت فعال و چسبندگی در دسکتاپ',
            lang: 'css',
            source: `.sidebar-nav {
    width: min(100%, 240px);
    padding: 16px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.sidebar-nav ul {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.sidebar-nav a {
    display: block;
    padding: 11px 14px;
    border-radius: 8px;
    color: #334155;
    text-decoration: none;
    font-weight: 500;
}

.sidebar-nav a:hover {
    background-color: #f1f5f9;
    color: #0f172a;
}

.sidebar-nav a:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.sidebar-nav a.active,
.sidebar-nav a[aria-current="page"] {
    background-color: #eff6ff;
    color: #1d4ed8;
    font-weight: 700;
}

.sidebar-nav .group-title {
    padding: 8px 14px 4px;
    font-size: 0.75rem;
    font-weight: 700;
    color: #64748b;
    letter-spacing: 0.02em;
}

.side-layout {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 24px;
    align-items: start;
    max-width: 1000px;
    margin-inline: auto;
    padding: 24px;
}

.side-layout .sidebar-nav {
    position: sticky;
    top: 16px;
    width: 100%;
}

@media (max-width: 720px) {
    .side-layout {
        grid-template-columns: 1fr;
    }

    .side-layout .sidebar-nav {
        position: static;
        width: 100%;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="side-layout">
    <nav class="sidebar-nav" aria-label="ناوبری کناری">
        <span class="group-title">دوره‌ها</span>
        <ul>
            <li><a class="active" aria-current="page" href="/css">CSS</a></li>
            <li><a href="/js">JavaScript</a></li>
            <li><a href="/sql">SQL</a></li>
        </ul>
    </nav>
    <main>محتوای اصلی صفحه</main>
</div>`
        },
        tip: 'در نوار عمودی طولانی، لینک‌ها را با فاصله و padding کافی از هم جدا کنید و از منوهای خیلی بلند بدون گروه‌بندی یا اسکرول داخلی پرهیز کنید؛ در صفحه‌های کوچک منوی عمودی را بالای محتوا قرار دهید.'
    },
    {
        id: 'css-dropdowns',
        num: '35',
        title: 'CSS Dropdowns',
        group: 'CSS Components',
        summary: 'منوی کشویی محتوای اضافه را زیر یک دکمه یا لینک نشان می‌دهد و جای زیادی در صفحه نمی‌گیرد. با ترکیب position: absolute و شبه‌کلاس‌های hover و focus-within می‌توان منوی کشویی کاملاً با CSS ساخت و آن را برای کیبورد و لمس هم آماده کرد.',
        points: [
            'والد منو باید position: relative داشته باشد و زیرمنو position: absolute بگیرد تا زیر دکمه قرار گیرد.',
            'برای نمایش زیرمنو می‌توانید از visibility: hidden به همراه opacity: 0 استفاده کنید؛ این روش هم انیمیشن نرم می‌دهد و هم عنصر نامرئی از کیبورد خارج می‌شود.',
            'استفاده از :hover به تنهایی برای لمس و کیبورد کافی نیست؛ :focus-within یا یک دکمه با aria-expanded و جاوااسکریپت تجربه بهتری می‌سازد.',
            'برای زیرمنوی تمام‌عرض یا nested dropdown می‌توانید min-width و z-index مناسب تعیین کنید و از ترک خوردن منو در لبه صفحه با inset-inline-end جلوگیری کنید.',
            'در موبایل منوهای hover به خوبی کار نمی‌کنند؛ بهتر است زیرمنو در صفحه‌های کوچک به‌صورت ثابت یا اکاردئونی نمایش داده شود.'
        ],
        code: {
            caption: 'منوی کشویی با hover و focus-within',
            lang: 'css',
            source: `.dropdown {
    position: relative;
    display: inline-block;
}

.dropdown-toggle {
    padding: 10px 16px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background-color: #ffffff;
    cursor: pointer;
}

.dropdown-menu {
    position: absolute;
    inset-block-start: calc(100% + 6px);
    inset-inline-start: 0;
    min-width: 200px;
    margin: 0;
    padding: 6px;
    list-style: none;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    background-color: #ffffff;
    box-shadow: 0 10px 25px rgb(15 23 42 / 12%);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-4px);
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
    z-index: 50;
}

.dropdown:hover .dropdown-menu,
.dropdown:focus-within .dropdown-menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.dropdown-menu a {
    display: block;
    padding: 8px 12px;
    border-radius: 6px;
    color: #334155;
    text-decoration: none;
}

.dropdown-menu a:hover {
    background-color: #f1f5f9;
}

.dropdown-menu a:focus-visible {
    outline: 2px solid #93c5fd;
}`
        },
        extra: {
            caption: 'ساختار HTML با قابلیت استفاده با کیبورد',
            lang: 'html',
            source: `<div class="dropdown">
    <button class="dropdown-toggle" type="button" aria-haspopup="true">
        محصولات ▾
    </button>
    <ul class="dropdown-menu">
        <li><a href="/coursera">دوره‌های برنامه‌نویسی</a></li>
        <li><a href="/design">دوره‌های طراحی</a></li>
        <li><a href="/bootcamp">بوت‌کمپ</a></li>
    </ul>
</div>`
        },
        tip: 'برای منوهای لمسی، hover تنها کافی نیست؛ در پروژه واقعی از button با aria-expanded و مدیریت باز و بسته شدن با جاوااسکریپت استفاده کنید.'
    },
    {
        id: 'css-advanced-dropdowns',
        num: '35.1',
        title: 'Advanced Dropdowns',
        group: 'CSS Components',
        parent: 'css-dropdowns',
        summary: 'منوی کشویی پیشرفته می‌تواند زیرمنوی تودرتو، منوی چندستونی یا منوی تمام‌عرض (Mega Menu) داشته باشد. با position دقیق، ریست overflow و مدیریت فوکوس می‌توان ساختار پیچیده‌تر را بدون جاوااسکریپت یا با حداقل جاوااسکریپت پیاده‌سازی کرد.',
        points: [
            'برای زیرمنوی تودرتو، آیتم والد را position: relative کنید و زیرمنو را با inset-inline-start: 100% و inset-block-start: 0 کنار آن قرار دهید.',
            'برای منوی چندستونی یا Mega Menu، کانتینر را در عرض کامل هدر قرار دهید (position: static روی li و position: absolute روی منو) و داخل منو از Grid برای ستون‌ها استفاده کنید.',
            'منوهای تودرتو در لبه صفحه ممکن است بریده شوند؛ از inset-inline-end، max-width و گاهی باز شدن در جهت مخالف استفاده کنید.',
            'باز/بسته شدن را با :hover، :focus-within و کلاس .open ترکیب کنید و با visibility: hidden عناصر بسته را از ترتیب Tab خارج نگه دارید.',
            'در موبایل و دستگاه‌های لمسی منوهای تودرتو را به حالت دستی یا آکاردئونی تبدیل کنید و از hover تنها استفاده نکنید؛ دکمه‌های دارای aria-expanded دسترس‌پذیری بهتری می‌دهند.'
        ],
        code: {
            caption: 'زیرمنوی تودرتو و منوی چندستونی',
            lang: 'css',
            source: `.menu {
    display: flex;
    gap: 4px;
    margin: 0;
    padding: 8px;
    list-style: none;
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}

.menu > li {
    position: relative;
}

.menu a,
.menu-toggle {
    display: block;
    padding: 10px 14px;
    border-radius: 8px;
    color: #334155;
    text-decoration: none;
    background: none;
    border: none;
    font: inherit;
    cursor: pointer;
}

.menu > li:hover > a,
.menu > li:focus-within > a,
.menu-toggle:hover {
    background-color: #f1f5f9;
}

.submenu {
    position: absolute;
    inset-block-start: 100%;
    inset-inline-start: 0;
    min-width: 200px;
    margin: 0;
    padding: 6px;
    list-style: none;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    background-color: #ffffff;
    box-shadow: 0 10px 25px rgb(15 23 42 / 12%);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-4px);
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
    z-index: 50;
}

.menu > li:hover > .submenu,
.menu > li:focus-within > .submenu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.has-submenu {
    position: relative;
}

.submenu .submenu {
    inset-block-start: 0;
    inset-inline-start: 100%;
    transform: translateX(-4px);
}

.submenu li:hover > .submenu,
.submenu li:focus-within > .submenu {
    transform: translateX(0);
}

.mega {
    position: absolute;
    inset-inline: 0;
    top: 100%;
    padding: 24px;
    background-color: #ffffff;
    border-top: 1px solid #e2e8f0;
    box-shadow: 0 16px 32px rgb(15 23 42 / 10%);
}

.mega-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 16px;
}

.mega h3 {
    margin: 0 0 8px;
    font-size: 0.85rem;
    color: #64748b;
}

@media (max-width: 640px) {
    .submenu,
    .submenu .submenu {
        position: static;
        opacity: 1;
        visibility: visible;
        transform: none;
        box-shadow: none;
        border: none;
        padding-inline-start: 16px;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML زیرمنو',
            lang: 'html',
            source: `<nav aria-label="ناوبری اصلی">
    <ul class="menu">
        <li><a href="/">خانه</a></li>
        <li>
            <button class="menu-toggle" type="button" aria-haspopup="true">محصولات ▾</button>
            <ul class="submenu">
                <li><a href="/design">طراحی</a></li>
                <li class="has-submenu">
                    <a href="/dev">توسعه ▾</a>
                    <ul class="submenu">
                        <li><a href="/frontend">فرانت‌اند</a></li>
                        <li><a href="/backend">بک‌اند</a></li>
                    </ul>
                </li>
            </ul>
        </li>
    </ul>
</nav>`
        },
        tip: 'زیرمنوهای تودرتو با hover در موبایل و برای کیبورد کامل نیستند؛ همیشه :focus-within را اضافه کنید، در صورت نیاز از دکمه با aria-expanded و جاوااسکریپت استفاده کنید و در Media Query منوی عمودی ساده‌تری ارائه دهید.'
    },
    {
        id: 'css-image-gallery',
        num: '36',
        title: 'CSS Image Gallery',
        group: 'CSS Components',
        summary: 'گالری تصویر مجموعه‌ای از تصاویر را در یک شبکه منظم و واکنش‌گرا نمایش می‌دهد. با CSS Grid می‌توان ستون‌ها را خودکار تنظیم کرد و با object-fit و aspect-ratio ظاهر یکدست همه تصاویر را تضمین کرد.',
        points: [
            'الگوی Grid با repeat(auto-fit, minmax(220px, 1fr)) گالری را بدون Media Query در عرض‌های مختلف واکنش‌گرا می‌کند.',
            'برای اینکه تصاویر با نسبت‌های مختلف هم‌اندازه به نظر برسند، روی img از aspect-ratio و object-fit: cover استفاده کنید.',
            'تگ figure و figcaption برای معنای تصویر و توضیح آن مناسب‌اند و می‌توان figcaption را روی تصویر شناور کرد.',
            'سایه یا کادر ظریف و border-radius به کارت‌های گالری عمق می‌دهد؛ روی hover می‌توان بزرگ‌نمایی ظریف یا نمایش توضیح را اضافه کرد.',
            'برای دسترس‌پذیری، هر تصویر باید alt مناسب داشته باشد و اگر خود تصویر لینک است، متن alt نقش لینک را هم توضیح دهد.'
        ],
        code: {
            caption: 'گالری واکنش‌گرا با تصاویر یکدست و توضیح شناور',
            lang: 'css',
            source: `.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
    padding: 16px;
}

.gallery-item {
    position: relative;
    margin: 0;
    overflow: hidden;
    border-radius: 14px;
    background-color: #f1f5f9;
}

.gallery-item img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.gallery-item:hover img {
    transform: scale(1.05);
}

.gallery-item figcaption {
    position: absolute;
    inset-inline: 0;
    inset-block-end: 0;
    padding: 24px 12px 10px;
    color: #ffffff;
    font-size: 0.9rem;
    background: linear-gradient(transparent, rgb(15 23 42 / 75%));
}

.gallery-item:focus-within {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="gallery" aria-label="گالری نمونه کارها">
    <figure class="gallery-item">
        <img src="project-1.jpg" alt="طراحی صفحه فرود فروشگاه">
        <figcaption>صفحه فرود فروشگاه</figcaption>
    </figure>
    <figure class="gallery-item">
        <img src="project-2.jpg" alt="داشبورد مدیریت">
        <figcaption>داشبورد مدیریت</figcaption>
    </figure>
    <figure class="gallery-item">
        <img src="project-3.jpg" alt="اپلیکیشن موبایل">
        <figcaption>اپلیکیشن موبایل</figcaption>
    </figure>
</section>`
        },
        tip: 'اگر تصویرها با نسبت‌های مختلف باعث به‌هم‌ریختگی گرید می‌شوند، حتماً aspect-ratio را روی خود img قرار دهید و با object-fit: cover برش کنترل‌شده ایجاد کنید.'
    }
);
