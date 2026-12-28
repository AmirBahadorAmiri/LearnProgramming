COURSE_LESSONS.push(
    {
        id: 'py-matplotlib',
        num: '85',
        title: 'Matplotlib Introduction',
        group: 'Python Matplotlib',
        summary: 'Matplotlib کتابخانهٔ پایهٔ مصورسازی در پایتون است و با pyplot نمودارهای خطی، ستونی، پراکندگی، هیستوگرام و دایره‌ای می‌سازد. کنترل برچسب‌ها، محورها، سبک‌ها، زیرنمودارها و ذخیرهٔ تصویر از مباحث اصلی آن است.',
        points: [
            'نصب و شروع: pip install matplotlib سپس import matplotlib.pyplot as plt. تابع plot(x, y) نمودار خطی رسم می‌کند و plt.show() آن را نمایش می‌دهد؛ در محیط بدون نمایشگر (سرور) از backend غیرتعاملی مثل matplotlib.use("Agg") و ذخیرهٔ فایل استفاده کنید.',
            'برچسب‌ها و عنوان: plt.xlabel("زمان")، plt.ylabel("فروش")، plt.title("روند فروش")، plt.legend() برای نمایش راهنمای چند خط و plt.grid(True) برای خطوط راهنما.',
            'سبک خط و نشانگر: plt.plot(x, y, "o--", color="red", linewidth=2, markersize=8, label="فروش")؛ سبک‌های خط شامل "-"، "--"، "-."، ":" و نشانگرها شامل "o"، "s"، "^"، "*"، "x" هستند. رنگ را با نام، کد هگز یا مقدار RGB می‌توان داد.',
            'چند مجموعه داده: چند بار plot قبل از show رسم می‌شود؛ با label و legend تفکیک کنید. شکل سوم (x, y, fmt) قالب کوتاه است و می‌توان marker، linestyle و color را با هم در یک رشته نوشت.',
            'زیرنمودارها: plt.subplot(2, 2, 1) یا روش شیءگرا: fig, axes = plt.subplots(2, 2, figsize=(10, 8)) و سپس axes[0, 0].plot(...). روش شیءگرا برای نمودارهای پیچیده خواناتر و کنترل‌پذیرتر است.',
            'نمودارهای دیگر: plt.bar(x, heights)، plt.barh، plt.scatter(x, y, s=size, c=colors)، plt.hist(data, bins=10)، plt.pie(values, labels=labels, autopct="%.1f%%")؛ برای هر نمودار می‌توان عنوان و برچسب محور اضافه کرد.',
            'تنظیم محدوده و تیک‌ها: plt.xlim(min, max)، plt.ylim(min, max)، plt.xticks(values, labels, rotation=45)، plt.axis("equal") یا axis("off")؛ این ابزارها نمایش نمودار را دقیق‌تر می‌کنند.',
            'ذخیره و نمایش: plt.savefig("chart.png", dpi=150, bbox_inches="tight") را قبل از plt.show() صدا بزنید، چون show در برخی محیط‌ها شکل را می‌بندد. با plt.close(fig) منابع نمودار آزاد می‌شوند.',
            'سبک و ظاهر: plt.style.use("ggplot") یا style.use("seaborn-v0_8")، تنظیم figsize، alpha برای شفافیت، tight_layout برای جلوگیری از هم‌پوشانی متن‌ها و plt.figure برای ساخت شکل جدید.',
            'کاربرد در تحلیل داده: Matplotlib معمولاً همراه Pandas و Seaborn استفاده می‌شود؛ برای نمودارهای آماری پیچیده‌تر Seaborn لایهٔ راحت‌تری فراهم می‌کند و برای داشبورد تعاملی Plotly یا Bokeh مناسب‌اند.'
        ],
        table: {
            headers: ['هدف', 'تابع/پارامتر', 'نمونه'],
            rows: [
                ['نمودار خطی', 'plt.plot(x, y)', 'plt.plot([1, 2, 3], [2, 4, 1])'],
                ['قالب کوتاه', 'plot(x, y, fmt)', 'plt.plot(x, y, "ro--")'],
                ['برچسب محور', 'xlabel / ylabel', 'plt.xlabel("سال")'],
                ['عنوان', 'plt.title()', 'plt.title("فروش سالانه")'],
                ['راهنما', 'plt.legend()', 'پس از label='],
                ['شبکه', 'plt.grid(True)', 'خطوط راهنمای محورها'],
                ['نمودار ستونی', 'plt.bar()', 'plt.bar(names, values)'],
                ['پراکندگی', 'plt.scatter()', 'plt.scatter(x, y, c=colors)'],
                ['هیستوگرام', 'plt.hist()', 'plt.hist(data, bins=20)'],
                ['دایره‌ای', 'plt.pie()', 'plt.pie(values, autopct="%.1f%%")'],
                ['زیرنمودار', 'plt.subplots()', 'fig, axes = plt.subplots(1, 2)'],
                ['محدوده', 'plt.xlim / ylim', 'plt.ylim(0, 100)'],
                ['ذخیره', 'plt.savefig()', 'plt.savefig("out.png", dpi=150)'],
                ['سبک', 'plt.style.use()', 'plt.style.use("ggplot")']
            ]
        },
        code: {
            caption: 'نمودار خطی و ستونی با برچسب، راهنما و ذخیرهٔ تصویر',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

months = ["Farvardin", "Ordibehesht", "Khordad", "Tir", "Mordad"]
sales = [120, 145, 130, 170, 190]
costs = [80, 90, 95, 100, 110]

plt.figure(figsize=(8, 5))
plt.plot(months, sales, marker="o", linestyle="-", linewidth=2, label="فروش")
plt.plot(months, costs, marker="s", linestyle="--", label="هزینه")

plt.title("روند فروش و هزینه")
plt.xlabel("ماه")
plt.ylabel("میلیون تومان")
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.savefig("sales-line.png", dpi=150)
plt.show()

plt.figure(figsize=(7, 4))
plt.bar(months, sales, color=["#2563eb", "#16a34a", "#dc2626", "#9333ea", "#ea580c"])
plt.title("فروش ماهانه")
plt.xlabel("ماه")
plt.ylabel("فروش")
plt.tight_layout()
plt.savefig("sales-bar.png", dpi=150)
plt.show()`
        },
        extra: {
            caption: 'زیرنمودارها، پراکندگی، هیستوگرام و نمودار دایره‌ای',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np

fig, axes = plt.subplots(2, 2, figsize=(11, 8))

# پراکندگی
rng = np.random.default_rng(7)
x = rng.normal(50, 10, 60)
y = x + rng.normal(0, 8, 60)
axes[0, 0].scatter(x, y, alpha=0.7, color="teal")
axes[0, 0].set_title("قد در برابر وزن")
axes[0, 0].set_xlabel("قد")
axes[0, 0].set_ylabel("وزن")

# هیستوگرام
scores = rng.normal(16, 2.5, 200)
axes[0, 1].hist(scores, bins=15, color="#9333ea", edgecolor="white")
axes[0, 1].set_title("توزیع نمرات")
axes[0, 1].axvline(scores.mean(), color="red", linestyle="--", label="میانگین")
axes[0, 1].legend()

# نمودار دایره‌ای
labels = ["Laptop", "Mobile", "Tablet", "Accessories"]
shares = [45, 30, 15, 10]
axes[1, 0].pie(shares, labels=labels, autopct="%.1f%%", startangle=90)
axes[1, 0].set_title("سهم فروش")

# نمودار خطی با محدودهٔ مشخص
months = np.arange(1, 7)
visits = [1200, 1500, 1700, 1600, 2100, 2400]
axes[1, 1].plot(months, visits, marker="o", color="green")
axes[1, 1].fill_between(months, visits, alpha=0.2, color="green")
axes[1, 1].set_title("بازدید ماهانه")
axes[1, 1].set_xticks(months)
axes[1, 1].set_ylim(0, 2800)
axes[1, 1].grid(True, alpha=0.3)

fig.suptitle("داشبورد تحلیل داده", fontsize=14)
fig.tight_layout()
fig.savefig("dashboard.png", dpi=150)
plt.show()`
        },
        tip: 'برای نمودارهای قابل‌ارائه، همیشه عنوان، برچسب محور و واحد را مشخص کنید؛ savefig را پیش از show صدا بزنید و در سرورها backend را روی Agg تنظیم کنید تا خطای نمایشگر رخ ندهد.'
    },
    {
        id: 'py-matplotlib-get-started',
        num: '86',
        title: 'Matplotlib Get Started',
        group: 'Python Matplotlib',
        summary: 'برای شروع کار با Matplotlib باید کتابخانه را نصب و pyplot را وارد کنیم. بیشتر محیط‌ها از pip استفاده می‌کنند و در صورت نبود نمایشگر باید backend غیرتعاملی مثل Agg را تنظیم کرد.',
        points: [
            'نصب: pip install matplotlib (یا pip3) و بررسی نسخه با python -m pip show matplotlib؛ در محیط مجازی پروژه نصب کنید.',
            'ورود: import matplotlib.pyplot as plt رایج‌ترین روش است؛ می‌توان از matplotlib.figure و Figure نیز استفاده کرد.',
            'نمایش: plt.show() پنجرهٔ نمودار را باز می‌کند؛ در اسکریپت‌ها بدون show هم می‌توان با savefig تصویر ذخیره کرد.',
            'سرور بدون نمایشگر: پیش از import pyplot مقدار matplotlib.use("Agg") را تنظیم کنید تا خطای Tk/Qt رخ ندهد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['نصب', 'pip install matplotlib', 'در محیط مجازی پروژه'],
                ['ورود', 'import matplotlib.pyplot as plt', 'وابسته به backend'],
                ['backend', 'matplotlib.use(\'Agg\')', 'قبل از import pyplot'],
                ['نمایش', 'plt.show()', 'یا ذخیرهٔ فایل']
            ]
        },
        code: {
            caption: 'نصب، بررسی نسخه و رسم اولین نمودار',
            lang: 'python',
            source: `import matplotlib
import matplotlib.pyplot as plt

print("matplotlib:", matplotlib.__version__)

x = [1, 2, 3, 4]
y = [2, 4, 3, 6]
plt.plot(x, y, marker="o")
plt.title("نمودار اول")
plt.xlabel("x")
plt.ylabel("y")
plt.show()
`
        },
        extra: {
            caption: 'backend غیرتعاملی برای محیط سرور',
            lang: 'python',
            source: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = ["فروردین", "اردیبهشت", "خرداد"]
y = [12, 18, 15]
plt.bar(x, y, color="#2563eb")
plt.title("فروش فصل")
plt.savefig("first-chart.png", dpi=120, bbox_inches="tight")
print("saved first-chart.png")
`
        },
        tip: 'اگر در محیط بدون نمایشگر خطای backend یا Tk رخ داد، matplotlib.use("Agg") را قبل از import کردن pyplot قرار دهید و خروجی را با savefig ذخیره کنید.'
    },
    {
        id: 'py-matplotlib-pyplot',
        num: '87',
        title: 'Matplotlib Pyplot',
        group: 'Python Matplotlib',
        summary: 'pyplot رابط ساده و سبک Matplotlib برای ساخت نمودار است. تابع‌هایی مثل plot، figure و close وضعیت شکل فعلی را مدیریت می‌کنند و در کنار آن کلاس‌های Figure و Axes کنترل کامل‌تری می‌دهند.',
        points: [
            'شکل فعلی: pyplot یک شکل و محور جاری نگه می‌دارد؛ figure() شکل جدید می‌سازد و gcf() شکل جاری و gca() محور جاری را برمی‌گرداند.',
            'رسم: plot(x, y) روی محور فعلی رسم می‌کند؛ می‌توان چند بار plot صدا زد تا چند خط روی یک نمودار بیاید.',
            'پاک‌سازی و بستن: plt.clf() فقط داده‌های شکل را پاک می‌کند، plt.cla() محور را پاک می‌کند و plt.close() یا close(fig) شکل را می‌بندد.',
            'دو سبک کار: سبک سادهٔ pyplot برای نمودارهای سریع و سبک شیءگرا (fig, ax = plt.subplots()) برای نمودارهای چندمحوری و توابع قابل‌تکرار مناسب‌تر است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['شکل جدید', 'plt.figure()', 'figure جاری را تغییر می‌دهد'],
                ['شکل جاری', 'plt.gcf()', 'Get Current Figure'],
                ['محور جاری', 'plt.gca()', 'Get Current Axes'],
                ['پاک‌کردن داده', 'plt.clf()', 'حذف همهٔ محتوا'],
                ['بستن', 'plt.close(fig)', 'آزادسازی حافظه']
            ]
        },
        code: {
            caption: 'مقایسهٔ سبک pyplot و شیءگرا',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

# سبک pyplot
plt.figure(figsize=(5, 3))
plt.plot([1, 2, 3], [2, 1, 4], marker="o")
plt.title("سبک pyplot")
plt.close()

# سبک شیءگرا
fig, ax = plt.subplots(figsize=(5, 3))
ax.plot([1, 2, 3], [2, 1, 4], marker="o", color="green")
ax.set_title("سبک شیءگرا")
fig.savefig("oo-style.png", dpi=100)
plt.close(fig)
print("ok")
`
        },
        extra: {
            caption: 'چند خط روی یک محور و بستن شکل',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

days = [1, 2, 3, 4]
sales = [10, 14, 12, 18]
costs = [6, 7, 8, 9]

plt.figure(figsize=(6, 3.5))
plt.plot(days, sales, label="فروش")
plt.plot(days, costs, label="هزینه")
plt.legend()
plt.title("دو مجموعه")
plt.savefig("two-lines.png")
plt.close()
print("done")
`
        },
        tip: 'برای کدهای بلند و چند نمودار، به‌جای تکیه بر وضعیت جاری pyplot از fig, ax = plt.subplots() استفاده کنید و در پایان با plt.close(fig) شکل را ببندید.'
    },
    {
        id: 'py-matplotlib-plotting',
        num: '88',
        title: 'Matplotlib Plotting',
        group: 'Python Matplotlib',
        summary: 'تابع plot داده‌ها را روی محور رسم می‌کند. با آرگومان‌های x و y، قالب کوتاه رشته‌ای و پارامترهایی مثل color و linewidth شکل خط، رنگ و اندازهٔ نقاط را کنترل می‌کنیم.',
        points: [
            'شکل پایه: plot(y) مقادیر x را 0 تا n-1 فرض می‌کند و plot(x, y) هر دو را می‌گیرد؛ مانند plot([1, 2, 3], [4, 1, 5]).',
            'قالب کوتاه: plot(x, y, "ro--") رنگ قرمز، نشانگر دایره و خط‌چین می‌کشد؛ ترتیب اجزا مهم نیست اما خواناترین شکل "color marker line" است.',
            'پارامترهای نام‌دار: color="#16a34a"، linewidth=2، linestyle="--"، marker="s"، markersize=8 و alpha=0.7؛ این شکل از قالب کوتاه واضح‌تر است.',
            'چند مجموعه: چند plot پشت سر هم رسم می‌شود؛ با label="..." و plt.legend() هر خط برچسب می‌گیرد و با plt.grid(True) خطوط راهنما اضافه می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['تابع اصلی', 'plt.plot(x, y)', 'نمودار خطی'],
                ['بدون x', 'plt.plot(y)', 'x = 0..n-1'],
                ['قالب کوتاه', 'plot(x, y, \'ro--\')', 'رنگ/نشانگر/خط'],
                ['رنگ و ضخامت', 'color=..., linewidth=2', 'کنترل صریح'],
                ['نشانگر', 'marker=\'o\', markersize=8', 'نقطه‌های داده']
            ]
        },
        code: {
            caption: 'رسم دو سری با پارامترهای نام‌دار',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

months = [1, 2, 3, 4, 5]
visits = [120, 150, 170, 160, 210]
signups = [20, 28, 35, 31, 48]

plt.plot(months, visits, color="#2563eb", marker="o",
         linewidth=2, label="بازدید")
plt.plot(months, signups, color="#f59e0b", marker="s",
         linestyle="--", label="ثبت‌نام")
plt.title("روند ماهانه")
plt.xlabel("ماه")
plt.ylabel("تعداد")
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()
`
        },
        extra: {
            caption: 'قالب کوتاه و نمودار تک‌سری',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

scores = [14, 17, 15, 19, 18]
plt.plot(scores, "g^--", linewidth=1.5)
plt.title("نمره‌ها")
plt.ylabel("نمره")
plt.savefig("scores.png", dpi=120)
plt.close()
print("saved")
`
        },
        tip: 'برای گزارش‌های قابل‌ارائه همیشه محور x و y و واحدشان را برچسب بزنید؛ قالب کوتاه برای آزمایش سریع خوب است اما پارامترهای نام‌دار برای کد نگهداری‌شونده خواناترند.'
    },
    {
        id: 'py-matplotlib-markers',
        num: '89',
        title: 'Matplotlib Markers',
        group: 'Python Matplotlib',
        summary: 'نشانگرها نقاط داده را روی نمودار مشخص می‌کنند و با marker، markersize، markerfacecolor، markeredgecolor و markeredgewidth قابل تنظیم‌اند.',
        points: [
            'انواع رایج: "o" دایره، "s" مربع، "^" مثلث رو به بالا، "v" مثلث رو به پایین، "D" لوزی، "*" ستاره، "x" ضربدر و "." نقطهٔ کوچک.',
            'اندازه و رنگ: markersize=10 اندازه، markerfacecolor رنگ داخل و markeredgecolor رنگ دور نشانگر را تعیین می‌کند؛ در قالب کوتاه فقط نوع و رنگ با هم می‌آیند.',
            'نشانگر در plot: plot(x, y, marker="o") خط و نشانگر را با هم می‌کشد؛ برای نشانگر خالی و بدون خط از linestyle="None" یا "" استفاده کنید.',
            'در scatter: scatter(x, y, s=اندازه، c=رنگ) نشانگرها را مستقل و با اندازه و رنگ متغیر برای هر نقطه رسم می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['دایره/مربع', 'marker=\'o\' / \'s\'', 'نشانگر توپر'],
                ['مثلث', 'marker=\'^\' / \'v\'', 'جهت‌دار'],
                ['ستاره و ضربدر', 'marker=\'*\' / \'x\'', 'نشانگر ویژه'],
                ['اندازه', 'markersize=10', 'یا s در scatter'],
                ['رنگ داخل/دور', 'markerfacecolor / markeredgecolor', 'کنترل ظاهر']
            ]
        },
        code: {
            caption: 'نشانگرهای مختلف روی یک نمودار',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [2, 4, 3, 5, 6]
markers = ["o", "s", "^", "D", "*"]

plt.figure(figsize=(6, 3.5))
for i, marker in enumerate(markers):
    plt.plot(x[i], y[i], marker=marker, markersize=11,
             color="#0f766e", linestyle="None", label=marker)
plt.legend(title="marker")
plt.title("انواع نشانگر")
plt.grid(True, alpha=0.3)
plt.show()
`
        },
        extra: {
            caption: 'تنظیم رنگ و اندازهٔ نشانگر',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4]
y = [3, 5, 2, 6]
plt.plot(
    x, y,
    marker="o",
    markersize=10,
    markerfacecolor="#fde68a",
    markeredgecolor="#b45309",
    markeredgewidth=2,
    linewidth=1.5,
    linestyle="-",
)
plt.title("نشانگر سفارشی")
plt.savefig("markers.png", dpi=120)
plt.close()
print("saved")
`
        },
        tip: 'اگر می‌خواهید فقط نقاط دیده شوند، linestyle="None" را فراموش نکنید؛ در غیر این صورت Matplotlib خطی بین نقاط می‌کشد.'
    },
    {
        id: 'py-matplotlib-line',
        num: '90',
        title: 'Matplotlib Line',
        group: 'Python Matplotlib',
        summary: 'ظاهر خطوط در Matplotlib با linestyle، linewidth، color و alpha کنترل می‌شود. انتخاب سبک خط و ضخامت مناسب به خوانایی نمودار کمک می‌کند.',
        points: [
            'سبک خط: linestyle یا ls می‌تواند "-" (پیوسته)، "--" (خط‌چین)، "-." (نقطه‌خط) و ":" (نقطه‌چین) باشد؛ در قالب کوتاه هم می‌توان نوشت plot(x, y, "--").',
            'ضخامت و شفافیت: linewidth یا lw ضخامت و alpha بین ۰ و ۱ شفافیت را تعیین می‌کند؛ alpha برای خطوط پس‌زمینه مفید است.',
            'رنگ‌ها: نام رنگ، کد هگز مثل "#dc2626"، کوتاه‌شده مثل "r" یا تاپل RGB مثل (0.2, 0.4, 0.8)؛ در نمایشگرهای مدرن رنگ‌های نام‌دار خواناتر هستند.',
            'چند خط: با label و legend هر خط معرفی می‌شود و با plt.axhline / plt.axvline می‌توان خط مرجع افقی یا عمودی اضافه کرد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['پیوسته', 'linestyle=\'-\'', 'پیش‌فرض'],
                ['خط‌چین', 'linestyle=\'--\'', 'یا \'--\' در قالب کوتاه'],
                ['نقطه‌خط', 'linestyle=\'-.\'', 'ترکیب خط و نقطه'],
                ['نقطه‌چین', 'linestyle=\':\'', 'خط نقطه‌دار'],
                ['ضخامت', 'linewidth=2', 'مساوی با lw'],
                ['مرجع افقی', 'plt.axhline(y)', 'خط ثابت']
            ]
        },
        code: {
            caption: 'چهار سبک خط با ضخامت متفاوت',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [0, 1, 2, 3]
lines = [
    ("-", 1, "#1d4ed8", "پیوسته"),
    ("--", 2, "#dc2626", "خط‌چین"),
    ("-.", 3, "#16a34a", "نقطه‌خط"),
    (":", 4, "#7c3aed", "نقطه‌چین"),
]
for style, width, color, label in lines:
    y = [i * width for i in x]
    plt.plot(x, y, linestyle=style, linewidth=width, color=color, label=label)
plt.title("سبک‌های خط")
plt.legend()
plt.grid(True, alpha=0.2)
plt.show()
`
        },
        extra: {
            caption: 'خط مرجع و شفافیت',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
sales = [12, 15, 13, 18, 20]
target = 15

plt.plot(x, sales, linewidth=2, label="فروش")
plt.axhline(target, color="red", linestyle="--", linewidth=1, label="هدف")
plt.plot(x, [target] * 5, color="green", alpha=0.2, linewidth=8)
plt.title("فروش در برابر هدف")
plt.legend()
plt.savefig("lines.png", dpi=120)
plt.close()
print("saved")
`
        },
        tip: 'برای نمودارهای چاپی یا گزارش، سبک خط‌چین برای سری دوم و رنگ‌های متمایز را به همراه legend به کار ببرید تا خواننده بدون رنگ هم تمایز را ببیند.'
    },
    {
        id: 'py-matplotlib-labels',
        num: '91',
        title: 'Matplotlib Labels',
        group: 'Python Matplotlib',
        summary: 'برچسب‌ها به نمودار معنا می‌دهند: عنوان، برچسب محورها، راهنما و یادداشت روی نقطه. این عناصر معمولاً بیشتر از خود شکل به فهم نمودار کمک می‌کنند.',
        points: [
            'عنوان و محورها: plt.title("عنوان")، plt.xlabel("زمان") و plt.ylabel("فروش")؛ در سبک شیءگرا ax.set_title / ax.set_xlabel / ax.set_ylabel.',
            'راهنما: پس از label="..." در plot یا bar، تابع plt.legend() راهنما را نمایش می‌دهد؛ loc محل آن را تعیین می‌کند مثل "upper right" یا "best".',
            'یادداشت: plt.annotate("رشد ۲۰٪", xy=(4, 20), xytext=(3, 22), arrowprops={"arrowstyle": "->"}) متن را با فلش به نقطه وصل می‌کند.',
            'فاصله و تناسب: plt.tight_layout() از هم‌پوشانی برچسب‌ها جلوگیری می‌کند و figsize مناسب باعث می‌شود عنوان و محورها جا شوند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['عنوان', 'plt.title()', 'یا ax.set_title'],
                ['برچسب محور', 'xlabel() / ylabel()', 'نام و واحد'],
                ['راهنما', 'plt.legend(loc=\'best\')', 'پس از label'],
                ['یادداشت', 'plt.annotate()', 'متن + فلش'],
                ['فاصله', 'plt.tight_layout()', 'جلوگیری از هم‌پوشانی']
            ]
        },
        code: {
            caption: 'نمودار کامل با عنوان، محور، راهنما و یادداشت',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [10, 13, 12, 17, 22]

plt.figure(figsize=(6, 4))
plt.plot(x, y, marker="o", label="فروش ماهانه")
plt.title("روند فروش", fontsize=14)
plt.xlabel("ماه")
plt.ylabel("میلیون تومان")
plt.annotate(
    "اوج فروش",
    xy=(5, 22),
    xytext=(3.2, 21),
    arrowprops={"arrowstyle": "->"},
)
plt.legend(loc="upper left")
plt.tight_layout()
plt.show()
`
        },
        extra: {
            caption: 'برچسب‌گذاری به سبک شیءگرا',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(5, 3.5))
ax.plot([1, 2, 3], [4, 2, 5], marker="s")
ax.set_title("فروش شعبه")
ax.set_xlabel("روز")
ax.set_ylabel("تعداد")
ax.legend(["شعبهٔ مرکزی"])
fig.tight_layout()
fig.savefig("labeled.png", dpi=120)
plt.close(fig)
print("saved")
`
        },
        tip: 'عنوان نمودار را توصیفی انتخاب کنید و همیشه واحد محورها را بنویسید؛ legend تنها وقتی ظاهر می‌شود که خطی label داشته باشد.'
    },
    {
        id: 'py-matplotlib-grid',
        num: '92',
        title: 'Matplotlib Grid',
        group: 'Python Matplotlib',
        summary: 'خطوط شبکه به خواندن مقادیر از نمودار کمک می‌کنند. با plt.grid می‌توان شبکه را روشن کرد و با پارامترها رنگ، سبک، ضخامت و محور شبکه را تنظیم کرد.',
        points: [
            'روشن/خاموش: plt.grid(True) شبکه را روشن و plt.grid(False) خاموش می‌کند؛ در سبک شیءگرا ax.grid(True).',
            'ظاهر: plt.grid(color="gray", linestyle="--", linewidth=0.5, alpha=0.5)؛ رنگ خاکستری کم‌رنگ معمولاً کم‌ترین مزاحمت را برای داده دارد.',
            'انتخاب محور: axis="x" فقط خطوط عمودی و axis="y" فقط خطوط افقی را نمایش می‌دهد؛ پیش‌فرض both است.',
            'تیک‌ها: plt.xticks(rotation=45) و plt.yticks([0, 5, 10]) محل و زاویهٔ برچسب‌ها را کنترل می‌کنند و با grid هماهنگ می‌شوند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['روشن‌کردن', 'plt.grid(True)', 'یا ax.grid(True)'],
                ['محور', 'axis=\'x\' / \'y\' / \'both\'', 'انتخاب جهت خطوط'],
                ['رنگ', 'color=\'gray\'', 'یا کد هگز'],
                ['سبک', 'linestyle=\'--\'', 'خط‌چین ملایم'],
                ['شفافیت', 'alpha=0.5', 'شبکهٔ کم‌رنگ']
            ]
        },
        code: {
            caption: 'شبکهٔ کم‌رنگ و چرخش برچسب‌ها',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

months = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد"]
sales = [12, 17, 15, 21, 19]

plt.figure(figsize=(6.5, 3.5))
plt.bar(months, sales, color="#60a5fa")
plt.title("فروش ماهانه")
plt.ylabel("میلیون")
plt.grid(axis="y", color="gray", linestyle="--", linewidth=0.6, alpha=0.5)
plt.xticks(rotation=30)
plt.tight_layout()
plt.show()
`
        },
        extra: {
            caption: 'شبکه فقط برای محور x و تیک‌های دلخواه',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5, 6]
y = [3, 4, 2, 5, 6, 4]
plt.figure(figsize=(5, 3.5))
plt.plot(x, y, marker="o")
plt.xticks([1, 2, 3, 4, 5, 6])
plt.yticks([0, 2, 4, 6])
plt.grid(axis="x", linestyle=":", alpha=0.6)
plt.title("تیک و شبکه")
plt.show()
`
        },
        tip: 'شبکه نباید از خود داده پررنگ‌تر شود؛ با alpha پایین و خط‌چین ظریف آن را در پس‌زمینه نگه دارید و برای نمودارهای شلوغ فقط شبکهٔ محور y را روشن کنید.'
    },
    {
        id: 'py-matplotlib-subplot',
        num: '93',
        title: 'Matplotlib Subplot',
        group: 'Python Matplotlib',
        summary: 'زیرنمودارها امکان نمایش چند نمودار را در یک شکل فراهم می‌کنند. با plt.subplot یا plt.subplots می‌توان شبکه‌ای از محورها ساخت و هر داده را جداگانه رسم کرد.',
        points: [
            'سبک pyplot: plt.subplot(nrows, ncols, index) محور جاری را انتخاب می‌کند؛ ایندکس از ۱ شروع می‌شود: plt.subplot(2, 2, 1) بالا-چپ و ۴ پایین-راست.',
            'سبک شیءگرا: fig, axes = plt.subplots(2, 2, figsize=(8, 6)) آرایهٔ محورها را برمی‌گرداند؛ برای یک سطر axes یک‌بعدی و برای یک نمودار تنها یک شیء است.',
            'مدیریت فاصله: fig.tight_layout() یا plt.tight_layout() از هم‌پوشانی عنوان و برچسب‌ها جلوگیری می‌کند؛ می‌توان با gridspec_kw={\'width_ratios\': [...]} اندازهٔ نسبی داد.',
            'محور مشترک: sharex=True و sharey=True محورها را هم‌تراز می‌کنند تا مقایسه ساده‌تر شود؛ title هر محور را با ax.set_title بگذارید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['یک محور', 'plt.subplot(2, 2, 1)', 'ایندکس از ۱'],
                ['شبکهٔ محورها', 'fig, axes = plt.subplots(2, 2)', 'آرایهٔ ۲بعدی'],
                ['عنوان محور', 'ax.set_title()', 'برای هر نمودار'],
                ['فاصله', 'fig.tight_layout()', 'جلوگیری از هم‌پوشانی'],
                ['محور مشترک', 'sharex=True', 'هم‌ترازی مقایسه']
            ]
        },
        code: {
            caption: 'شبکهٔ ۲×۲ نمودار با سبک شیءگرا',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 50)
fig, axes = plt.subplots(2, 2, figsize=(8, 6))

axes[0, 0].plot(x, x)
axes[0, 0].set_title("خطی")

axes[0, 1].plot(x, x ** 2, color="orange")
axes[0, 1].set_title("درجه دو")

axes[1, 0].plot(x, np.sqrt(x), color="green")
axes[1, 0].set_title("جذر")

axes[1, 1].plot(x, np.sin(x), color="purple")
axes[1, 1].set_title("سینوس")

fig.suptitle("چهار نمودار", fontsize=14)
fig.tight_layout()
plt.show()
`
        },
        extra: {
            caption: 'زیرنمودار با سبک pyplot و محور y مشترک',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4]
plt.figure(figsize=(6, 5))

plt.subplot(2, 1, 1)
plt.plot(x, [10, 15, 13, 18], marker="o")
plt.title("فروش")
plt.grid(alpha=0.3)

plt.subplot(2, 1, 2, sharex=plt.gca())
plt.plot(x, [4, 6, 5, 8], marker="s", color="green")
plt.title("سود")
plt.grid(alpha=0.3)

plt.tight_layout()
plt.show()
`
        },
        tip: 'در سبک شیءگرا برای پیمایش شبکهٔ محورها از axes.ravel() استفاده کنید؛ فراموش نکنید که با یک نمودار تنها axes یک شیء Axes است و آرایه نیست.'
    },
    {
        id: 'py-matplotlib-scatter',
        num: '94',
        title: 'Matplotlib Scatter',
        group: 'Python Matplotlib',
        summary: 'نمودار پراکندگی رابطهٔ بین دو متغیر را با نقاط نشان می‌دهد و برای دیدن الگو، خوشه و نقاط پرت مناسب است. scatter می‌تواند اندازه و رنگ هر نقطه را جداگانه تنظیم کند.',
        points: [
            'رسم پایه: plt.scatter(x, y)؛ برخلاف plot، scatter نقاط را به هم وصل نمی‌کند و هر نقطه می‌تواند اندازهٔ مستقل داشته باشد.',
            'اندازه و رنگ: s=اندازه (بر حسب پوینت مربع) و c=رنگ؛ می‌توان لیستی از اندازه‌ها یا رنگ‌ها داد تا هر نقطه متفاوت باشد.',
            'نقشهٔ رنگ: cmap="viridis" همراه c=مقادیر عددی و plt.colorbar() برای نمایش مقیاس رنگ؛ alpha برای نقاط روی‌هم مفید است.',
            'لبه و مقایسه: edgecolors="black" و linewidths=0.5 مرز نقاط را مشخص می‌کند؛ برای مقایسهٔ دو گروه، دو بار scatter با رنگ و label متفاوت رسم کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['رسم پایه', 'plt.scatter(x, y)', 'نقاط بدون خط'],
                ['اندازه', 's=50', 'یا لیست اندازه‌ها'],
                ['رنگ', 'c=values, cmap=\'viridis\'', 'مقیاس رنگ'],
                ['شفافیت', 'alpha=0.6', 'نقاط روی‌هم'],
                ['رنگ‌نما', 'plt.colorbar()', 'مقیاس رنگ']
            ]
        },
        code: {
            caption: 'پراکندگی با اندازه و رنگ متغیر',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(42)
x = rng.normal(50, 12, 80)
y = x * 0.7 + rng.normal(0, 8, 80)
sizes = rng.uniform(20, 180, 80)
colors = rng.uniform(0, 1, 80)

plt.figure(figsize=(6, 4))
sc = plt.scatter(x, y, s=sizes, c=colors, cmap="viridis",
                 alpha=0.7, edgecolors="black", linewidths=0.4)
plt.colorbar(sc, label="مقدار رنگ")
plt.title("پراکندگی")
plt.xlabel("x")
plt.ylabel("y")
plt.grid(alpha=0.2)
plt.show()
`
        },
        extra: {
            caption: 'مقایسهٔ دو گروه با scatter',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

group_a = ([1, 2, 2.5, 3.5, 4], [2, 3, 2.8, 5, 4.5])
group_b = ([1.5, 2.2, 3, 4.2, 4.8], [3.5, 4.2, 4, 5.8, 6])
plt.scatter(*group_a, label="گروه A", color="#2563eb", s=60, alpha=0.8)
plt.scatter(*group_b, label="گروه B", color="#dc2626", s=60, marker="^", alpha=0.8)
plt.title("مقایسهٔ دو گروه")
plt.legend()
plt.grid(alpha=0.2)
plt.savefig("scatter.png", dpi=120)
plt.close()
print("saved")
`
        },
        tip: 'وقتی نقاط زیاد روی هم می‌افتند از alpha برای دیدن چگالی استفاده کنید؛ scatter با آرگومان s برخلاف plot مقیاس متفاوتی دارد و اندازهٔ آن بر حسب مساحت نقطه است.'
    },
    {
        id: 'py-matplotlib-bars',
        num: '95',
        title: 'Matplotlib Bars',
        group: 'Python Matplotlib',
        summary: 'نمودار ستونی برای مقایسهٔ مقادیر بین دسته‌های گسسته مناسب است. bar ستون‌های عمودی و barh ستون‌های افقی می‌کشد و برچسب دسته‌ها، رنگ و عرض ستون قابل تنظیم است.',
        points: [
            'ستونی عمودی: plt.bar(categories, values, color="#3b82f6", width=0.6)؛ برچسب دسته‌ها را می‌توان با xticks چرخاند.',
            'ستونی افقی: plt.barh(categories, values) برای نام‌های بلند خواناتر است؛ در آن محور x مقدار و محور y دسته است.',
            'چند سری: با ارسال offset یا آرایه‌های کنار هم می‌توان ستون‌های گروهی ساخت؛ مقداردهی bottom یا left برای ستون‌های انباشته (Stacked) استفاده می‌شود.',
            'برچسب مقدار: در حلقه روی ستون‌ها plt.text(x, y + offset, f"{value}") بنویسید یا از plt.bar_label(bars) در نسخه‌های جدید استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ستونی', 'plt.bar(x, height)', 'مقایسهٔ دسته‌ها'],
                ['افقی', 'plt.barh(y, width)', 'نام‌های بلند'],
                ['عرض', 'width=0.6', 'فاصلهٔ ستون‌ها'],
                ['رنگ', 'color=...', 'یا لیست رنگ'],
                ['برچسب مقدار', 'plt.bar_label(bars)', 'متن روی ستون']
            ]
        },
        code: {
            caption: 'نمودار ستونی با برچسب مقدار و میله‌های افقی',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

products = ["لپ‌تاپ", "موبایل", "تبلت", "هدفون"]
sales = [18, 35, 12, 27]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 4))

bars = ax1.bar(products, sales, color="#60a5fa", width=0.6)
ax1.set_title("فروش عمودی")
ax1.set_ylabel("تعداد")
ax1.bar_label(bars)
ax1.tick_params(axis="x", rotation=20)

bars2 = ax2.barh(products, sales, color="#34d399")
ax2.set_title("فروش افقی")
ax2.set_xlabel("تعداد")
ax2.bar_label(bars2)

fig.tight_layout()
plt.show()
`
        },
        extra: {
            caption: 'ستون‌های گروهی برای دو سال',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

products = ["A", "B", "C"]
sales_1402 = [12, 18, 9]
sales_1403 = [15, 21, 12]
x = range(len(products))
width = 0.35

plt.bar([i - width/2 for i in x], sales_1402, width=width, label="۱۴۰۲")
plt.bar([i + width/2 for i in x], sales_1403, width=width, label="۱۴۰۳")
plt.xticks(list(x), products)
plt.title("مقایسهٔ دو سال")
plt.legend()
plt.grid(axis="y", alpha=0.3)
plt.savefig("bars.png", dpi=120)
plt.close()
print("saved")
`
        },
        tip: 'برای مقایسهٔ چند سری، جفت ستون‌ها را با فاصلهٔ مساوی در کنار هم قرار دهید و legend بگذارید؛ اگر نام دسته‌ها طولانی است barh انتخاب خواناتری است.'
    },
    {
        id: 'py-matplotlib-histograms',
        num: '96',
        title: 'Matplotlib Histograms',
        group: 'Python Matplotlib',
        summary: 'هیستوگرام توزیع یک متغیر عددی را با تقسیم داده به بازه‌ها (bin) نشان می‌دهد. plt.hist تعداد یا چگالی مشاهدات هر بازه را رسم می‌کند و برای دیدن شکل توزیع، چولگی و نقاط پرت مناسب است.',
        points: [
            'رسم پایه: plt.hist(data, bins=10)؛ bins تعداد بازه‌ها یا لیست مرزهای بازه‌ها است و می‌تواند عدد، "auto" یا آرایه باشد.',
            'چگالی و تجمعی: density=True ارتفاع را طوری نرمال می‌کند که مساحت کل ۱ شود؛ cumulative=True توزیع تجمعی را رسم می‌کند.',
            'ظاهر: color، edgecolor، alpha و histtype="step" یا "stepfilled"؛ مرز مشخص برای هر ستون با edgecolor="white" خواناتر است.',
            'مقایسه: با alpha پایین و legend می‌توان دو توزیع را روی هم انداخت؛ برای بازه‌های یکسان، bins یکسان بدهید تا مقایسه منصفانه باشد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['تابع', 'plt.hist(data, bins=10)', 'توزیع فراوانی'],
                ['تعداد بازه', 'bins=20 / \'auto\'', 'دقت نمایش'],
                ['چگالی', 'density=True', 'مساحت کل ۱'],
                ['تجمعی', 'cumulative=True', 'توزیع تجمعی'],
                ['مرز ستون', 'edgecolor=\'white\'', 'تفکیک ستون‌ها']
            ]
        },
        code: {
            caption: 'هیستوگرام توزیع نمرات',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(7)
scores = rng.normal(loc=16, scale=2.5, size=500)
scores = np.clip(scores, 0, 20)

plt.figure(figsize=(6, 4))
plt.hist(scores, bins=20, color="#60a5fa", edgecolor="white")
plt.title("توزیع نمرات")
plt.xlabel("نمره")
plt.ylabel("تعداد دانشجو")
plt.grid(axis="y", alpha=0.25)
plt.show()
`
        },
        extra: {
            caption: 'مقایسهٔ دو توزیع با alpha و density',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(1)
a = rng.normal(50, 8, 400)
b = rng.normal(58, 10, 400)

bins = np.linspace(20, 90, 22)
plt.figure(figsize=(6, 4))
plt.hist(a, bins=bins, alpha=0.55, label="گروه A", density=True)
plt.hist(b, bins=bins, alpha=0.55, label="گروه B", density=True)
plt.title("مقایسهٔ توزیع‌ها")
plt.xlabel("مقدار")
plt.ylabel("چگالی")
plt.legend()
plt.savefig("hist.png", dpi=120)
plt.close()
print("saved")
`
        },
        tip: 'تعداد bin را آگاهانه انتخاب کنید: bin خیلی کم جزئیات را پنهان و bin خیلی زیاد نمودار را پر از نوسان تصادفی می‌کند؛ برای داده‌های چوله، میانگین و میانه را کنار هیستوگرام گزارش کنید.'
    },
    {
        id: 'py-matplotlib-pie-charts',
        num: '97',
        title: 'Matplotlib Pie Charts',
        group: 'Python Matplotlib',
        summary: 'نمودار دایره‌ای سهم هر دسته از کل را نشان می‌دهد. plt.pie مقادیر را به قطاع‌ها تبدیل می‌کند و با labels، autopct، explode و colors می‌توان آن را خوانا کرد.',
        points: [
            'رسم پایه: plt.pie(values, labels=names)؛ مجموع مقادیر لازم است مثبت باشد تا اندازهٔ نسبی قطاع‌ها معنی‌دار شود.',
            'درصد و قالب: autopct="%.1f%%" درصد هر قطاع را روی آن می‌نویسد؛ pctdistance فاصلهٔ متن از مرکز را تعیین می‌کند.',
            'جدا کردن قطاع: explode=[0, 0.1, 0, 0] قطاع دوم را کمی از مرکز جدا می‌کند؛ برای برجسته‌کردن یک بخش مفید است.',
            'خوانایی: startangle=90 چرخش شروع را تنظیم می‌کند، shadow سایه می‌اندازد و plt.axis("equal") دایره را کامل نشان می‌دهد؛ برای دسته‌های زیاد بهتر است از bar افقی استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['رسم', 'plt.pie(values, labels=...)', 'سهم از کل'],
                ['درصد', 'autopct=\'%.1f%%\'', 'متن درصد روی قطاع'],
                ['جداکردن', 'explode=[0, 0.1, ...]', 'برجسته‌کردن قطاع'],
                ['شروع زاویه', 'startangle=90', 'چرخش نمودار'],
                ['دایرهٔ کامل', 'plt.axis(\'equal\')', 'نسبت ابعاد ۱:۱']
            ]
        },
        code: {
            caption: 'نمودار دایره‌ای فروش با درصد و explode',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

labels = ["لپ‌تاپ", "موبایل", "تبلت", "لوازم جانبی"]
sales = [35, 40, 15, 10]
explode = [0, 0.08, 0, 0]
colors = ["#60a5fa", "#34d399", "#fbbf24", "#f472b6"]

plt.figure(figsize=(5.5, 5.5))
plt.pie(
    sales,
    labels=labels,
    autopct="%.1f%%",
    explode=explode,
    colors=colors,
    startangle=90,
    shadow=True,
    wedgeprops={"edgecolor": "white", "linewidth": 1.5},
)
plt.title("سهم فروش محصولات")
plt.axis("equal")
plt.show()
`
        },
        extra: {
            caption: 'دایره‌ای ساده و ذخیرهٔ تصویر',
            lang: 'python',
            source: `import matplotlib.pyplot as plt

status = {"موفق": 72, "ناموفق": 18, "در انتظار": 10}
plt.figure(figsize=(5, 5))
plt.pie(status.values(), labels=status.keys(), autopct="%1.0f%%")
plt.title("وضعیت درخواست‌ها")
plt.savefig("pie.png", dpi=120, bbox_inches="tight")
plt.close()
print("saved")
`
        },
        tip: 'نمودار دایره‌ای برای مقایسهٔ دقیق بین بخش‌ها ابزار خوبی نیست، چون چشم انسان زاویه‌ها را کمتر از طول ستون‌ها مقایسه می‌کند؛ آن را برای نمایش سهم یک بخش خاص از کل به کار ببرید.'
    }
);
